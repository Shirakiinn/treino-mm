# Treino MM

App Android pessoal para estudar SAP MM: o curso (30 aulas), a apostila e o simulador de SAP GUI num lugar só, funcionando sem internet.

O simulador é uma simulação não oficial para estudo, sem vínculo com a SAP SE. Empresa, materiais, fornecedores e valores são fictícios.

## Instalar no celular

1. No celular, baixe o [treino-mm.apk](https://github.com/Shirakiinn/treino-mm/raw/main/dist/treino-mm.apk).
2. Abra o arquivo baixado. Se o Android pedir, permita "Instalar apps desconhecidos" para o navegador ou o app Arquivos.
3. Se o Play Protect avisar que o app é desconhecido, toque em "Mais detalhes" > "Instalar assim mesmo".
4. Abra o app "Treino MM".

## Como as atualizações chegam

- Ao abrir, o app lê `dist/version.json` deste repositório.
- Se a versão for maior que a instalada, baixa `dist/bundle.zip`, guarda no celular e mostra "Conteúdo novo baixado". Toque em "Recarregar".
- Sem internet, o app usa a última versão baixada (ou a que veio no APK).
- Só é preciso reinstalar o APK quando a casca nativa mudar (`minShell` no `version.json`); o app avisa e oferece o download.
- O progresso das aulas e os documentos criados no simulador ficam no celular e não se perdem com atualizações.

## Publicar conteúdo novo

Edite os arquivos em `content/` (simulador, curso, apostila) ou `web/` (telas do app) e faça push na `main`. O workflow "Publicar conteúdo" roda `scripts/publicar.sh`, que gera `dist/bundle.zip`, sobe a versão e faz commit. Para publicar à mão:

```bash
npm ci
scripts/publicar.sh "o que mudou"
git add dist && git commit -m "Publicar conteúdo" && git push
```

## Estrutura

| Pasta | O que tem |
| --- | --- |
| `content/` | Fontes: `simulador.html`, `curso.md`, `apostila.md` |
| `web/` | Telas do app (curso, apostila, menu) e a camada que adapta o simulador ao celular |
| `scripts/` | `build-web.mjs` monta `www/`; `publicar.sh` gera o pacote de atualização |
| `dist/` | O que o app baixa: `version.json`, `bundle.zip` e o APK mais recente |
| `android/` | Casca nativa (Java + WebView) e `build-apk.sh` |

## Gerar o APK

`android/build-apk.sh` usa `aapt2`, `javac`, `d8`/`dx`, `zipalign` e `apksigner`. Antes, copie `www/` para `android/app/src/main/assets/www`. A chave de assinatura não fica no repositório: o APK novo precisa ser assinado com a mesma chave do instalado, senão o Android pede para desinstalar (e o progresso se perde).
