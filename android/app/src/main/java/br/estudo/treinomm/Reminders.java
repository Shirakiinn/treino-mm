package br.estudo.treinomm;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.os.Build;

import java.util.Calendar;
import java.util.Random;

/** Lembrete diário da Mila: no horário escolhido e às 21h30 se a ofensiva estiver em risco. */
public class Reminders extends BroadcastReceiver {
    static final String ACTION = "br.estudo.treinomm.LEMBRETE";
    static final String CHANNEL = "lembrete";

    static boolean on(Context c) { return Stats.prefs(c).getBoolean("remOn", true); }
    static int hour(Context c) { return Stats.prefs(c).getInt("remH", 20); }
    static int minute(Context c) { return Stats.prefs(c).getInt("remM", 0); }

    static void set(Context c, boolean on, int h, int m) {
        Stats.prefs(c).edit().putBoolean("remOn", on).putInt("remH", h).putInt("remM", m).putBoolean("remSet", true).apply();
        schedule(c);
    }

    static PendingIntent pi(Context c, String kind) {
        Intent i = new Intent(c, Reminders.class).setAction(ACTION).putExtra("kind", kind);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        int code = "risco".equals(kind) ? 2 : "virada".equals(kind) ? 3 : "tick".equals(kind) ? 4 : 1;
        return PendingIntent.getBroadcast(c, code, i, flags);
    }

    static long nextAt(int h, int m) {
        Calendar k = Calendar.getInstance();
        k.set(Calendar.HOUR_OF_DAY, h); k.set(Calendar.MINUTE, m); k.set(Calendar.SECOND, 0); k.set(Calendar.MILLISECOND, 0);
        if (k.getTimeInMillis() <= System.currentTimeMillis() + 30000) k.add(Calendar.DAY_OF_YEAR, 1);
        return k.getTimeInMillis();
    }

    /** Widgets se atualizam sozinhos: logo depois da meia-noite (ofensiva/semana/missões viram)
     *  e a cada ~hora ao longo do dia (sem acordar o celular). Não depende de abrir o app. */
    static void scheduleRefresh(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        alarm(am, nextAt(0, 1), pi(c, "virada"));
        long hour = AlarmManager.INTERVAL_HOUR;
        Intent t = new Intent(c, Reminders.class).setAction(ACTION).putExtra("kind", "tick");
        int nf = PendingIntent.FLAG_NO_CREATE | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        if (PendingIntent.getBroadcast(c, 4, t, nf) != null) return; // a repetição já está agendada
        am.setInexactRepeating(AlarmManager.RTC, System.currentTimeMillis() + hour, hour, pi(c, "tick"));
    }

    static void schedule(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        scheduleRefresh(c);
        am.cancel(pi(c, "diario"));
        am.cancel(pi(c, "risco"));
        if (!on(c)) return;
        int h = hour(c), m = minute(c);
        alarm(am, nextAt(h, m), pi(c, "diario"));
        if (h * 60 + m < 21 * 60 + 30) alarm(am, nextAt(21, 30), pi(c, "risco"));
    }

    static void alarm(AlarmManager am, long at, PendingIntent p) {
        if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
        else am.set(AlarmManager.RTC_WAKEUP, at, p);
    }

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (ACTION.equals(a)) {
            Stats s = Stats.load(c);
            String kind = i.getStringExtra("kind");
            if ("virada".equals(kind) || "tick".equals(kind)) {
                if ("virada".equals(kind)) scheduleRefresh(c); // agenda a próxima virada
                Widget.updateAll(c);
                return;
            }
            boolean risco = "risco".equals(kind);
            if (!s.studiedToday() && (!risco || s.streak > 0)) notify(c, s, risco);
        }
        schedule(c);
        Widget.updateAll(c);
    }

    static void channel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Lembrete diário", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("A Mila lembra você de estudar e de manter a ofensiva");
        nm.createNotificationChannel(ch);
    }

    static String[] message(Stats s, boolean risco) {
        Random r = new Random();
        if (s.savedYesterday && s.freezes == 0) {
            return new String[]{"🧊 Ontem a proteção salvou sua ofensiva", "Hoje você está sem proteção: se não estudar, os " + s.streak + (s.streak == 1 ? " dia" : " dias") + " de ofensiva zeram."};
        }
        if (risco || s.streak > 0) {
            String[][] o = {
                {"🔥 Sua ofensiva de " + s.streak + (s.streak == 1 ? " dia" : " dias") + " está em risco!", "Cinco cartões de revisão já salvam o dia. Bora?"},
                {"A Mila está de olho na sua ofensiva 👀", s.streak + (s.streak == 1 ? " dia" : " dias") + " seguidos. Não deixa a chama apagar hoje!"},
                {"Ainda dá tempo! 🔥", "Uma aula ou uma revisão rápida mantém seus " + s.streak + (s.streak == 1 ? " dia" : " dias") + " de ofensiva."}
            };
            return o[r.nextInt(o.length)];
        }
        String extra = s.due > 0 ? "Tem " + s.due + " cartões esperando revisão." : (s.next.isEmpty() ? "Bora treinar no simulador?" : "Próxima: " + s.next + ".");
        String[][] o = {
            {"Hora do MM com a Mila! 📦", extra},
            {"Que tal 5 minutinhos de SAP? 🧠", extra},
            {"A MIGO não se lança sozinha 😄", "Começa uma ofensiva hoje. " + extra}
        };
        return o[r.nextInt(o.length)];
    }

    static void notify(Context c, Stats s, boolean risco) {
        channel(c);
        String[] m = message(s, risco);
        Intent open = new Intent(c, MainActivity.class).putExtra("route", s.due > 0 ? "#/revisar" : "#/curso")
                .setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        PendingIntent p = PendingIntent.getActivity(c, 10, open, flags);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CHANNEL) : new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_stat_mila)
                .setLargeIcon(BitmapFactory.decodeResource(c.getResources(), R.drawable.mila_foco))
                .setColor(Color.parseColor("#14a38b"))
                .setContentTitle(m[0]).setContentText(m[1])
                .setStyle(new Notification.BigTextStyle().bigText(m[1]))
                .setAutoCancel(true).setContentIntent(p);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        try { nm.notify(1, b.build()); } catch (SecurityException ignored) { }
    }

    static boolean allowed(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        return Build.VERSION.SDK_INT < 24 || nm.areNotificationsEnabled();
    }
}
