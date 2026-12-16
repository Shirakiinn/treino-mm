package br.estudo.treinomm;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.util.SizeF;
import android.widget.RemoteViews;

import java.util.Calendar;
import java.util.HashMap;
import java.util.Map;

/** Widget "Ofensiva": se adapta ao tamanho (pequeno 2x2, médio 4x2, grande 4x3+ com missões do dia). */
public class Widget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) update(c, m, id);
        Reminders.scheduleRefresh(c); // garante a atualização sozinha (virada do dia e ao longo do dia)
    }

    @Override
    public void onEnabled(Context c) { Reminders.scheduleRefresh(c); }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) {
        update(c, m, id);
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, Widget.class));
        if (ids != null) for (int id : ids) update(c, m, id);
        CardWidget.updateAll(c);
        TipWidget.updateAll(c);
    }

    /** Mila com a roupa escolhida na loja (PNG que o app gera); sem ele, usa o desenho padrão. */
    static void mila(Context c, RemoteViews v, int id, String mood) {
        try {
            java.io.File f = new java.io.File(c.getFilesDir(), "mila_" + mood + ".png");
            if (f.exists()) {
                android.graphics.Bitmap b = android.graphics.BitmapFactory.decodeFile(f.getPath());
                if (b != null) { v.setImageViewBitmap(id, b); return; }
            }
        } catch (Throwable ignored) { }
        int r = "festa".equals(mood) ? R.drawable.mila_festa : "feliz".equals(mood) ? R.drawable.mila_feliz
                : "foco".equals(mood) ? R.drawable.mila_foco : "oi".equals(mood) ? R.drawable.mila_feliz : R.drawable.mila_dormindo;
        v.setImageViewResource(id, r);
    }

    static String mood(Stats s) {
        return s.goalDone() ? "festa" : s.studiedToday() ? "feliz" : s.streak > 0 ? "foco" : "dormindo";
    }

    static void update(Context c, AppWidgetManager m, int id) {
        Stats s = Stats.load(c);
        if (Build.VERSION.SDK_INT >= 31) {
            Map<SizeF, RemoteViews> map = new HashMap<>();
            map.put(new SizeF(110f, 100f), views(c, s, R.layout.widget_small));
            map.put(new SizeF(220f, 100f), views(c, s, R.layout.widget));
            map.put(new SizeF(220f, 150f), views(c, s, R.layout.widget_tall));
            map.put(new SizeF(220f, 260f), views(c, s, R.layout.widget_large));
            m.updateAppWidget(id, new RemoteViews(map));
        } else {
            Bundle o = m.getAppWidgetOptions(id);
            int w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250);
            int h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 110);
            int lay = w < 200 ? R.layout.widget_small : h >= 260 ? R.layout.widget_large : h >= 150 ? R.layout.widget_tall : R.layout.widget;
            m.updateAppWidget(id, views(c, s, lay));
        }
    }

    static PendingIntent open(Context c, String route, int code) {
        Intent i = new Intent(c, MainActivity.class).putExtra("route", route)
                .setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getActivity(c, code, i, flags);
    }

    static final int[] DAYS = {R.id.w_d0, R.id.w_d1, R.id.w_d2, R.id.w_d3, R.id.w_d4, R.id.w_d5, R.id.w_d6};
    static final int[] MR = {R.id.w_mr0, R.id.w_mr1, R.id.w_mr2}, MT = {R.id.w_m0, R.id.w_m1, R.id.w_m2},
            MC = {R.id.w_mc0, R.id.w_mc1, R.id.w_mc2}, MP = {R.id.w_mp0, R.id.w_mp1, R.id.w_mp2};
    static final String LET = "DSTQQSS"; // domingo..sábado

    static RemoteViews views(Context c, Stats s, int layout) {
        RemoteViews v = new RemoteViews(c.getPackageName(), layout);
        boolean studied = s.studiedToday(), small = layout == R.layout.widget_small;
        int ink = c.getColor(R.color.w_ink), soft = c.getColor(R.color.w_soft);
        mila(c, v, R.id.w_mila, mood(s));
        v.setTextViewText(R.id.w_streak, "🔥 " + s.streak);
        v.setTextColor(R.id.w_streak, studied ? Color.parseColor("#ff8a00") : soft);
        String sub;
        if (small) sub = s.goalDone() ? "Meta batida!" : studied ? s.today + "/" + s.goal + " XP" : s.savedYesterday ? "🧊 Protegido" : s.streak > 0 ? "Em risco!" : s.lostStreak > 0 ? "Perdida 💔" : "Bora começar";
        else if (s.goalDone()) sub = "Meta de hoje batida!";
        else if (studied) sub = "Faltam " + (s.goal - s.today) + " XP para a meta";
        else if (s.savedYesterday) sub = s.freezes > 0 ? "🧊 Proteção salvou ontem. Estude hoje!" : "🧊 Proteção usada. Hoje sem proteção!";
        else if (s.streak > 0) sub = "Ofensiva em risco: estude hoje!";
        else if (s.lostStreak > 0) sub = "Ofensiva de " + s.lostStreak + (s.lostStreak == 1 ? " dia" : " dias") + " perdida. Recomece hoje!";
        else sub = "Comece uma ofensiva hoje";
        v.setTextViewText(R.id.w_sub, sub);
        v.setTextColor(R.id.w_sub, !studied && s.savedYesterday ? Color.parseColor("#1c9be6") : !studied && (s.streak > 0 || s.lostStreak > 0) ? Color.parseColor("#e0521b") : small ? soft : ink);
        v.setProgressBar(R.id.w_prog, 100, Math.min(100, s.today * 100 / Math.max(1, s.goal)), false);
        v.setTextViewText(R.id.w_goal, s.today + "/" + s.goal + " XP");
        v.setTextViewText(R.id.w_lvl, "Nv " + Math.max(1, s.level));
        if (s.coins >= 0) { v.setViewVisibility(R.id.w_coin, android.view.View.VISIBLE); v.setTextViewText(R.id.w_coin, "🪙 " + s.coins); }
        else v.setViewVisibility(R.id.w_coin, android.view.View.GONE);
        v.setTextViewText(R.id.w_due, "🧠 " + s.due);
        // semana: bolinha laranja = estudou, azul = protegido, cinza = não estudou; hoje com a letra sublinhada
        Calendar cal = Calendar.getInstance();
        int dow = cal.get(Calendar.DAY_OF_WEEK) - 1;
        for (int i = 0; i < 7; i++) {
            int x = s.week.length == 7 ? s.week[i] : 0;
            if (i == 6 && s.today > 0) x = Math.max(x, s.today);
            int d = ((dow - 6 + i) % 7 + 7) % 7;
            v.setTextViewText(DAYS[i], String.valueOf(LET.charAt(d)));
            v.setInt(DAYS[i], "setBackgroundResource", x > 0 ? R.drawable.w_dot_on : x < 0 ? R.drawable.w_dot_frz : R.drawable.w_dot_off);
            v.setTextColor(DAYS[i], x != 0 ? Color.WHITE : soft);
        }
        // missões
        int done = 0;
        for (int i = 0; i < 3; i++) {
            if (i < s.misT.length) {
                v.setViewVisibility(MR[i], android.view.View.VISIBLE);
                v.setTextViewText(MT[i], (s.misOk[i] ? "✓ " : "") + s.misT[i]);
                v.setTextColor(MT[i], s.misOk[i] ? soft : ink);
                v.setTextViewText(MC[i], s.misOk[i] ? "feito" : Math.min(s.misC[i], s.misN[i]) + "/" + s.misN[i]);
                v.setProgressBar(MP[i], 100, Math.min(100, s.misC[i] * 100 / s.misN[i]), false);
                if (s.misOk[i]) done++;
            } else v.setViewVisibility(MR[i], android.view.View.GONE);
        }
        v.setTextViewText(R.id.w_mn, s.misT.length == 0 ? "abra o app" : done == 3 ? "🏆 3/3" : done + "/3");
        v.setTextViewText(R.id.w_next, !s.next.isEmpty() ? "▶ Próxima: " + s.next : !s.exam.isEmpty() ? "🎯 " + s.exam : "Treino MM");
        v.setOnClickPendingIntent(R.id.w_root, open(c, "#/curso", 20));
        v.setOnClickPendingIntent(R.id.w_due, open(c, "#/revisar", 21));
        v.setOnClickPendingIntent(R.id.w_next, open(c, s.nextN.isEmpty() ? "#/curso" : "#/aula/" + s.nextN, 22));
        v.setOnClickPendingIntent(R.id.w_mis, open(c, "#/missoes", 23));
        v.setOnClickPendingIntent(R.id.w_coin, open(c, "#/loja", 24));
        v.setOnClickPendingIntent(R.id.w_lvl, open(c, "#/niveis", 25));
        v.setTextViewText(R.id.w_a0, s.nextN.isEmpty() ? "▶ Curso" : "▶ Aula " + s.nextN);
        v.setOnClickPendingIntent(R.id.w_a0, open(c, s.nextN.isEmpty() ? "#/curso" : "#/aula/" + s.nextN, 26));
        v.setOnClickPendingIntent(R.id.w_a1, open(c, "#/revisar", 27));
        v.setOnClickPendingIntent(R.id.w_a2, open(c, "#/sim", 28));
        return v;
    }
}
