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
    static final String FLIP = "br.estudo.treinomm.CARD_FLIP", NEXT = "br.estudo.treinomm.CARD_NEXT";

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { updateAll(c); }

    @Override
    public void onReceive(Context c, Intent i) {
        if (NEXT.equals(i.getAction())) {
            Stats.prefs(c).edit().putInt("cardIdx", Stats.prefs(c).getInt("cardIdx", 0) + 1).putString("cardFlip", "").apply();
            updateAll(c);
            return;
        }
        if (FLIP.equals(i.getAction())) {
            Stats s = Stats.load(c);
            String k = Stats.today() + "|" + cur(c, s)[0];
            boolean open = k.equals(Stats.prefs(c).getString("cardFlip", ""));
            Stats.prefs(c).edit().putString("cardFlip", open ? "" : k).apply();
            updateAll(c);
            return;
        }
        super.onReceive(c, i);
    }

    /** Cartão atual: o do dia, ou um dos próximos da fila quando o usuário toca em "Outro". */
    static String[] cur(Context c, Stats s) {
        int n = s.cId.length;
        if (n == 0) return new String[]{s.cardId, s.cardF, s.cardB, s.cardT};
        int k = Stats.prefs(c).getInt("cardIdx", 0) % n;
        return new String[]{s.cId[k], s.cF[k], s.cB[k], s.cT[k]};
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, CardWidget.class));
        if (ids == null || ids.length == 0) return;
        Stats s = Stats.load(c);
        String[] cd = cur(c, s);
        boolean flipped = (Stats.today() + "|" + cd[0]).equals(Stats.prefs(c).getString("cardFlip", ""));
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_card);
        if (cd[1].isEmpty()) {
            v.setTextViewText(R.id.c_front, "Abra o app uma vez para receber o cartão do dia");
            v.setViewVisibility(R.id.c_back, View.GONE);
        } else {
            v.setTextViewText(R.id.c_front, cd[1]);
            v.setTextViewText(R.id.c_back, flipped ? cd[2] : "Toque para ver a resposta");
            v.setViewVisibility(R.id.c_back, View.VISIBLE);
        }
        v.setTextViewText(R.id.c_tag, cd[3].isEmpty() ? "CARTÃO" : cd[3].toUpperCase());
        Widget.mila(c, v, R.id.c_mila, flipped ? "feliz" : "foco");
        v.setTextViewText(R.id.c_rev, s.due > 0 ? "Revisar " + s.due : "Revisar");
        Intent f = new Intent(c, CardWidget.class).setAction(FLIP);
        int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        v.setOnClickPendingIntent(R.id.c_box, PendingIntent.getBroadcast(c, 30, f, fl));
        v.setOnClickPendingIntent(R.id.c_rev, Widget.open(c, "#/revisar", 31));
        Intent nx = new Intent(c, CardWidget.class).setAction(NEXT);
        v.setOnClickPendingIntent(R.id.c_next, PendingIntent.getBroadcast(c, 33, nx, fl));
        v.setOnClickPendingIntent(R.id.c_title, Widget.open(c, "#/revisar", 32));
        for (int id : ids) m.updateAppWidget(id, v);
    }
}
