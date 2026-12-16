package br.estudo.treinomm;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/** Números da gamificação que o conteúdo web manda (ofensiva, meta, cartões). Usados pelo widget e pelo lembrete. */
class Stats {
    int today, goal = 50, streak, freezes, total, level, due;
    String lastDay = "", day = "", next = "", nextN = "";
    int best;
    int lostStreak = 0;               // ofensiva que acabou de zerar (para avisar no widget)
    boolean savedYesterday = false;   // ontem foi coberto por uma proteção
    int[] week = new int[0];          // XP dos últimos 7 dias (-1 = protegido)
    String[] misT = new String[0];    // missões do dia
    int[] misC = new int[0], misN = new int[0];
    boolean[] misOk = new boolean[0];
    String cardId = "", cardF = "", cardB = "", cardT = "";
    int coins = -1;                   // moedas da loja da Mila (-1 = app antigo, não mostra)
    String lvName = "";               // nome do nível ("Aprendiz de MIGO" etc.)
    String exam = "";                 // contagem para a prova ("faltam 12 dias")
    String[] tipC = new String[0], tipT = new String[0]; // dicas da Mila (categoria, texto)
    String[] cId = new String[0], cF = new String[0], cB = new String[0], cT = new String[0]; // cartões para o widget

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("app", Context.MODE_PRIVATE); }

    static String dayKey(Date d) { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(d); }

    static String today() { return dayKey(new Date()); }

    static String plusDays(int n) {
        Calendar c = Calendar.getInstance();
        c.add(Calendar.DAY_OF_YEAR, n);
        return dayKey(c.getTime());
    }

    static Stats load(Context c) {
        Stats s = new Stats();
        try {
            JSONObject o = new JSONObject(prefs(c).getString("stats", "{}"));
            s.day = o.optString("day", "");
            s.today = o.optInt("today", 0);
            s.goal = Math.max(1, o.optInt("goal", 50));
            s.streak = o.optInt("streak", 0);
            s.lastDay = o.optString("lastDay", "");
            s.freezes = o.optInt("freezes", 0);
            s.total = o.optInt("total", 0);
            s.level = o.optInt("level", 1);
            s.due = o.optInt("due", 0);
            s.next = o.optString("next", "");
            s.nextN = o.optString("nextN", "");
            s.best = o.optInt("best", 0);
            org.json.JSONArray w = o.optJSONArray("wk");
            if (w != null) { s.week = new int[w.length()]; for (int i = 0; i < w.length(); i++) s.week[i] = w.optInt(i, 0); }
            JSONObject p = o.optJSONObject("plus");
            if (p != null) {
                org.json.JSONArray m = p.optJSONArray("mis");
                if (m != null) {
                    int n = m.length(); s.misT = new String[n]; s.misC = new int[n]; s.misN = new int[n]; s.misOk = new boolean[n];
                    for (int i = 0; i < n; i++) { JSONObject x = m.optJSONObject(i); if (x == null) x = new JSONObject();
                        s.misT[i] = x.optString("t", ""); s.misC[i] = x.optInt("c", 0); s.misN[i] = Math.max(1, x.optInt("n", 1)); s.misOk[i] = x.optBoolean("ok", false); }
                }
                JSONObject cd = p.optJSONObject("card");
                if (cd != null) { s.cardId = cd.optString("id", ""); s.cardF = cd.optString("f", ""); s.cardB = cd.optString("b", ""); s.cardT = cd.optString("t", ""); }
                org.json.JSONArray cs = p.optJSONArray("cards");
                if (cs != null) {
                    int n = cs.length(); s.cId = new String[n]; s.cF = new String[n]; s.cB = new String[n]; s.cT = new String[n];
                    for (int i = 0; i < n; i++) { JSONObject x = cs.optJSONObject(i); if (x == null) x = new JSONObject();
                        s.cId[i] = x.optString("id", ""); s.cF[i] = x.optString("f", ""); s.cB[i] = x.optString("b", ""); s.cT[i] = x.optString("t", ""); }
                }
            }
            JSONObject mi = o.optJSONObject("mila");
            if (mi != null) {
                s.coins = mi.optInt("coins", -1);
                s.lvName = mi.optString("lv", "");
                s.exam = mi.optString("exam", "");
                org.json.JSONArray t = mi.optJSONArray("tips");
                if (t != null) {
                    int n = t.length(); s.tipC = new String[n]; s.tipT = new String[n];
                    for (int i = 0; i < n; i++) { org.json.JSONArray x = t.optJSONArray(i);
                        s.tipC[i] = x == null ? "" : x.optString(0, ""); s.tipT[i] = x == null ? "" : x.optString(1, ""); }
                }
            }
        } catch (Exception ignored) { }
        // XP de hoje só vale se os números são de hoje
        if (!today().equals(s.day)) {
            s.today = 0;
            // missões são do dia em que os números foram gerados
            for (int i = 0; i < s.misC.length; i++) { s.misC[i] = 0; s.misOk[i] = false; }
            // a semana anda: desloca os dias que passaram
            int sh = Math.min(7, Math.max(0, daysSince(s.day)));
            if (sh > 0 && s.week.length == 7) { int[] w2 = new int[7]; for (int i = 0; i < 7; i++) w2[i] = i + sh < 7 ? s.week[i + sh] : 0; s.week = w2; }
        }
        // ofensiva continua se estudou hoje ou ontem (ou se as proteções cobrem os dias perdidos).
        // Faz aqui a mesma conta que o app faz ao abrir, para o widget já mostrar certo sem abrir o app.
        int missed = s.lastDay.isEmpty() ? 0 : daysSince(s.lastDay) - 1; // dias sem estudo entre o último dia ativo e hoje
        if (s.lastDay.isEmpty()) s.streak = 0;
        else if (missed > s.freezes) { if (s.streak > 0) s.lostStreak = s.streak; s.streak = 0; }
        else if (missed > 0) {
            s.freezes -= missed;
            if (s.week.length == 7) for (int i = 0; i < missed && i < 6; i++) if (s.week[5 - i] == 0) s.week[5 - i] = -1;
        }
        if (s.week.length == 7 && s.week[5] < 0 && s.streak > 0) s.savedYesterday = true;
        return s;
    }

    static int daysSince(String k) {
        try {
            Date d = new SimpleDateFormat("yyyy-MM-dd", Locale.US).parse(k);
            Date t = new SimpleDateFormat("yyyy-MM-dd", Locale.US).parse(today());
            return (int) Math.round((t.getTime() - d.getTime()) / 86400000.0);
        } catch (Exception e) { return 9999; }
    }

    boolean studiedToday() { return today > 0 || today().equals(lastDay); }

    boolean goalDone() { return today >= goal; }
}
