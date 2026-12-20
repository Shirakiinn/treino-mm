// Gera www/ (conteúdo do app) a partir de content/ e web/.
// Uso: node scripts/build-web.mjs <versão> "<notas>"
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'www');
const version = parseInt(process.argv[2] || '1', 10);
const notes = process.argv[3] || '';

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'data'), { recursive: true });

/* JSON.parse de uma string é mais rápido de carregar que um objeto literal grande */
const jsData = v => 'JSON.parse(' + JSON.stringify(JSON.stringify(v)) + ')';
/* um SAP só: camadas de outros módulos (content/<id>/simulador.js) entram no mesmo simulador */
const simLayers = fs.readdirSync(path.join(ROOT, 'content')).filter(d => d !== 'mm' && fs.existsSync(path.join(ROOT, 'content', d, 'simulador.js'))).sort()
  .map(d => `\n/* ---- módulo ${d} ---- */\n` + fs.readFileSync(path.join(ROOT, 'content', d, 'simulador.js'), 'utf8') + '\n');
const simBase = fs.readFileSync(path.join(ROOT, 'content/mm/simulador.html'), 'utf8');
const SIMBOOT = "T=TX.SMEN.init({});render();";
if (simLayers.length && !simBase.includes(SIMBOOT)) throw new Error('simulador: ponto de injeção não encontrado');
const sim = simLayers.length ? simBase.replace(SIMBOOT, simLayers.join('') + SIMBOOT) : simBase;
const TX = [...new Set([
  ...[...sim.matchAll(/TX\.([A-Z0-9_]+)\s*=/g)].map(m => m[1]),
  ...[...sim.matchAll(/TX\['([A-Z0-9\/-]+)'\]\s*=/g)].map(m => m[1]),
  /* visões de customizing criadas em laço: ['OBYC:V_T030', ...].forEach(... TX[tc]=cvTx(v)) */
  ...[...sim.matchAll(/\[((?:'[A-Z0-9\/]+:[A-Z0-9_]+',?)+)\]\.forEach\(x=>\{const\[tc,v\]=x\.split\(':'\);TX\[tc\]=cvTx/g)].flatMap(m => [...m[1].matchAll(/'([A-Z0-9\/]+):/g)].map(x => x[1])),
])].sort();
const SIMKEY = { apostila: '9kB3LdebMNsaSBtzW92Q2j', curso: 'U9jqmhgoLVvzAJ3VfL6vcM', sim: '6T8GsXdr2fogWyWGPcxqV9' };

const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Pós-processa HTML: transações viram botões, links internos, capítulos da apostila.
function enrich(html) {
  html = html.replace(/<code>\/?[no]?([A-Z][A-Z0-9_]{1,9})<\/code>/g, (m, tc) => {
    const raw = m.replace(/<\/?code>/g, '');
    let t = raw.replace(/^\/[no]/, '');
    if (TX.includes(t)) return `<button class="tx" data-tx="${t}">${raw}</button>`;
    return m;
  });
  html = html.replace(/href="https:\/\/claude\.ai\/artifact\/([A-Za-z0-9]+)[^"]*"/g, (m, id) => {
    if (id === SIMKEY.apostila) return 'href="#/apostila"';
    if (id === SIMKEY.sim) return 'href="#/sim"';
    if (id === SIMKEY.curso) return 'href="#/curso"';
    return m;
  });
  html = html.replace(/Apostila dos Fundamentos, cap\.\s*([0-9]+)((?:\s*(?:,|e)\s*[0-9]+)*)/g, (m, n, rest) =>
    `<a href="#/apostila/f${n}" class="apo">Apostila dos Fundamentos, cap. ${n}</a>` + rest.replace(/([0-9]+)/g, (x, a) => `<a href="#/apostila/f${a}" class="apo">${a}</a>`));
  html = html.replace(/Apostila de (SD|FI\/CO|PP|HCM|ABAP|Basis|GRC), cap\.\s*([0-9]+)((?:\s*(?:,|e)\s*[0-9]+)*)/g, (m, mod, n, rest) => {
    const id = { SD: 'sd', 'FI/CO': 'fico', PP: 'pp', HCM: 'hcm', ABAP: 'abap', Basis: 'basis', GRC: 'grc' }[mod];
    return `<a href="#/apostila/${id}-${n}" class="apo">Apostila de ${mod}, cap. ${n}</a>` + rest.replace(/([0-9]+)/g, (x, a) => `<a href="#/apostila/${id}-${a}" class="apo">${a}</a>`);
  });
  html = html.replace(/Apostila, (cap(?:ítulo|\.)\s*)([0-9]+)((?:\.[0-9]+)?)((?:\s*(?:,|e)\s*[0-9.]+)*)/g,
    (m, cap, n, sub, rest) => {
      let out = `<a href="#/apostila/${n}" class="apo">Apostila, ${cap}${n}${sub}</a>`;
      out += rest.replace(/([0-9]+)(\.[0-9]+)?/g, (x, a, b) => `<a href="#/apostila/${a}" class="apo">${a}${b || ''}</a>`);
      return out;
    });
  html = html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
  html = html.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>');
  html = html.replace(/<p>&amp;#91;embedded content: ([^<]*?)\\?\]<\/p>|<p>&#91;embedded content: ([^<]*?)\\?\]<\/p>/g,
    (m, a, b) => `<div class="fig">Diagrama da apostila: ${a || b}</div>`);
  return html;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const inl = s => enrich(marked.parseInline(s));
const md = s => enrich(marked.parse(s.replace(/\[embedded content: ([^\]\n]*?)\\?\]/g, '&#91;embedded content: $1\\]')));

// ---------- curso ----------
function parseCourse(src) {
  const lines = src.split('\n');
  const course = { title: '', intro: '', map: '', modules: [], extras: [] };
  let cur = null, mod = null, buf = [];
  const flush = () => {
    let text = buf.join('\n').trim(); buf = [];
    if (!cur) return;
    if (cur.kind === 'intro') course.intro = md(text.replace(/^.*·\s*@Arthur\s*$/m, ''));
    else if (cur.kind === 'map') course.map = md(text);
    else if (cur.kind === 'module') mod.intro = md(text);
    else if (cur.kind === 'lesson') {
      // chamado (início), resolução e quiz (fim) viram dados próprios
      const tk = text.match(/^\*\*Chamado (\S+) · Prioridade (\d) · ([^\n]*?):\*\*\s*"?([^\n]*?)"?\s*$/m);
      if (tk) { cur.ticket = { id: tk[1], prio: +tk[2], who: tk[3], txt: tk[4] }; text = text.replace(tk[0], '').trim(); }
      const qz = text.split(/^\*\*Quiz:\*\*\s*$/m);
      if (qz.length > 1) {
        text = qz[0].trim();
        cur.quiz = qz[1].split(/^\d+\. /m).map(s => s.trim()).filter(Boolean).map(b => {
          const ls = b.split('\n');
          const opts = [], q = { q: inl(ls[0]), opts, a: 0, exp: '' };
          ls.slice(1).forEach(x => {
            let m;
            if ((m = x.match(/^\s*- \[( |x)\] (.*)/))) { if (m[1] === 'x') q.a = opts.length; opts.push(inl(m[2])); }
            else if ((m = x.match(/^\s*Por quê:\s*(.*)/))) q.exp = inl(m[1]);
          });
          return q;
        });
      }
      const rs = text.match(/^\*\*Resolução do chamado:\*\*\s*([\s\S]*)$/m);
      if (rs) { cur.resolucao = md(rs[1].trim()); text = text.slice(0, rs.index).trim(); }
      cur.html = md(text);
      const tx = [...text.matchAll(/`\/?[no]?([A-Z][A-Z0-9_]{1,9})`/g)].map(m => m[1]).filter(t => TX.includes(t));
      cur.tx = [...new Set(tx)];
      const pr = text.split(/\*\*Pratique:\*\*/)[1];
      cur.steps = pr ? md(pr.split(/\*\*Confira:\*\*/)[0].trim()) : md(text.split(/\*\*Objetivo:\*\*.*\n/)[1] || '');
      if (cur.ticket) cur.steps = `<div class="tkc"><b>🎫 ${cur.ticket.id}</b> · ${esc(cur.ticket.who)}<p>"${esc(cur.ticket.txt)}"</p></div>` + cur.steps;
      const obj = text.match(/\*\*Objetivo:\*\*\s*(.*)/);
      cur.goal = obj ? obj[1].replace(/`/g, '') : '';
      delete cur.kind; mod.lessons.push(cur);
    } else if (cur.kind === 'extra') { cur.html = md(text); delete cur.kind; course.extras.push(cur); }
  };
  for (const l of lines) {
    let m;
    if ((m = l.match(/^# (.*)/))) { course.title = m[1]; cur = { kind: 'intro' }; continue; }
    if ((m = l.match(/^## (.*)/))) {
      flush();
      if (/^Mapa/.test(m[1])) cur = { kind: 'map' };
      else if ((m = l.match(/^## Módulo (\d+)\.\s*(.*)/))) { mod = { n: +m[1], title: m[2], intro: '', lessons: [] }; course.modules.push(mod); cur = { kind: 'module' }; }
      else cur = { kind: 'extra', title: l.slice(3).trim(), id: slug(l.slice(3)) };
      continue;
    }
    if ((m = l.match(/^### Aula ([PS]?\d+[A-Z]?)\.\s*(.*)/))) { flush(); cur = { kind: 'lesson', n: /^\d+$/.test(m[1]) ? +m[1] : m[1], title: m[2].replace(/\\(.)/g, '$1'), module: mod.n }; continue; }
    buf.push(l);
  }
  flush();
  return course;
}

// ---------- apostila ----------
function parseBook(src, pre = '') {
  const parts = src.split(/^## /m);
  const title = (parts[0].match(/^# (.*)/m) || [])[1] || 'Apostila';
  const chapters = parts.slice(1).map(p => {
    const nl = p.indexOf('\n');
    const t = p.slice(0, nl).trim();
    const n = (t.match(/^(\d+)\./) || [])[1];
    return { id: n ? pre + n : pre + slug(t), n: n ? +n : null, title: t.replace(/^\d+\.\s*/, ''), html: md(p.slice(nl + 1)) };
  });
  return { title, chapters };
}

const course = parseCourse(fs.readFileSync(path.join(ROOT, 'content/mm/curso.md'), 'utf8'));
const book = parseBook(fs.readFileSync(path.join(ROOT, 'content/mm/apostila.md'), 'utf8'));
/* apostila de cada módulo: ids com prefixo para não misturar o "lido" (fund: f1, f2...) */
const books = {};
/* módulos além do MM: cada pasta content/<pasta>/ é um módulo (fundamentos = fund; as outras, o próprio nome = id em web/modulos.js).
   Arquivos opcionais: apostila.md, curso.md (módulos com número e aulas com id únicos), questoes.json, flashcards.json */
const MODDIRS = fs.readdirSync(path.join(ROOT, 'content'), { withFileTypes: true })
  .filter(d => d.isDirectory() && !['mm', 'nucleo'].includes(d.name))
  .map(d => ({ dir: path.join(ROOT, 'content', d.name), id: d.name === 'fundamentos' ? 'fund' : d.name }));
/* números dos módulos do curso de cada módulo do app: o curso.md usa 1, 2, 3... e o build soma a base (SD = 101...);
   o app mostra o número sem a base (Modulos.num). Os cartões (flashcards.json, campo modulo) seguem a mesma regra. */
const MODBASE = { sd: 100, fico: 200, pp: 300, hcm: 400, abap: 500, basis: 600, grc: 700 };
const modFile = (m, f) => { const p = path.join(m.dir, f); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null; };
for (const m of MODDIRS) {
  const a = modFile(m, 'apostila.md'); if (a) books[m.id] = parseBook(a, m.id === 'fund' ? 'f' : m.id + '-');
  const c = modFile(m, 'curso.md');
  if (c) { const pc = parseCourse(c); course.mods = course.mods || {}; if (pc.intro) course.mods[m.id] = { intro: pc.intro, map: pc.map }; }
  if (c) parseCourse(c).modules.forEach(x => { x.n += MODBASE[m.id] || 0; x.lessons.forEach(l => { l.module = x.n; }); if (course.modules.some(y => y.n === x.n)) throw new Error('módulo ' + x.n + ' repetido em ' + m.dir); course.modules.push(x); });
}
// aulas que têm videoaula (roteiros em web/videoaula-aulas.js)
const vaSrc = fs.existsSync(path.join(ROOT, 'web/videoaula-aulas.js')) ? fs.readFileSync(path.join(ROOT, 'web/videoaula-aulas.js'), 'utf8') : '';
const videos = [...vaSrc.matchAll(/VA\.aulas\[(\d+)\]\s*=/g)].map(m => +m[1]);
// aulas com modo "Me guie" (roteiros em web/guia-aulas.js)
const guSrc = fs.existsSync(path.join(ROOT, 'web/guia-aulas.js')) ? fs.readFileSync(path.join(ROOT, 'web/guia-aulas.js'), 'utf8') : '';
const guias = [...guSrc.matchAll(/\bA\[(\d+|'[0-9A-Z]+')\]\s*=/g)].map(m => /^\d+$/.test(m[1]) ? +m[1] : m[1].replace(/'/g, ''));
const data = { version, notes, built: new Date().toISOString().slice(0, 10), tx: TX, course, book, books, videos, guias };
fs.writeFileSync(path.join(OUT, 'data/conteudo.js'), 'window.CONTEUDO=' + jsData(data) + ';');

// ---------- simulador com camada do app ----------
const injCss = fs.readFileSync(path.join(ROOT, 'web/sim-app.css'), 'utf8');
const injJs = ['sim-app.js', 'videoaula.js', 'videoaula-aulas.js', 'guia.js', 'guia-aulas.js', 'aulas-check.js']
  .filter(f => fs.existsSync(path.join(ROOT, 'web', f)))
  .map(f => fs.readFileSync(path.join(ROOT, 'web', f), 'utf8')).join('\n');
let simOut = sim.replace('</head>', `<style id="app-css">${injCss}</style>\n</head>`);
simOut = simOut.replace(/<\/body>(?![\s\S]*<\/body>)/, `<script>${injJs}</script>\n</body>`);
fs.writeFileSync(path.join(OUT, 'sim.html'), simOut);

const qz = path.join(ROOT, 'content/mm/questoes.json');
/* questões: as do MM (C_TS452) em QUESTOES; as de outros módulos em QUESTOES.mods[id] (hoje: Fundamentos, só para a Questão do dia) */
if (fs.existsSync(qz)) {
  const Q = JSON.parse(fs.readFileSync(qz, 'utf8'));
  Q.mods = {};
  for (const m of MODDIRS) { const q = modFile(m, 'questoes.json'); if (q) Q.mods[m.id] = JSON.parse(q); }
  fs.writeFileSync(path.join(OUT, 'data/questoes.js'), 'window.QUESTOES=' + jsData(Q) + ';');
}
const fc = path.join(ROOT, 'content/mm/flashcards.json');
if (fs.existsSync(fc)) {
  const F = JSON.parse(fs.readFileSync(fc, 'utf8'));
  /* cartões dos Fundamentos (aulas P1..P5) entram no mesmo baralho; o app filtra pelo módulo ativo */
  for (const m of MODDIRS) { const f = modFile(m, 'flashcards.json'); if (f) F.cartoes = JSON.parse(f).cartoes.map(c => (MODBASE[m.id] && typeof c.modulo === 'number' ? { ...c, modulo: c.modulo + MODBASE[m.id] } : c)).concat(F.cartoes); }
  /* inglês de chamado é do núcleo: m = 'g' aparece em todo módulo; m = id do módulo, só nele */
  const fi = path.join(ROOT, 'content/nucleo/ingles.json');
  if (fs.existsSync(fi)) F.cartoes = F.cartoes.concat(JSON.parse(fs.readFileSync(fi, 'utf8')).cartoes);
  F.cartoes.forEach(c => { if (c.tx && !TX.includes(c.tx)) delete c.tx; });
  fs.writeFileSync(path.join(OUT, 'data/flashcards.js'), 'window.FLASH=' + jsData(F) + ';');
}
/* consulta rápida: transações, tabelas e mensagens do simulador + notas de suporte (content/mm/consulta.json) */
{
  const N = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/mm/consulta.json'), 'utf8'));
  /* notas de outros módulos (content/<id>/consulta.json): o item é desse módulo, salvo se consulta-modulos.json disser outra coisa */
  const ORIG = {};
  for (const m of MODDIRS) { const f = modFile(m, 'consulta.json'); if (!f) continue; const x = JSON.parse(f);
    Object.entries(x.tx || {}).forEach(([k, v]) => { N.tx[k] = v; ORIG[k] = m.id; }); Object.entries(x.tab || {}).forEach(([k, v]) => { N.tab[k] = v; ORIG[k] = m.id; });
    (x.extra || []).forEach(e => { N.extra = (N.extra || []).concat([e]); ORIG[e.num || e.k] = m.id; }); }
  const names = {};
  for (const m of sim.matchAll(/\['([A-Z][A-Z0-9_]{1,9})','([^'\]]{3,60})'\]/g)) if (TX.includes(m[1]) && !names[m[1]]) names[m[1]] = m[2];
  const aulas = {};
  course.modules.forEach(m => m.lessons.forEach(l => (l.tx || []).forEach(t => { (aulas[t] = aulas[t] || []).includes(l.n) || aulas[t].push(l.n); })));
  const tx = [...new Set([...TX, ...Object.keys(N.tx)])].filter(t => t !== 'SMEN' && t !== 'SM30V').map(t => ({ k: t, n: (N.tx[t] && N.tx[t].n) || names[t] || '', d: (N.tx[t] && N.tx[t].d) || '', a: (aulas[t] || []).slice(0, 4), sim: TX.includes(t) ? 1 : 0 }));
  const tab = [...sim.matchAll(/tdef\('([A-Z0-9_]+)','([^']+)',fx\('([^']+)'\)/g)].map(m => ({ k: m[1], n: m[2], f: m[3].split(',').map(x => x.split(':')[0]).join(', '), d: N.tab[m[1]] || '' }));
  Object.keys(N.tab).forEach(k => { if (!tab.find(t => t.k === k)) tab.push({ k, n: '', f: '', d: N.tab[k] }); });
  const mi = sim.indexOf('const MSGS=');
  const MS = mi >= 0 ? JSON.parse(sim.slice(mi + 11, sim.indexOf(';', sim.indexOf(']]', mi))).replace(/'/g, '"')) : [];
  const msg = MS.map(m => { const id = m[1] === '*' ? m[0] + ' ' : m[0] + ' ' + m[1]; const x = N.msg[id] || {}; return { k: m[1] === '*' ? 'Classe ' + m[0] : m[0] + ' ' + m[1], n: m[2].replace(/&\d/g, '…').replace(/(…\s*){2,}/g, '… ').trim(), tx: m[3], c: x.c || '', v: x.v || '' }; });
  (N.extra || []).forEach(e => { const ex = e.num && msg.find(m => m.k === e.num); if (ex) { ex.en = e.k; if (e.v.length > ex.v.length) ex.v = e.v; } else msg.push({ k: e.num || 'Mensagem', n: e.k, tx: e.tx, c: e.c, v: e.v }); });
  /* módulo de cada item: content/consulta-modulos.json lista o que é Geral (g) ou de outro módulo; o resto vem da pasta (mm) */
  const MOD = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/consulta-modulos.json'), 'utf8'));
  const modOf = (k, n) => { for (const id of Object.keys(MOD)) { if (id[0] === '_') continue; const L = MOD[id]; if (L.includes(k) || (n && L.some(x => x.startsWith('~') && n.includes(x.slice(1))))) return id; } return ORIG[k] || 'mm'; };
  tx.forEach(x => { x.m = modOf(x.k); }); tab.forEach(x => { x.m = modOf(x.k); }); msg.forEach(x => { x.m = modOf(x.k, x.n); });
  fs.writeFileSync(path.join(OUT, 'data/consulta.js'), 'window.CONSULTA=' + jsData({ tx, tab, msg }) + ';');
}
for (const f of ['index.html', 'app.css', 'app.js', 'modulos.js', 'conta-config.js', 'conta.js', 'conta-ui.js', 'social.js', 'foto.js', 'sync.js', 'provas.js', 'icon.png', 'gami.js', 'flash.js', 'mascote.js', 'mila.js', 'nunito.woff2', 'aulas-extra.js', 'aulas-extra.css', 'extras.js', 'ico.js', 'plus.js', 'ux2.js', 'ux2.css', 'pc.js', 'pc.css', 'favicon.png', 'icon-512.png', 'manifest.json']) {
  if (fs.existsSync(path.join(ROOT, 'web', f))) fs.copyFileSync(path.join(ROOT, 'web', f), path.join(OUT, f));
}
fs.mkdirSync(path.join(OUT, 'vendor'), { recursive: true });
// verificador de fotos (NSFWJS): vai para o GitHub Pages, fica fora do pacote do app (publicar.sh exclui nsfw/)
fs.mkdirSync(path.join(OUT, 'nsfw'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'web/nsfw'))) fs.copyFileSync(path.join(ROOT, 'web/nsfw', f), path.join(OUT, 'nsfw', f));
fs.copyFileSync(path.join(ROOT, 'web/vendor/fb-google.js'), path.join(OUT, 'vendor/fb-google.js'));
fs.mkdirSync(path.join(OUT, 'fe'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'web/fe'))) fs.copyFileSync(path.join(ROOT, 'web/fe', f), path.join(OUT, 'fe', f));
fs.mkdirSync(path.join(OUT, 'fe3d'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'web/fe3d'))) fs.copyFileSync(path.join(ROOT, 'web/fe3d', f), path.join(OUT, 'fe3d', f));
fs.mkdirSync(path.join(OUT, 'campos'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'web/campos'))) fs.copyFileSync(path.join(ROOT, 'web/campos', f), path.join(OUT, 'campos', f));
fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify({ version, notes, built: data.built }));
console.log(`www v${version}: ${course.modules.length} módulos, ${course.modules.reduce((a, m) => a + m.lessons.length, 0)} aulas, ${book.chapters.length} capítulos, ${TX.length} transações`);
