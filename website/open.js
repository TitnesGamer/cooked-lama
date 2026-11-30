/**
 * Standalone /open redirect script for COOKED Lama.
 * Zero inline script usage so strict CSP (script-src 'self') holds.
 */
(function () {
  var CONFIG = {
    HOSTING_BASE: "cooked-lama.web.app",
    APK_URL: "https://cooked-lama.web.app/CookedLama.apk",
    ALLOWED_APK_HOSTS: [
      "cooked-lama.web.app",
      "cooked-lama.firebaseapp.com",
      "cooked-lama.firebasestorage.app",
      "firebasestorage.googleapis.com",
      "github.com",
      "objects.githubusercontent.com",
      "releases.githubusercontent.com"
    ],
    APP_PACKAGE: "com.cooked.lama",
    APP_SCHEME: "cookedlama"
  };

  function sanitizeMovieQuery(raw) {
    if (typeof raw !== "string") return "";
    // Strip control characters and angle brackets, collapse whitespace, max 80 chars.
    var cleaned = raw
      .replace(/[\u0000-\u001F\u007F<>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned.slice(0, 80);
  }

  function getValidatedApkUrl(candidate) {
    if (typeof candidate !== "string" || !candidate.startsWith("https://")) {
      return null;
    }
    try {
      var parsed = new URL(candidate);
      if (parsed.protocol !== "https:") return null;
      var host = parsed.hostname.toLowerCase();
      var allowed = CONFIG.ALLOWED_APK_HOSTS.some(function (allowedHost) {
        return host === allowedHost.toLowerCase();
      });
      return allowed ? parsed.toString() : null;
    } catch (_err) {
      return null;
    }
  }

  var params = new URLSearchParams(window.location.search);
  var movieTitle = sanitizeMovieQuery(params.get("q") || "");

  var movieLabelEl = document.getElementById("movieLabel");
  var statusSubEl = document.getElementById("statusSub");
  var openAppBtn = document.getElementById("openAppBtn");
  var downloadBtn = document.getElementById("downloadBtn");
  var configNoticeEl = document.getElementById("configNotice");

  if (movieLabelEl) {
    movieLabelEl.textContent = movieTitle ? 'Movie: "' + movieTitle + '"' : "Launching App Home";
  }

  var safeApkUrl = getValidatedApkUrl(CONFIG.APK_URL);
  var fallbackUrl = safeApkUrl || "https://" + CONFIG.HOSTING_BASE + "/#download";

  var intentQuery = movieTitle ? "?q=" + encodeURIComponent(movieTitle) : "";
  var intentUrl =
    "intent://open" +
    intentQuery +
    "#Intent;scheme=" +
    CONFIG.APP_SCHEME +
    ";package=" +
    CONFIG.APP_PACKAGE +
    ";S.browser_fallback_url=" +
    encodeURIComponent(fallbackUrl) +
    ";end";

  if (openAppBtn) {
    openAppBtn.setAttribute("href", intentUrl);
  }

  if (downloadBtn) {
    if (safeApkUrl) {
      downloadBtn.setAttribute("href", safeApkUrl);
    } else {
      downloadBtn.setAttribute("href", "/#download");
      if (configNoticeEl) {
        configNoticeEl.textContent =
          "Note: Set a valid HTTPS APK_URL in website/open.js and website/app.js before publishing.";
      }
    }
  }

  var isAndroid = /Android/i.test(navigator.userAgent || "");
  if (isAndroid) {
    window.setTimeout(function () {
      window.location.href = intentUrl;
    }, 180);
  } else if (statusSubEl) {
    statusSubEl.textContent =
      "COOKED Lama is built for Android devices. Open this link on your Android phone or download the APK below.";
  }
})();
