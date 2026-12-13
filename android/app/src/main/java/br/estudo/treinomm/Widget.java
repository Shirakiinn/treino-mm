package br.estudo.treinomm;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.widget.RemoteViews;

/** Widget da tela inicial: ofensiva, meta de hoje, cartões para revisar e próxima aula. */
public class Widget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) m.updateAppWidget(id, views(c));
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, Widget.class));
        if (ids != null && ids.length > 0) for (int id : ids) m.updateAppWidget(id, views(c));
    }

    static PendingIntent open(Context c, String route, int code) {
        Intent i = new Intent(c, MainActivity.class).putExtra("route", route)
                .setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getActivity(c, code, i, flags);
    }

    static RemoteViews views(Context c) {
        Stats s = Stats.load(c);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
        boolean studied = s.studiedToday();
        v.setImageViewResource(R.id.w_mila, s.goalDone() ? R.drawable.mila_festa : studied ? R.drawable.mila_feliz : s.streak > 0 ? R.drawable.mila_foco : R.drawable.mila_dormindo);
        v.setTextViewText(R.id.w_streak, "🔥 " + s.streak);
        v.setTextColor(R.id.w_streak, Color.parseColor(studied ? "#ff8a00" : "#9aa5af"));
        String sub;
        if (s.goalDone()) sub = "Meta de hoje batida!";
        else if (studied) sub = "Faltam " + (s.goal - s.today) + " XP para a meta";
        else if (s.streak > 0) sub = "Ofensiva em risco: estude hoje!";
        else sub = "Comece uma ofensiva hoje";
        v.setTextViewText(R.id.w_sub, sub);
        v.setTextColor(R.id.w_sub, Color.parseColor(!studied && s.streak > 0 ? "#e0521b" : "#3c4650"));
        v.setProgressBar(R.id.w_prog, 100, Math.min(100, s.today * 100 / Math.max(1, s.goal)), false);
        v.setTextViewText(R.id.w_goal, s.today + "/" + s.goal + " XP");
        v.setTextViewText(R.id.w_due, "🧠 " + s.due + (s.due == 1 ? " cartão" : " cartões"));
        v.setTextViewText(R.id.w_next, s.next.isEmpty() ? "Treino MM" : s.next);
        v.setOnClickPendingIntent(R.id.w_root, open(c, "#/curso", 20));
        v.setOnClickPendingIntent(R.id.w_due, open(c, "#/revisar", 21));
        v.setOnClickPendingIntent(R.id.w_next, open(c, s.nextN.isEmpty() ? "#/curso" : "#/aula/" + s.nextN, 22));
        return v;
    }
}
