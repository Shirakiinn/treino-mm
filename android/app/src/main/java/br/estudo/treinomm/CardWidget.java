package br.estudo.treinomm;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.view.View;
import android.widget.RemoteViews;

/** Widget "Cartão do dia": mostra a frente de um cartão; toque vira e mostra a resposta. */
public class CardWidget extends AppWidgetProvider {
    static final String FLIP = "br.estudo.treinomm.CARD_FLIP";

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { updateAll(c); }

    @Override
    public void onReceive(Context c, Intent i) {
        if (FLIP.equals(i.getAction())) {
            Stats s = Stats.load(c);
            String k = Stats.today() + "|" + s.cardId;
            boolean open = k.equals(Stats.prefs(c).getString("cardFlip", ""));
            Stats.prefs(c).edit().putString("cardFlip", open ? "" : k).apply();
            updateAll(c);
            return;
        }
        super.onReceive(c, i);
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, CardWidget.class));
        if (ids == null || ids.length == 0) return;
        Stats s = Stats.load(c);
        boolean flipped = (Stats.today() + "|" + s.cardId).equals(Stats.prefs(c).getString("cardFlip", ""));
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_card);
        if (s.cardF.isEmpty()) {
            v.setTextViewText(R.id.c_front, "Abra o app uma vez para receber o cartão do dia");
            v.setViewVisibility(R.id.c_back, View.GONE);
        } else {
            v.setTextViewText(R.id.c_front, s.cardF);
            v.setTextViewText(R.id.c_back, flipped ? s.cardB : "Toque para ver a resposta");
            v.setViewVisibility(R.id.c_back, View.VISIBLE);
            v.setImageViewResource(R.id.c_mila, flipped ? R.drawable.mila_feliz : R.drawable.mila_foco);
        }
        v.setTextViewText(R.id.c_rev, s.due > 0 ? "Revisar " + s.due : "Revisar");
        Intent f = new Intent(c, CardWidget.class).setAction(FLIP);
        int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        v.setOnClickPendingIntent(R.id.c_box, PendingIntent.getBroadcast(c, 30, f, fl));
        v.setOnClickPendingIntent(R.id.c_rev, Widget.open(c, "#/revisar", 31));
        v.setOnClickPendingIntent(R.id.c_title, Widget.open(c, "#/revisar", 32));
        for (int id : ids) m.updateAppWidget(id, v);
    }
}
