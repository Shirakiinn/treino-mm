package br.estudo.treinomm;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Casca nativa: mostra o conteúdo web (curso + simulador) num WebView.
 * O conteúdo vem embutido no APK (assets/www) e é atualizado sozinho:
 * ao abrir, o app lê version.json no GitHub; se houver versão nova,
 * baixa bundle.zip, descompacta em files/ e passa a usá-la (offline).
 */
public class MainActivity extends Activity {
    static final int SHELL_VERSION = 5;
    static final int REQ_FILE = 4711;
    android.webkit.ValueCallback<Uri[]> fileCb;
    static final String HOST = "app.treinomm.local";
    static final String ORIGIN = "https://" + HOST + "/";
    static final String DEFAULT_UPDATE_BASE =
            "https://raw.githubusercontent.com/Shirakiinn/treino-mm/main/dist/";

    WebView web;
    /* login do Google feito no navegador: volta por treinomm://login?rt=... (refresh token do Firebase) */
    volatile String pendingLogin = null;
    TextToSpeech tts;
    volatile boolean ttsReady = false;
    SharedPreferences prefs;
    volatile boolean checking = false;
    static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html"); MIME.put("htm", "text/html");
        MIME.put("js", "application/javascript"); MIME.put("css", "text/css");
        MIME.put("json", "application/json"); MIME.put("svg", "image/svg+xml");
        MIME.put("png", "image/png"); MIME.put("jpg", "image/jpeg"); MIME.put("jpeg", "image/jpeg");
        MIME.put("gif", "image/gif"); MIME.put("webp", "image/webp"); MIME.put("ico", "image/x-icon");
        MIME.put("woff", "font/woff"); MIME.put("woff2", "font/woff2"); MIME.put("txt", "text/plain");
        MIME.put("md", "text/plain");
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        prefs = getSharedPreferences("app", MODE_PRIVATE);
        Window w = getWindow();
        bars("#ffffff", true);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#f5f6f7"));
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setSupportZoom(true);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        web.addJavascriptInterface(new Bridge(), "AndroidApp");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, android.webkit.ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("image/*");
                try {
                    startActivityForResult(Intent.createChooser(i, "Escolher foto"), REQ_FILE);
                } catch (Exception e) {
                    fileCb = null; cb.onReceiveValue(null); return false;
                }
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return serve(u.getPath());
                return null;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                openExternal(u.toString());
                return true;
            }
        });

        pendingLogin = loginOf(getIntent());
        String start = ORIGIN + "index.html" + routeOf(getIntent());
        if (b != null) web.restoreState(b);
        else web.loadUrl(start);
        checkUpdate(false);
        initTts();
        // primeira vez nesta versão: lembrete diário ligado às 20h e pede permissão de notificação (Android 13+)
        if (!prefs.getBoolean("remSet", false)) {
            Reminders.set(this, true, 20, 0);
            askNotif();
        } else Reminders.schedule(this);
    }

    void bars(String color, boolean light) {
        Window w = getWindow();
        int c = Color.parseColor(color);
        w.setStatusBarColor(c);
        w.setNavigationBarColor(c);
        int f = 0;
        if (light && Build.VERSION.SDK_INT >= 23) f |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (light && Build.VERSION.SDK_INT >= 27) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        w.getDecorView().setSystemUiVisibility(f);
        if (web != null) web.setBackgroundColor(c);
    }

    static String routeOf(Intent i) {
        String r = i != null ? i.getStringExtra("route") : null;
        return r != null && r.matches("#/[A-Za-z0-9/_-]*") ? r : "";
    }

    static String loginOf(Intent i) {
        Uri d = i != null ? i.getData() : null;
        if (d == null || !"treinomm".equals(d.getScheme()) || !"login".equals(d.getHost())) return null;
        String rt = d.getQueryParameter("rt");
        return rt != null && rt.length() > 20 && rt.length() < 4000 ? rt : null;
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        final String lg = loginOf(i);
        if (lg != null) { web.evaluateJavascript("window.onAppLogin&&window.onAppLogin(" + JSONObject.quote(lg) + ")", null); return; }
        final String r = routeOf(i);
        if (!r.isEmpty()) web.evaluateJavascript("location.hash=" + JSONObject.quote(r), null);
    }

    void askNotif() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED)
            requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 7);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) { web.onResume(); web.resumeTimers(); }
        if (web != null) web.evaluateJavascript("window.__onResume&&window.__onResume()", null);
    }

    /* ---------- voz (narração das videoaulas) ---------- */

    void initTts() {
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS) return;
                tts.setLanguage(new Locale("pt", "BR"));
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    public void onStart(String id) { }
                    public void onDone(String id) { ttsDone(id, false); }
                    public void onError(String id) { ttsDone(id, true); }
                    public void onStop(String id, boolean interrupted) { ttsDone(id, true); }
                });
                ttsReady = true;
            }
        });
    }

    void ttsDone(final String id, final boolean fail) {
        if (id == null || !id.matches("[A-Za-z0-9_-]+")) return;
        runOnUiThread(new Runnable() { public void run() {
            web.evaluateJavascript("window.__ttsDone&&window.__ttsDone('" + id + "'," + fail + ")", null);
        }});
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
        // app em segundo plano: para animações e timers do WebView (bateria)
        if (web != null) { web.onPause(); web.pauseTimers(); }
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        super.onDestroy();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.appBack&&window.appBack())?'1':'0'", new android.webkit.ValueCallback<String>() {
            public void onReceiveValue(String value) {
                if (value != null && value.contains("1")) return;
                if (web.canGoBack()) web.goBack();
                else finish();
            }
        });
    }

    /* ---------- servir arquivos ---------- */

    File contentDir() {
        String cur = prefs.getString("dir", null);
        if (cur == null) return null;
        // conteúdo baixado mais velho que o que veio no APK não vale (APK novo instalado por cima)
        if (prefs.getInt("ver", 0) < bundledVersion()) return null;
        File d = new File(getFilesDir(), cur);
        return new File(d, "index.html").exists() ? d : null;
    }

    WebResourceResponse serve(String path) {
        if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
        path = path.replaceAll("\\.\\.", "");
        String rel = path.startsWith("/") ? path.substring(1) : path;
        String ext = rel.contains(".") ? rel.substring(rel.lastIndexOf('.') + 1).toLowerCase() : "";
        String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
        InputStream in = null;
        try {
            File d = contentDir();
            if (d != null) {
                File f = new File(d, rel);
                if (f.isFile()) in = new FileInputStream(f);
            }
            if (in == null) in = getAssets().open("www/" + rel);
        } catch (Exception e) {
            in = null;
        }
        if (in == null) return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                new HashMap<String, String>(), new java.io.ByteArrayInputStream(new byte[0]));
        WebResourceResponse resp = new WebResourceResponse(mime, "utf-8", in);
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-cache");
        h.put("Access-Control-Allow-Origin", "*");
        resp.setResponseHeaders(h);
        return resp;
    }

    int bundledCache = -1;

    int bundledVersion() {
        if (bundledCache >= 0) return bundledCache;
        try {
            return bundledCache = new JSONObject(readAll(getAssets().open("www/version.json"))).optInt("version", 0);
        } catch (Exception e) { return 0; }
    }

    int currentVersion() {
        int bv = bundledVersion();
        int dv = contentDir() != null ? prefs.getInt("ver", 0) : 0;
        return Math.max(bv, dv);
    }

    /* ---------- atualização automática ---------- */

    String updateBase() {
        String u = prefs.getString("updateBase", DEFAULT_UPDATE_BASE);
        return u.endsWith("/") ? u : u + "/";
    }

    void js(final String code) {
        runOnUiThread(new Runnable() { public void run() { web.evaluateJavascript(code, null); } });
    }

    void checkUpdate(final boolean manual) {
        if (checking) return;
        checking = true;
        new Thread(new Runnable() { public void run() {
            try {
                String base = updateBase();
                JSONObject v = new JSONObject(new String(get(base + "version.json?t=" + System.currentTimeMillis()), "UTF-8"));
                int remote = v.optInt("version", 0);
                int minShell = v.optInt("minShell", 1);
                if (minShell > SHELL_VERSION) {
                    js("window.onShellUpdate&&onShellUpdate(" + JSONObject.quote(v.optString("apk", "")) + ")");
                }
                if (remote > currentVersion()) {
                    js("window.onUpdateStatus&&onUpdateStatus('baixando'," + remote + ")");
                    String zipName = v.optString("zip", "bundle.zip");
                    byte[] zip = get(base + zipName + "?v=" + remote);
                    String dirName = "www-" + remote;
                    File tmp = new File(getFilesDir(), dirName + ".tmp");
                    deleteRec(tmp);
                    tmp.mkdirs();
                    unzip(zip, tmp);
                    if (!new File(tmp, "index.html").exists()) throw new Exception("pacote sem index.html");
                    File dst = new File(getFilesDir(), dirName);
                    deleteRec(dst);
                    if (!tmp.renameTo(dst)) throw new Exception("falha ao instalar");
                    String old = prefs.getString("dir", null);
                    prefs.edit().putString("dir", dirName).putInt("ver", remote).apply();
                    if (old != null && !old.equals(dirName)) deleteRec(new File(getFilesDir(), old));
                    js("window.onAppUpdate&&onAppUpdate(" + remote + "," + JSONObject.quote(v.optString("notes", "")) + ")");
                } else if (manual) {
                    js("window.onUpdateStatus&&onUpdateStatus('em-dia'," + currentVersion() + ")");
                }
            } catch (Exception e) {
                if (manual) js("window.onUpdateStatus&&onUpdateStatus('erro'," + JSONObject.quote(String.valueOf(e.getMessage())) + ")");
            } finally {
                checking = false;
            }
        }}).start();
    }

    static byte[] get(String url) throws Exception {
        HttpURLConnection c = null;
        for (int i = 0; i < 5; i++) {
            c = (HttpURLConnection) new URL(url).openConnection();
            c.setConnectTimeout(15000);
            c.setReadTimeout(60000);
            c.setUseCaches(false);
            c.setInstanceFollowRedirects(true);
            int code = c.getResponseCode();
            if (code >= 300 && code < 400) { url = c.getHeaderField("Location"); c.disconnect(); continue; }
            if (code != 200) throw new Exception("HTTP " + code);
            break;
        }
        InputStream in = new BufferedInputStream(c.getInputStream());
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        byte[] buf = new byte[65536];
        int n;
        while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
        in.close();
        c.disconnect();
        return bo.toByteArray();
    }

    static String readAll(InputStream in) throws Exception {
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
        in.close();
        return bo.toString("UTF-8");
    }

    static void unzip(byte[] data, File dir) throws Exception {
        String root = dir.getCanonicalPath() + File.separator;
        ZipInputStream z = new ZipInputStream(new java.io.ByteArrayInputStream(data));
        ZipEntry e;
        byte[] buf = new byte[65536];
        while ((e = z.getNextEntry()) != null) {
            File f = new File(dir, e.getName());
            if (!f.getCanonicalPath().startsWith(root)) continue;
            if (e.isDirectory()) { f.mkdirs(); continue; }
            f.getParentFile().mkdirs();
            OutputStream o = new FileOutputStream(f);
            int n;
            while ((n = z.read(buf)) > 0) o.write(buf, 0, n);
            o.close();
        }
        z.close();
    }

    static void deleteRec(File f) {
        if (f == null || !f.exists()) return;
        File[] kids = f.listFiles();
        if (kids != null) for (File k : kids) deleteRec(k);
        f.delete();
    }

    void openSettings() {
        try {
            Intent i = new Intent("android.settings.APP_NOTIFICATION_SETTINGS").putExtra("android.provider.extra.APP_PACKAGE", getPackageName());
            startActivity(i);
        } catch (Exception e) {
            openExternal("package:" + getPackageName());
        }
    }

    void openExternal(String url) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (Exception ignored) { }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == REQ_FILE) {
            if (fileCb != null) {
                Uri[] r = null;
                if (res == RESULT_OK && data != null) {
                    if (data.getData() != null) r = new Uri[]{ data.getData() };
                    else if (data.getClipData() != null && data.getClipData().getItemCount() > 0) r = new Uri[]{ data.getClipData().getItemAt(0).getUri() };
                }
                fileCb.onReceiveValue(r);
                fileCb = null;
            }
            return;
        }
        super.onActivityResult(req, res, data);
    }

    /* ---------- ponte JS ---------- */

    class Bridge {
        @JavascriptInterface
        public String info() {
            try {
                JSONObject o = new JSONObject();
                o.put("shell", SHELL_VERSION);
                try { o.put("name", getPackageManager().getPackageInfo(getPackageName(), 0).versionName); } catch (Exception ignored) { }
                o.put("content", currentVersion());
                o.put("bundled", bundledVersion());
                o.put("updateBase", updateBase());
                return o.toString();
            } catch (Exception e) { return "{}"; }
        }

        @JavascriptInterface
        public void checkUpdate() { MainActivity.this.checkUpdate(true); }

        @JavascriptInterface
        public void reload() { runOnUiThread(new Runnable() { public void run() { web.loadUrl(ORIGIN + "index.html"); } }); }

        @JavascriptInterface
        public void setUpdateBase(String url) {
            if (url == null || url.trim().isEmpty()) prefs.edit().remove("updateBase").apply();
            else prefs.edit().putString("updateBase", url.trim()).apply();
        }

        @JavascriptInterface
        public void resetContent() {
            String old = prefs.getString("dir", null);
            prefs.edit().remove("dir").remove("ver").apply();
            if (old != null) deleteRec(new File(getFilesDir(), old));
            reload();
        }

        @JavascriptInterface
        public void orientation(final String mode) {
            runOnUiThread(new Runnable() { public void run() {
                int o = ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED;
                if ("landscape".equals(mode)) o = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE;
                else if ("portrait".equals(mode)) o = ActivityInfo.SCREEN_ORIENTATION_PORTRAIT;
                setRequestedOrientation(o);
            }});
        }

        @JavascriptInterface
        public void open(String url) { openExternal(url); }

        @JavascriptInterface
        public String takeLogin() { String r = pendingLogin; pendingLogin = null; return r; }

        @JavascriptInterface
        public boolean speak(String text, double rate, String id) {
            if (!ttsReady || tts == null) { ttsDone(id, true); return false; }
            tts.setSpeechRate((float) Math.max(0.5, Math.min(2.5, rate)));
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
            return true;
        }

        @JavascriptInterface
        public void stopSpeak() { if (tts != null) tts.stop(); }

        @JavascriptInterface
        public boolean ttsOk() { return ttsReady; }

        /* ---------- gamificação: widget e lembrete ---------- */
        @JavascriptInterface
        public void setStats(String json) {
            prefs.edit().putString("stats", json).apply();
            Widget.updateAll(MainActivity.this);
        }

        /** Mila com a roupa da loja, em PNG (base64), para os widgets. json = {"feliz":"...", "festa":"...", ...} */
        @JavascriptInterface
        public void setMila(String json) {
            try {
                JSONObject o = new JSONObject(json);
                String[] moods = {"feliz", "festa", "foco", "dormindo"};
                for (String md : moods) {
                    String b = o.optString(md, "");
                    java.io.File f = new java.io.File(getFilesDir(), "mila_" + md + ".png");
                    if (b.isEmpty()) { f.delete(); continue; }
                    int k = b.indexOf(',');
                    byte[] png = android.util.Base64.decode(k >= 0 ? b.substring(k + 1) : b, android.util.Base64.DEFAULT);
                    if (png.length > 400000) continue;
                    java.io.FileOutputStream out = new java.io.FileOutputStream(f);
                    out.write(png);
                    out.close();
                }
            } catch (Exception ignored) { }
            Widget.updateAll(MainActivity.this);
        }

        @JavascriptInterface
        public void setReminder(boolean on, int h, int m) {
            Reminders.set(MainActivity.this, on, Math.max(0, Math.min(23, h)), Math.max(0, Math.min(59, m)));
        }

        @JavascriptInterface
        public String reminderInfo() {
            try {
                JSONObject o = new JSONObject();
                o.put("on", Reminders.on(MainActivity.this));
                o.put("h", Reminders.hour(MainActivity.this));
                o.put("m", Reminders.minute(MainActivity.this));
                o.put("perm", Reminders.allowed(MainActivity.this));
                return o.toString();
            } catch (Exception e) { return "{}"; }
        }

        @JavascriptInterface
        public void askNotif() {
            runOnUiThread(new Runnable() { public void run() {
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") == android.content.pm.PackageManager.PERMISSION_GRANTED && !Reminders.allowed(MainActivity.this)) {
                    // permissão dada mas notificações desligadas nas configurações: abre a tela do app
                    openSettings();
                } else if (Build.VERSION.SDK_INT >= 33) MainActivity.this.askNotif();
                else if (!Reminders.allowed(MainActivity.this)) openSettings();
            }});
        }

        @JavascriptInterface
        public void setBars(final String color, final boolean light) {
            if (color == null || !color.matches("#[0-9a-fA-F]{6}")) return;
            runOnUiThread(new Runnable() { public void run() { bars(color, light); } });
        }

        @JavascriptInterface
        public void testNotif() { Reminders.notify(MainActivity.this, Stats.load(MainActivity.this), false); }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                android.os.Vibrator v = (android.os.Vibrator) getSystemService(VIBRATOR_SERVICE);
                if (v != null) v.vibrate(Math.max(10, Math.min(300, ms)));
            } catch (Exception ignored) { }
        }
    }
}
