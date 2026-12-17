package app.lumen.studio;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * Hosts the Lumen studio inside a WebView. The whole site ships in assets/www and is served
 * from a private https origin so fetch(), localStorage and the clipboard all behave as they
 * would on a real server.
 */
public class MainActivity extends Activity {

    private static final String HOST = "lumen.local";
    private static final String ORIGIN = "https://" + HOST + "/";
    private static final String HOME = ORIGIN + "index.html";
    private static final String FALLBACK = "file:///android_asset/offline.html";
    private static final String PAPER_LIGHT = "#F7F2E7";
    private static final String PAPER_DARK = "#14130F";

    private static final Map<String, String> MIME = new HashMap<>();

    static {
        MIME.put("html", "text/html");
        MIME.put("css", "text/css");
        MIME.put("js", "application/javascript");
        MIME.put("json", "application/json");
        MIME.put("svg", "image/svg+xml");
        MIME.put("png", "image/png");
        MIME.put("jpg", "image/jpeg");
        MIME.put("jpeg", "image/jpeg");
        MIME.put("webp", "image/webp");
        MIME.put("woff2", "font/woff2");
        MIME.put("mp3", "audio/mpeg");
        MIME.put("txt", "text/plain");
        MIME.put("webmanifest", "application/manifest+json");
    }

    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        applySystemBars(false);
        mountWebView();
        if (state != null) {
            web.restoreState(state);
        } else {
            web.loadUrl(HOME);
        }
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void mountWebView() {
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        s.setUseWideViewPort(false);
        s.setLoadWithOverviewMode(false);
        s.setDefaultTextEncodingName("utf-8");
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) s.setSafeBrowsingEnabled(false);

        web.setBackgroundColor(Color.parseColor(PAPER_LIGHT));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Shell(), "LumenAndroid");
        web.setWebViewClient(new StudioClient());
        setContentView(web);
    }

    /** Maps lumen.local paths onto the www folder inside the APK assets. */
    private WebResourceResponse serve(Uri uri) {
        if (uri == null || !"https".equals(uri.getScheme()) || !HOST.equals(uri.getHost())) return null;

        String path = uri.getPath();
        if (path == null || path.isEmpty() || "/".equals(path)) path = "/index.html";

        InputStream in = open(path);
        if (in == null && !path.contains(".")) in = open("/index.html");
        if (in == null) {
            Map<String, String> missing = new HashMap<>();
            missing.put("Cache-Control", "no-store");
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", missing,
                    new ByteArrayInputStream(new byte[0]));
        }

        String ext = path.substring(path.lastIndexOf('.') + 1).toLowerCase();
        String mime = MIME.get(ext);
        if (mime == null) mime = "application/octet-stream";
        boolean textual = mime.startsWith("text/") || mime.endsWith("json") || mime.endsWith("javascript");
        Map<String, String> headers = new HashMap<>();
        // Code must revalidate: a cached core.js from an older install would leave the
        // new index.html talking to a deaf bundle after an app update.
        boolean code = ext.equals("html") || ext.equals("css") || ext.equals("js");
        headers.put("Cache-Control", code ? "no-cache, must-revalidate" : "max-age=604800");
        return new WebResourceResponse(mime, textual ? "utf-8" : null, 200, "OK", headers, in);
    }

    private InputStream open(String path) {
        try {
            return getAssets().open("www" + path);
        } catch (FileNotFoundException missing) {
            return null;
        } catch (IOException io) {
            return null;
        }
    }

    private boolean openOutside(Uri uri) {
        if (uri == null) return false;
        String scheme = uri.getScheme();
        if ("https".equals(scheme) && HOST.equals(uri.getHost())) return false;
        if ("file".equals(scheme) || "about".equals(scheme) || "data".equals(scheme)) return false;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (Exception ignored) {
            return true;
        }
        return true;
    }

    private void applySystemBars(boolean dark) {
        int color = Color.parseColor(dark ? PAPER_DARK : PAPER_LIGHT);
        Window window = getWindow();
        window.setStatusBarColor(color);
        window.setNavigationBarColor(color);

        View decor = window.getDecorView();
        int flags = decor.getSystemUiVisibility();
        if (dark) {
            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        } else {
            flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            if (dark) {
                flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            } else {
                flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            }
        }
        decor.setSystemUiVisibility(flags);
        if (web != null) web.setBackgroundColor(color);
    }

    private class StudioClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            return serve(request.getUrl());
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return openOutside(request.getUrl());
        }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (request.isForMainFrame()) view.loadUrl(FALLBACK);
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            // The renderer died, usually under memory pressure. Rebuild instead of dying with it.
            if (view != web) return true;
            ViewGroup parent = (ViewGroup) view.getParent();
            if (parent != null) parent.removeView(view);
            view.destroy();
            web = null;
            getWindow().getDecorView().post(new Runnable() {
                @Override
                public void run() {
                    mountWebView();
                    web.loadUrl(HOME);
                }
            });
            return true;
        }
    }

    /** Small surface the web app can call to keep the window chrome in sync. */
    private class Shell {
        @JavascriptInterface
        public void setTheme(final boolean dark) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applySystemBars(dark);
                }
            });
        }
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
