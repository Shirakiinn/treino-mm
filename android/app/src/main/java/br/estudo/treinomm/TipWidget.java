package br.estudo.treinomm;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.widget.RemoteViews;

/** Widget "Dica da Mila": uma dica por vez (muda sozinha a cada dia; "Outra dica" passa para a próxima). */
public class TipWidget extends AppWidgetProvider {
    static final String NEXT = "br.estudo.treinomm.TIP_NEXT";

    static final String[][] BASE = {
        {"💡 Dica da Mila", "MIGO 101 com pedido: confira centro, depósito e tipo de movimento antes de lançar."},
        {"🔎 Suporte", "Erro de conta na entrada? Olhe a OBYC (chave BSX) para a classe de avaliação do material."},
        {"🧾 Fatura", "MIRO bloqueada? Veja as tolerâncias e libere na MRBR."},
        {"🧠 Memória", "ME21N cria pedido, ME22N modifica, ME23N exibe. Mesma lógica em quase tudo: 1 cria, 2 modifica, 3 exibe."},
    };

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { updateAll(c); }

    @Override
    public void onReceive(Context c, Intent i) {
        if (NEXT.equals(i.getAction())) {
            int k = Stats.prefs(c).getInt("tipIdx", 0);
            Stats.prefs(c).edit().putInt("tipIdx", k + 1).apply();
            updateAll(c);
            return;
        }
        super.onReceive(c, i);
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, TipWidget.class));
        if (ids == null || ids.length == 0) return;
        Stats s = Stats.load(c);
        boolean has = s.tipT.length > 0;
        int n = has ? s.tipT.length : BASE.length;
        // uma dica diferente a cada dia, e "Outra dica" anda a partir dela
        int day = (int) (System.currentTimeMillis() / 86400000L);
        int k = ((day + Stats.prefs(c).getInt("tipIdx", 0)) % n + n) % n;
        String cat = has ? s.tipC[k] : BASE[k][0], txt = has ? s.tipT[k] : BASE[k][1];
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_tip);
        Widget.mila(c, v, R.id.t_mila, s.goalDone() ? "festa" : "feliz");
        v.setTextViewText(R.id.t_cat, cat.isEmpty() ? "💡 Dica da Mila" : cat);
        v.setTextViewText(R.id.t_text, txt);
        String lv = "Nv " + Math.max(1, s.level) + (s.lvName.isEmpty() ? "" : " · " + s.lvName);
        v.setTextViewText(R.id.t_lvl, s.coins >= 0 ? lv + "  🪙 " + s.coins : lv);
        Intent f = new Intent(c, TipWidget.class).setAction(NEXT);
        int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        v.setOnClickPendingIntent(R.id.t_next, PendingIntent.getBroadcast(c, 40, f, fl));
        v.setOnClickPendingIntent(R.id.t_mila, Widget.open(c, "#/curso", 41));
        v.setOnClickPendingIntent(R.id.t_box, Widget.open(c, "#/curso", 42));
        v.setOnClickPendingIntent(R.id.t_lvl, Widget.open(c, "#/niveis", 43));
        for (int id : ids) m.updateAppWidget(id, v);
    }
}
