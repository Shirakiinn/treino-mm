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
        } catch (Exception ignored) { }
        // XP de hoje só vale se os números são de hoje
        if (!today().equals(s.day)) s.today = 0;
        // ofensiva continua se estudou hoje ou ontem (ou se as proteções cobrem os dias perdidos)
        int missed = daysSince(s.lastDay) - 1; // dias sem estudo entre o último dia ativo e hoje
        if (s.lastDay.isEmpty() || missed > s.freezes) s.streak = 0;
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
