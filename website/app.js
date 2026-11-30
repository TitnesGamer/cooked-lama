import { trackEvent } from "./firebase.js";

/**
 * ============================================================================
 * COOKED Lama — MASTER CONFIGURATION (HTML / CSS / JS + Firebase)
 * Edit these values once before publishing to Firebase Hosting.
 * ============================================================================
 */
const CONFIG = {
  HOSTING_BASE: "cooked-lama.web.app",
  OPEN_PATH: "/open",
  APK_URL: "https://cooked-lama.web.app/CookedLama.apk",
  ALLOWED_APK_HOSTS: [
    "cooked-lama.web.app",
    "cooked-lama.firebaseapp.com",
    "cooked-lama.firebasestorage.app",
    "firebasestorage.googleapis.com",
    "github.com",
    "objects.githubusercontent.com",
    "releases.githubusercontent.com",
  ],
  APK_SHA256: "PASTE-CHECKSUM-HERE",
  APK_VERSION: "v2.4.0",
  APK_SIZE: "18.4 MB",
  MIN_ANDROID: "Android 7.0+",
  APP_PACKAGE: "com.cooked.lama",
  APP_SCHEME: "cookedlama",
  EMAIL: "support@yourmail.com",
  SOCIALS: {
    Telegram: "https://t.me/cookedlama",
    Instagram: "https://instagram.com/cookedlama",
    YouTube: "https://youtube.com/@cookedlama",
    WhatsApp: "https://whatsapp.com/channel/cookedlama",
  },
};

/**
 * ============================================================================
 * EDITABLE MOVIES CATALOG
 * Keep `title` matched EXACTLY to the movie title inside the Android app.
 * ============================================================================
 */
const MOVIES = [
  {
    id: "mov-01",
    title: "Last Shift",
    year: 2025,
    rating: 4.9,
    genre: "Action",
    duration: "2h 08m",
    trending: true,
    blurb: "One final night patrol turns into a city-wide blackout survival run.",
    poster: { bgFrom: "#1E3A8A", bgTo: "#2878F0", accent: "#FFC94A", motif: "neon-city" },
  },
  {
    id: "mov-02",
    title: "Midnight Masala",
    year: 2026,
    rating: 4.8,
    genre: "Bollywood",
    duration: "2h 24m",
    trending: true,
    blurb: "Two rival Mumbai food-truck crews collide in a high-stakes culinary showdown.",
    poster: { bgFrom: "#FF7A59", bgTo: "#F59E0B", accent: "#FFFFFF", motif: "gold-stage" },
  },
  {
    id: "mov-03",
    title: "Neon Orbit",
    year: 2025,
    rating: 4.7,
    genre: "Hollywood",
    duration: "2h 15m",
    trending: true,
    blurb: "A rogue signal engineer intercepts an encrypted broadcast from low Earth orbit.",
    poster: { bgFrom: "#0B1220", bgTo: "#4F46E5", accent: "#3DD9B0", motif: "cyber" },
  },
  {
    id: "mov-04",
    title: "No Signal at 3AM",
    year: 2025,
    rating: 4.6,
    genre: "Horror",
    duration: "1h 46m",
    trending: true,
    blurb: "An abandoned mountain radio tower starts replaying voices from the future.",
    poster: { bgFrom: "#311042", bgTo: "#7B6CF6", accent: "#FF7A59", motif: "moon" },
  },
  {
    id: "mov-05",
    title: "Double Booking",
    year: 2026,
    rating: 4.8,
    genre: "Comedy",
    duration: "1h 52m",
    trending: true,
    blurb: "Two chaotic wedding planners accidentally book the exact same beach villa.",
    poster: { bgFrom: "#F59E0B", bgTo: "#FFC94A", accent: "#0B1220", motif: "popcorn" },
  },
  {
    id: "mov-06",
    title: "Paper Planes in Lisbon",
    year: 2024,
    rating: 4.7,
    genre: "Romance",
    duration: "1h 58m",
    trending: true,
    blurb: "Strangers trading handwritten tram notes across summer rooftops in Lisbon.",
    poster: { bgFrom: "#FB7185", bgTo: "#FF7A59", accent: "#FFC94A", motif: "heart" },
  },
  {
    id: "mov-07",
    title: "Velocity Protocol",
    year: 2026,
    rating: 4.9,
    genre: "Action",
    duration: "2h 11m",
    trending: false,
    blurb: "An armored courier crew races across coastal tunnels before dawn.",
    poster: { bgFrom: "#0F172A", bgTo: "#2878F0", accent: "#3DD9B0", motif: "cyber" },
  },
  {
    id: "mov-08",
    title: "Monsoon Express",
    year: 2025,
    rating: 4.6,
    genre: "Bollywood",
    duration: "2h 19m",
    trending: false,
    blurb: "Six strangers share a sleeper coach during a storm that changes every plan.",
    poster: { bgFrom: "#059669", bgTo: "#3DD9B0", accent: "#FFC94A", motif: "ocean" },
  },
  {
    id: "mov-09",
    title: "Cactus Motel",
    year: 2024,
    rating: 4.5,
    genre: "Comedy",
    duration: "1h 44m",
    trending: false,
    blurb: "A washed-up indie band hides out in a desert motel run by eccentric locals.",
    poster: { bgFrom: "#D97706", bgTo: "#FFC94A", accent: "#FFFFFF", motif: "desert" },
  },
  {
    id: "mov-10",
    title: "Velvet Echo",
    year: 2025,
    rating: 4.7,
    genre: "Romance",
    duration: "2h 02m",
    trending: false,
    blurb: "A vinyl record restorer discovers an unreleased love song with no artist name.",
    poster: { bgFrom: "#9D174D", bgTo: "#EC4899", accent: "#FFC94A", motif: "heart" },
  },
  {
    id: "mov-11",
    title: "Hollow Corridor",
    year: 2026,
    rating: 4.8,
    genre: "Horror",
    duration: "1h 54m",
    trending: false,
    blurb: "Night-shift archivists uncover a locked wing that never appeared on blueprints.",
    poster: { bgFrom: "#1E1B4B", bgTo: "#6D28D9", accent: "#FFC94A", motif: "moon" },
  },
  {
    id: "mov-12",
    title: "Apex Horizon",
    year: 2025,
    rating: 4.8,
    genre: "Hollywood",
    duration: "2h 28m",
    trending: false,
    blurb: "Deep-sea salvage divers unearth a vessel untouched since 1962.",
    poster: { bgFrom: "#0369A1", bgTo: "#2878F0", accent: "#FFC94A", motif: "ocean" },
  },
  {
    id: "mov-13",
    title: "Jaipur Heist",
    year: 2026,
    rating: 4.9,
    genre: "Bollywood",
    duration: "2h 16m",
    trending: false,
    blurb: "A clever art restorer outsmarts a syndicate during the Pink City festival.",
    poster: { bgFrom: "#B45309", bgTo: "#FF7A59", accent: "#FFC94A", motif: "gold-stage" },
  },
  {
    id: "mov-14",
    title: "Zero Hour Diner",
    year: 2024,
    rating: 4.5,
    genre: "Action",
    duration: "1h 56m",
    trending: false,
    blurb: "A roadside diner becomes the unexpected checkpoint for a runaway witness.",
    poster: { bgFrom: "#1E293B", bgTo: "#334155", accent: "#FF7A59", motif: "neon-city" },
  },
];

const GENRE_CARDS = [
  { genre: "Action", tagline: "High-speed chases & stunts", bg: "#2878F0", darkText: false },
  { genre: "Comedy", tagline: "Weekend laughs & chaos", bg: "#FFC94A", darkText: true },
  { genre: "Romance", tagline: "Late-night feel-good hits", bg: "#FF7A59", darkText: false },
  { genre: "Horror", tagline: "Lights-off midnight thrills", bg: "#7B6CF6", darkText: false },
  { genre: "Bollywood", tagline: "Blockbusters & musicals", bg: "#3DD9B0", darkText: true },
  { genre: "Hollywood", tagline: "Studio epics & sci-fi", bg: "#EAF2FF", darkText: true },
];

const WEEKLY_DROPS = [
  {
    dayNum: "01",
    dayName: "Friday Premieres",
    bg: "#7B6CF6",
    textColor: "#FFFFFF",
    movies: ["Last Shift", "Midnight Masala", "Hollow Corridor"],
  },
  {
    dayNum: "02",
    dayName: "Saturday Binge",
    bg: "#FF7A59",
    textColor: "#0B1220",
    movies: ["Double Booking", "Velocity Protocol", "Velvet Echo"],
  },
  {
    dayNum: "03",
    dayName: "Sunday Classics",
    bg: "#FFC94A",
    textColor: "#0B1220",
    movies: ["Neon Orbit", "Jaipur Heist", "Apex Horizon"],
  },
];

const FEATURES = [
  {
    title: "Wallet",
    description: "Track earned watch coins, check bonus milestones, and manage payouts cleanly inside the Android app.",
    accent: "#2878F0",
    darkIcon: false,
    wide: true,
    metric: "Instant Coin Sync",
    symbol: "◈",
  },
  {
    title: "Market",
    description: "Swap watch points for gift cards, cinema perks, and seasonal digital drops.",
    accent: "#FFC94A",
    darkIcon: true,
    wide: false,
    metric: "40+ Perks",
    symbol: "★",
  },
  {
    title: "AI Assistant",
    description: "Ask for mood-based movie picks in seconds without scrolling endless lists.",
    accent: "#7B6CF6",
    darkIcon: false,
    wide: false,
    metric: "Smart Picks",
    symbol: "✦",
  },
  {
    title: "Rewards & Games",
    description: "Daily check-in streaks, trivia mini-games, and weekend bonus challenges.",
    accent: "#3DD9B0",
    darkIcon: true,
    wide: false,
    metric: "Daily Streaks",
    symbol: "♛",
  },
  {
    title: "Secure Payments",
    description: "Protected reward claims with strict device verification and encrypted checkout steps.",
    accent: "#FF7A59",
    darkIcon: false,
    wide: false,
    metric: "Verified Payouts",
    symbol: "✓",
  },
  {
    title: "Lama Security Center",
    description: "Built-in APK checksum inspection, zero background data leaks, and real-time account alerts.",
    accent: "#2878F0",
    darkIcon: false,
    wide: true,
    metric: "Zero Server Tracking",
    symbol: "⛨",
  },
];

const SECURITY_POINTS = [
  {
    title: "Account Protection",
    detail: "Your app profile stays guarded against unauthorized sessions and suspicious logins.",
  },
  {
    title: "APK Checksum & Fraud Checks",
    detail: "Every release ships with a public SHA-256 hash so you can verify the exact installer.",
  },
  {
    title: "Device Safety & Local-Only Web Data",
    detail: "This website keeps your favorites, searches, and history strictly in your own browser.",
  },
  {
    title: "Instant Security Alerts",
    detail: "Immediate prompts if an unofficial build or tampered package signature is detected.",
  },
];

const STATS = [
  { label: "APK Downloads", value: 180, suffix: "K+", decimals: 0 },
  { label: "Active Android Users", value: 94, suffix: "K+", decimals: 0 },
  { label: "User Rating", value: 4.9, suffix: "/5", decimals: 1 },
  { label: "Movies Indexed", value: 1400, suffix: "+", decimals: 0 },
];

const TESTIMONIALS = [
  {
    name: "Aarav Mehta",
    role: "OnePlus 12R · Mumbai",
    quote: "Tapped Last Shift on the site and it jumped straight to the movie screen inside COOKED Lama. Zero hunting through menus.",
    avatarBg: "#2878F0",
    initials: "AM",
  },
  {
    name: "Priya Nair",
    role: "Pixel 8a · Bengaluru",
    quote: "Runs effortlessly even on mobile data, and verifying the SHA-256 hash before installing gave me real peace of mind.",
    avatarBg: "#3DD9B0",
    initials: "PN",
  },
  {
    name: "Rohan Verma",
    role: "Galaxy A54 · Delhi",
    quote: "The weekend drops list is my Friday routine now. Clean layout, bright mascot, and rewards actually add up fast.",
    avatarBg: "#FFC94A",
    initials: "RV",
  },
];

const INSTALL_STEPS = [
  {
    step: "01",
    title: "Download the verified APK",
    detail: "Tap Download APK above and verify the SHA-256 checksum matches the hash listed below.",
  },
  {
    step: "02",
    title: "Allow browser installs once",
    detail: "When Android asks about installing from your browser, open Settings and toggle Allow from this source.",
  },
  {
    step: "03",
    title: "Tap any movie to launch",
    detail: "Come back to this page anytime—every movie card opens that exact title inside COOKED Lama.",
  },
];

const FAQS = [
  {
    id: "free",
    question: "Is COOKED Lama free to download and use?",
    answer: "Yes. Downloading the COOKED Lama Android APK and browsing the movie catalog is completely free with no subscription required.",
  },
  {
    id: "safe",
    question: "How do I know the APK file is safe and genuine?",
    answer: "Only download from the official link configured on this site and compare your file's SHA-256 checksum against the hash printed in our Download section.",
  },
  {
    id: "install",
    question: "How do I install an APK on Android?",
    answer: "Download the APK, tap the notification or open your Downloads folder, grant permission for your browser to install apps, and tap Install.",
  },
  {
    id: "android-version",
    question: "Which Android versions are supported?",
    answer: "COOKED Lama supports Android 7.0 (Nougat) and newer, optimized to stay smooth on budget and mid-range phones.",
  },
  {
    id: "play-protect",
    question: "Why does Android or Play Protect ask for confirmation?",
    answer: "Android shows a standard confirmation prompt whenever an app is installed outside the Play Store. Verifying our SHA-256 checksum ensures the installer is unmodified.",
  },
  {
    id: "privacy",
    question: "Does this website store my personal data on a server?",
    answer: "No personal profile database is kept. Favorites, watch history, and preferences stay locally inside your browser, while Firebase Analytics records basic anonymous usage events.",
  },
];

const LEGAL_DOCS = {
  privacy: {
    title: "Privacy Policy",
    paragraphs: [
      "COOKED Lama operates this companion catalog as a static web app hosted on Firebase Hosting with Firebase Analytics enabled to measure general feature usage.",
      "Any favorites, search history, watch clicks, or message drafts you save are stored locally inside your own browser's localStorage under the cl_ prefix.",
      "Clearing your browser site data—or clicking Delete All Data inside My Space—permanently removes every locally stored item from your device.",
    ],
  },
  terms: {
    title: "Terms of Use",
    paragraphs: [
      "This website provides movie discovery links and direct Android intent triggers for the COOKED Lama mobile application (package com.cooked.lama).",
      "Movie titles listed on this page map directly to title filters inside your installed Android app. Availability of specific titles inside the app depends on your app version.",
      "Do not redistribute modified APK packages. Always verify the SHA-256 checksum before installing.",
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    paragraphs: [
      "COOKED Lama is provided as-is for Android devices running Android 7.0 or higher. iOS and desktop browsers display a QR code bridge to open titles on an Android phone.",
      "All poster visuals displayed on this companion site are original geometric SVG artwork placeholders.",
    ],
  },
};

/* ============================================================================
 * SECURITY & SANITIZATION HELPERS
 * ============================================================================ */
function sanitizeMovieQuery(raw) {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

function getSafeApkUrl(candidate) {
  const url = typeof candidate === "string" ? candidate : CONFIG.APK_URL;
  if (!url.startsWith("https://")) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();
    const ok = CONFIG.ALLOWED_APK_HOSTS.some((h) => h.toLowerCase() === host);
    return ok ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function isAndroidDevice() {
  return /Android/i.test(navigator.userAgent || "");
}

function buildMovieLink(movieTitle) {
  const base = "https://" + CONFIG.HOSTING_BASE + CONFIG.OPEN_PATH;
  const clean = sanitizeMovieQuery(movieTitle || "");
  return clean ? base + "?q=" + encodeURIComponent(clean) : base;
}

function buildIntentLink(movieTitle) {
  const safeApk = getSafeApkUrl(CONFIG.APK_URL);
  const fallback = safeApk || "https://" + CONFIG.HOSTING_BASE + "/#download";
  const clean = sanitizeMovieQuery(movieTitle || "");
  const queryPart = clean ? "?q=" + encodeURIComponent(clean) : "";
  return (
    "intent://open" +
    queryPart +
    "#Intent;scheme=" +
    CONFIG.APP_SCHEME +
    ";package=" +
    CONFIG.APP_PACKAGE +
    ";S.browser_fallback_url=" +
    encodeURIComponent(fallback) +
    ";end"
  );
}

/* ============================================================================
 * LOCAL BROWSER STORAGE (cl_ prefix, zero logging before consent)
 * ============================================================================ */
const STORAGE_KEYS = {
  consent: "cl_consent",
  favorites: "cl_favorites",
  watchHistory: "cl_watchHistory",
  searches: "cl_searches",
  messages: "cl_messages",
  settings: "cl_settings",
  visitCount: "cl_visitCount",
  rateLimit: "cl_submitTimestamps",
};

const memStore = new Map();

function safeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memStore.get(key) || null;
  }
}

function safeSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch {
    memStore.set(key, val);
  }
}

function safeRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    memStore.delete(key);
  }
}

function safeJson(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function hasFullConsent() {
  return safeGet(STORAGE_KEYS.consent) === "accepted";
}

function getFavorites() {
  return safeJson(safeGet(STORAGE_KEYS.favorites), []);
}

function getWatchHistory() {
  return safeJson(safeGet(STORAGE_KEYS.watchHistory), []);
}

function getSearchHistory() {
  return safeJson(safeGet(STORAGE_KEYS.searches), []);
}

function getSavedMessages() {
  return safeJson(safeGet(STORAGE_KEYS.messages), []);
}

function getSettings() {
  return safeJson(safeGet(STORAGE_KEYS.settings), { reduceAnimations: false });
}

/* ============================================================================
 * PURE VANILLA JS QR CODE SVG GENERATOR (Byte mode, ECC Level L, V1-V5)
 * ============================================================================ */
const QR_VERSIONS = [
  { version: 1, size: 21, dataBytes: 19, ecBytes: 7, align: [] },
  { version: 2, size: 25, dataBytes: 34, ecBytes: 10, align: [6, 18] },
  { version: 3, size: 29, dataBytes: 55, ecBytes: 15, align: [6, 22] },
  { version: 4, size: 33, dataBytes: 80, ecBytes: 20, align: [6, 26] },
  { version: 5, size: 37, dataBytes: 108, ecBytes: 26, align: [6, 30] },
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(function initGf() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(data.length + ecCount);
  res.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

function createQrMatrix(text) {
  const bytes = new TextEncoder().encode(text);
  let spec = QR_VERSIONS.find((v) => bytes.length + 2 <= v.dataBytes);
  if (!spec) spec = QR_VERSIONS[QR_VERSIONS.length - 1];
  const payload = bytes.slice(0, spec.dataBytes - 2);

  // Build bit stream: Byte mode (0100) + length (8 bits) + data + terminator + padding
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(payload.length, 8);
  for (const b of payload) pushBits(b, 8);
  const maxBits = spec.dataBytes * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bits.length < maxBits) {
    pushBits(padBytes[padIdx % 2], 8);
    padIdx++;
  }

  const dataCodewords = new Uint8Array(spec.dataBytes);
  for (let i = 0; i < spec.dataBytes; i++) {
    let val = 0;
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i * 8 + b];
    dataCodewords[i] = val;
  }

  const ecCodewords = rsEncode(dataCodewords, spec.ecBytes);
  const allBits = [];
  for (const b of dataCodewords) for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
  for (const b of ecCodewords) for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);

  const n = spec.size;
  const grid = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
  const reserved = Array.from({ length: n }, () => new Uint8Array(n));

  const setModule = (r, c, dark, isReserved) => {
    if (r < 0 || c < 0 || r >= n || c >= n) return;
    grid[r][c] = dark ? 1 : 0;
    if (isReserved) reserved[r][c] = 1;
  };

  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || c < 0 || r >= n || c >= n) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const isCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setModule(r, c, inOuter && (isBorder || isCenter), true);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setModule(6, i, i % 2 === 0, true);
    setModule(i, 6, i % 2 === 0, true);
  }

  // Alignment patterns
  if (spec.align.length >= 2) {
    for (const r of spec.align) {
      for (const c of spec.align) {
        if (reserved[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setModule(r + dr, c + dc, dark, true);
          }
        }
      }
    }
  }

  // Dark module & reserve format info areas
  setModule(n - 8, 8, true, true);
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) reserved[8][i] = 1;
    if (!reserved[i][8]) reserved[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) {
    if (!reserved[8][n - 1 - i]) reserved[8][n - 1 - i] = 1;
    if (!reserved[n - 1 - i][8]) reserved[n - 1 - i][8] = 1;
  }

  // Place data bits (mask 0: (r + c) % 2 === 0)
  let bitIdx = 0;
  let up = true;
  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < n; step++) {
      const r = up ? n - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (reserved[r][c]) continue;
        const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
        const masked = (r + c) % 2 === 0 ? bit ^ 1 : bit;
        grid[r][c] = masked;
      }
    }
    up = !up;
  }

  // Write format info for ECC L (01) + Mask 0 (000) -> 0x77c4 (15 bits MSB first)
  const fmt = 0x77c4;
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> (14 - i)) & 1;
    if (i < 6) grid[8][i] = bit;
    else if (i < 8) grid[8][i + 1] = bit;
    else grid[8][n - 15 + i] = bit;

    if (i < 8) grid[n - 1 - i][8] = bit;
    else if (i < 9) grid[7][8] = bit;
    else grid[14 - i][8] = bit;
  }

  return grid;
}

function buildQrSvgElement(value, pixelSize) {
  const matrix = createQrMatrix(value);
  const n = matrix.length;
  const quiet = 2;
  const total = n + quiet * 2;
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${total} ${total}`);
  svg.setAttribute("width", String(pixelSize));
  svg.setAttribute("height", String(pixelSize));
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "QR code to open COOKED Lama on Android");

  const bg = document.createElementNS(svgNS, "rect");
  bg.setAttribute("width", String(total));
  bg.setAttribute("height", String(total));
  bg.setAttribute("fill", "#FFFFFF");
  svg.appendChild(bg);

  let d = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c] === 1) {
        d += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "#0B1220");
  svg.appendChild(path);
  return svg;
}

/* ============================================================================
 * BESPOKE SVG POSTER BUILDER (Zero external images, safe DOM construction)
 * ============================================================================ */
function buildPosterElement(movie) {
  const wrap = document.createElement("div");
  wrap.className = "poster-art";
  wrap.style.background = `linear-gradient(145deg, ${movie.poster.bgFrom} 0%, ${movie.poster.bgTo} 100%)`;

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 300 400");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.style.width = "100%";
  svg.style.height = "100%";

  const addCircle = (cx, cy, r, fill, op, stroke) => {
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", cx);
    c.setAttribute("cy", cy);
    c.setAttribute("r", r);
    c.setAttribute("fill", fill);
    if (op) c.setAttribute("fill-opacity", op);
    if (stroke) {
      c.setAttribute("stroke", stroke);
      c.setAttribute("stroke-width", "4");
    }
    svg.appendChild(c);
  };

  const addRect = (x, y, w, h, rx, fill, op) => {
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("y", y);
    rect.setAttribute("width", w);
    rect.setAttribute("height", h);
    rect.setAttribute("rx", rx);
    rect.setAttribute("fill", fill);
    if (op) rect.setAttribute("fill-opacity", op);
    svg.appendChild(rect);
  };

  addCircle("240", "70", "85", movie.poster.accent, "0.18");
  addCircle("55", "310", "95", "#FFFFFF", "0.1");

  const motif = movie.poster.motif;
  if (motif === "neon-city") {
    addRect("35", "190", "42", "160", "6", "#0B1220", "0.45");
    addRect("92", "140", "52", "210", "6", "#0B1220", "0.55");
    addRect("160", "170", "46", "180", "6", "#0B1220", "0.4");
    addRect("218", "120", "48", "230", "6", "#0B1220", "0.5");
    addCircle("150", "95", "36", movie.poster.accent, "1", "#0B1220");
  } else if (motif === "gold-stage") {
    const beam = document.createElementNS(svgNS, "path");
    beam.setAttribute("d", "M150 40L280 340H20L150 40Z");
    beam.setAttribute("fill", movie.poster.accent);
    beam.setAttribute("fill-opacity", "0.22");
    svg.appendChild(beam);
    addCircle("150", "165", "54", movie.poster.accent, "1", "#0B1220");
  } else if (motif === "cyber") {
    const diamond = document.createElementNS(svgNS, "polygon");
    diamond.setAttribute("points", "150,70 230,145 150,220 70,145");
    diamond.setAttribute("fill", movie.poster.accent);
    diamond.setAttribute("fill-opacity", "0.28");
    diamond.setAttribute("stroke", movie.poster.accent);
    diamond.setAttribute("stroke-width", "4");
    svg.appendChild(diamond);
    addCircle("150", "145", "32", "#FFFFFF", "1", "#0B1220");
  } else if (motif === "heart") {
    const heart = document.createElementNS(svgNS, "path");
    heart.setAttribute(
      "d",
      "M150 225C150 225 78 176 78 126C78 99 100 80 124 80C138 80 147 88 150 96C153 88 162 80 176 80C200 80 222 99 222 126C222 176 150 225 150 225Z"
    );
    heart.setAttribute("fill", movie.poster.accent);
    heart.setAttribute("stroke", "#0B1220");
    heart.setAttribute("stroke-width", "4");
    svg.appendChild(heart);
  } else if (motif === "moon") {
    const moon = document.createElementNS(svgNS, "path");
    moon.setAttribute(
      "d",
      "M180 78C142 78 112 108 112 146C112 184 142 214 180 214C194 214 206 210 216 203C184 202 158 176 158 144C158 112 184 86 216 85C206 80 194 78 180 78Z"
    );
    moon.setAttribute("fill", movie.poster.accent);
    moon.setAttribute("stroke", "#0B1220");
    moon.setAttribute("stroke-width", "4");
    svg.appendChild(moon);
  } else {
    addCircle("150", "135", "46", movie.poster.accent, "1", "#0B1220");
    addCircle("150", "135", "18", "#0B1220", "0.25");
  }

  wrap.appendChild(svg);

  const scrim = document.createElement("div");
  scrim.className = "poster-scrim";
  wrap.appendChild(scrim);

  const titleEl = document.createElement("p");
  titleEl.className = "font-display poster-title-overlay";
  titleEl.textContent = movie.title;
  wrap.appendChild(titleEl);

  return wrap;
}

/* ============================================================================
 * APP STATE & TRIGGER LOGIC
 * ============================================================================ */
let selectedGenre = "All";
let searchQuery = "";
let sortBy = "rating";
let favorites = getFavorites();
let watchHistory = getWatchHistory();
let settings = getSettings();
let activeDrawerTab = "favorites";
let confirmClearArmed = false;
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById("toastBanner");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.hidden = true;
  }, 2800);
}

function fireConfetti() {
  if (settings.reduceAnimations) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "150";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const colors = ["#2878F0", "#FFC94A", "#FF7A59", "#3DD9B0", "#7B6CF6"];
  const pieces = Array.from({ length: 26 }, () => ({
    x: window.innerWidth * (0.35 + Math.random() * 0.3),
    y: window.innerHeight * 0.45,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 9 - 3,
    size: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.24,
    life: 1,
  }));

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vRot;
      p.life -= 0.02;
      if (p.life > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    }
    if (alive && frame < 75) window.requestAnimationFrame(tick);
    else canvas.remove();
  }
  window.requestAnimationFrame(tick);
}

function recordWatch(title) {
  if (!hasFullConsent() || !title) return;
  const list = getWatchHistory();
  const existing = list.find((item) => item.title === title);
  const next = existing
    ? [{ title, timestamp: Date.now(), count: existing.count + 1 }, ...list.filter((i) => i.title !== title)]
    : [{ title, timestamp: Date.now(), count: 1 }, ...list];
  watchHistory = next.slice(0, 40);
  safeSet(STORAGE_KEYS.watchHistory, JSON.stringify(watchHistory));
  renderContinueRow();
}

function openAndroidDialog(movieTitle) {
  const dialog = document.getElementById("androidDialog");
  const desc = document.getElementById("androidDialogDesc");
  const mount = document.getElementById("qrCodeMount");
  const linkText = document.getElementById("qrLinkText");
  const apkBtn = document.getElementById("dialogApkBtn");
  const copyBtn = document.getElementById("dialogCopyLinkBtn");
  if (!dialog || !desc || !mount || !linkText || !apkBtn || !copyBtn) return;

  const deepLink = buildMovieLink(movieTitle);
  desc.textContent = movieTitle
    ? `Scan this QR code with your Android phone to open "${movieTitle}" right inside COOKED Lama.`
    : "Scan this QR code on your Android phone or download the verified APK directly.";

  mount.textContent = "";
  mount.appendChild(buildQrSvgElement(deepLink, 164));
  linkText.textContent = deepLink;

  const safeApk = getSafeApkUrl(CONFIG.APK_URL);
  if (safeApk) {
    apkBtn.setAttribute("href", safeApk);
  } else {
    apkBtn.setAttribute("href", "#download");
  }

  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(deepLink);
      showToast("Movie link copied");
    } catch {
      showToast("Copy failed—select the link manually");
    }
  };

  dialog.hidden = false;
}

/**
 * Core App Launcher — called by every movie card, Watch Now button, and Download CTA.
 */
function triggerApp(movieTitle) {
  const cleanTitle = sanitizeMovieQuery(movieTitle || "");
  if (cleanTitle) recordWatch(cleanTitle);
  trackEvent("select_content", {
    content_type: cleanTitle ? "movie" : "app_download",
    item_id: cleanTitle || "apk",
  });
  fireConfetti();
  showToast(cleanTitle ? `Opening "${cleanTitle}" in COOKED Lama…` : "Opening COOKED Lama…");

  if (isAndroidDevice()) {
    window.location.href = buildIntentLink(cleanTitle);
    return;
  }
  openAndroidDialog(cleanTitle);
}

/* ============================================================================
 * UI RENDERERS (Safe DOM creation, zero innerHTML)
 * ============================================================================ */
function toggleFavorite(title) {
  const exists = favorites.includes(title);
  favorites = exists ? favorites.filter((t) => t !== title) : [title, ...favorites];
  if (hasFullConsent()) {
    safeSet(STORAGE_KEYS.favorites, JSON.stringify(favorites.slice(0, 100)));
  }
  trackEvent("favorite_toggle", {
    item_id: title,
    action: exists ? "remove" : "add",
  });
  showToast(exists ? `Removed "${title}" from Favorites` : `Saved "${title}" to Favorites`);
  renderGenreChips();
  renderMoviesGrid();
  if (!document.getElementById("mySpaceDrawer").hidden) renderDrawerContent();
}

function renderHeroPhone() {
  const list = document.getElementById("heroPhoneList");
  if (!list) return;
  list.textContent = "";
  for (const movie of MOVIES.slice(0, 3)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "phone-item";
    btn.addEventListener("click", () => triggerApp(movie.title));

    const left = document.createElement("div");
    left.className = "phone-item-left";

    const thumb = document.createElement("span");
    thumb.className = "phone-thumb";
    thumb.style.background = `linear-gradient(135deg, ${movie.poster.bgFrom}, ${movie.poster.bgTo})`;

    const info = document.createElement("div");
    const t = document.createElement("p");
    t.className = "font-display phone-item-title";
    t.textContent = movie.title;
    const meta = document.createElement("p");
    meta.className = "phone-item-meta";
    meta.textContent = `${movie.genre} · ${movie.rating.toFixed(1)}`;
    info.append(t, meta);
    left.append(thumb, info);

    const play = document.createElement("span");
    play.className = "phone-play-dot";
    play.textContent = "▶";

    btn.append(left, play);
    list.appendChild(btn);
  }
}

function renderExploreGenres() {
  const grid = document.getElementById("exploreGenreGrid");
  if (!grid) return;
  grid.textContent = "";
  const symbols = { Action: "🔥", Comedy: "😂", Romance: "💛", Horror: "👻", Bollywood: "✨", Hollywood: "🎬" };
  for (const card of GENRE_CARDS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "genre-card";
    btn.style.backgroundColor = card.bg;
    btn.style.color = card.darkText ? "#0B1220" : "#FFFFFF";
    btn.addEventListener("click", () => {
      selectedGenre = card.genre;
      renderGenreChips();
      renderMoviesGrid();
      document.getElementById("movies")?.scrollIntoView({ behavior: "smooth" });
    });

    const iconBox = document.createElement("span");
    iconBox.className = "genre-icon-box";
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.textContent = symbols[card.genre] || "★";

    const bottom = document.createElement("div");
    const name = document.createElement("p");
    name.className = "font-display genre-card-name";
    name.textContent = card.genre;
    const tag = document.createElement("p");
    tag.className = "genre-card-tag";
    tag.textContent = card.tagline;
    bottom.append(name, tag);

    btn.append(iconBox, bottom);
    grid.appendChild(btn);
  }
}

function renderContinueRow() {
  const box = document.getElementById("continueBox");
  const chips = document.getElementById("continueChips");
  if (!box || !chips) return;
  if (watchHistory.length === 0) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  chips.textContent = "";
  for (const item of watchHistory.slice(0, 5)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "continue-chip";
    btn.textContent = `▶ ${item.title}`;
    btn.addEventListener("click", () => triggerApp(item.title));
    chips.appendChild(btn);
  }
}

function renderTrendingCarousel() {
  const track = document.getElementById("trendingTrack");
  if (!track) return;
  track.textContent = "";
  for (const movie of MOVIES.filter((m) => m.trending)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "trending-card sticker-card";
    btn.addEventListener("click", () => triggerApp(movie.title));

    const posterWrap = document.createElement("div");
    posterWrap.className = "movie-poster-box";
    posterWrap.appendChild(buildPosterElement(movie));

    const foot = document.createElement("div");
    foot.className = "trending-card-foot";
    const left = document.createElement("span");
    left.textContent = `${movie.genre} · ${movie.year}`;
    const right = document.createElement("span");
    right.className = "text-primary";
    right.textContent = "Open →";
    foot.append(left, right);

    btn.append(posterWrap, foot);
    track.appendChild(btn);
  }
}

function renderGenreChips() {
  const wrap = document.getElementById("genreFilterChips");
  if (!wrap) return;
  wrap.textContent = "";
  const items = ["All", "Action", "Comedy", "Romance", "Horror", "Bollywood", "Hollywood", "Favorites"];
  for (const g of items) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(selectedGenre === g));
    btn.className = "filter-chip" + (selectedGenre === g ? " is-active" : "");
    btn.textContent = g === "Favorites" && favorites.length > 0 ? `Favorites (${favorites.length})` : g;
    btn.addEventListener("click", () => {
      selectedGenre = g;
      renderGenreChips();
      renderMoviesGrid();
    });
    wrap.appendChild(btn);
  }
}

function attachCardTilt(cardEl) {
  cardEl.addEventListener("mousemove", (e) => {
    if (settings.reduceAnimations || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = cardEl.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cardEl.style.transform = `perspective(700px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) translateY(-3px)`;
  });
  cardEl.addEventListener("mouseleave", () => {
    cardEl.style.transform = "";
  });
}

function renderMoviesGrid() {
  const grid = document.getElementById("moviesGrid");
  const emptyBox = document.getElementById("emptyMoviesBox");
  if (!grid || !emptyBox) return;
  grid.textContent = "";

  const q = searchQuery.trim().toLowerCase();
  const filtered = MOVIES.filter((m) => {
    if (selectedGenre === "Favorites" && !favorites.includes(m.title)) return false;
    if (selectedGenre !== "All" && selectedGenre !== "Favorites" && m.genre !== selectedGenre) return false;
    if (q && !m.title.toLowerCase().includes(q) && !m.genre.toLowerCase().includes(q)) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "year") return b.year - a.year;
    return a.title.localeCompare(b.title);
  });

  if (filtered.length === 0) {
    emptyBox.hidden = false;
    return;
  }
  emptyBox.hidden = true;

  for (const movie of filtered) {
    const card = document.createElement("article");
    card.className = "movie-card sticker-card";
    attachCardTilt(card);

    const posterBox = document.createElement("div");
    posterBox.className = "movie-poster-box";

    const posterBtn = document.createElement("button");
    posterBtn.type = "button";
    posterBtn.className = "poster-trigger";
    posterBtn.setAttribute("aria-label", `Open ${movie.title} in COOKED Lama`);
    posterBtn.appendChild(buildPosterElement(movie));
    posterBtn.addEventListener("click", () => triggerApp(movie.title));

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    const isFav = favorites.includes(movie.title);
    favBtn.className = "fav-btn" + (isFav ? " is-fav" : "");
    favBtn.setAttribute("aria-label", isFav ? `Remove ${movie.title} from favorites` : `Save ${movie.title} to favorites`);
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.textContent = isFav ? "♥" : "♡";
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(movie.title);
    });

    posterBox.append(posterBtn, favBtn);

    const body = document.createElement("div");
    body.className = "movie-card-body";

    const topMeta = document.createElement("div");
    const metaLine = document.createElement("div");
    metaLine.className = "movie-meta-line";
    const genreYear = document.createElement("span");
    genreYear.textContent = `${movie.genre} · ${movie.year}`;
    const rating = document.createElement("span");
    rating.className = "movie-rating tabular-nums";
    rating.textContent = `★ ${movie.rating.toFixed(1)}`;
    metaLine.append(genreYear, rating);

    const h3 = document.createElement("h3");
    h3.className = "font-display movie-card-title";
    h3.textContent = movie.title;
    topMeta.append(metaLine, h3);

    const watchBtn = document.createElement("button");
    watchBtn.type = "button";
    watchBtn.className = "sticker-btn btn-primary btn-sm w-full";
    watchBtn.textContent = "▶ Watch Now";
    watchBtn.addEventListener("click", () => triggerApp(movie.title));

    body.append(topMeta, watchBtn);
    card.append(posterBox, body);
    grid.appendChild(card);
  }
}

function renderFeaturedBanner() {
  const banner = document.getElementById("featuredBanner");
  if (!banner) return;
  const movie = MOVIES[0];
  banner.textContent = "";

  const leftBtn = document.createElement("button");
  leftBtn.type = "button";
  leftBtn.className = "featured-poster-btn";
  leftBtn.setAttribute("aria-label", `Open Featured Movie ${movie.title}`);
  leftBtn.appendChild(buildPosterElement(movie));
  leftBtn.addEventListener("click", () => triggerApp(movie.title));

  const body = document.createElement("div");
  body.className = "featured-body";

  const copy = document.createElement("div");
  const kicker = document.createElement("p");
  kicker.className = "font-label section-kicker";
  kicker.textContent = "Featured Movie of the Day";
  const h2 = document.createElement("h2");
  h2.className = "font-display featured-title";
  h2.textContent = movie.title;
  const meta = document.createElement("p");
  meta.className = "featured-meta tabular-nums";
  meta.textContent = `${movie.genre} · ${movie.year} · ${movie.duration} · ★ ${movie.rating.toFixed(1)}`;
  const blurb = document.createElement("p");
  blurb.className = "featured-blurb";
  blurb.textContent = `${movie.blurb} Tap below to open ${movie.title} directly in the COOKED Lama Android app and earn rewards while you watch.`;
  copy.append(kicker, h2, meta, blurb);

  const btnWrap = document.createElement("div");
  const watchBtn = document.createElement("button");
  watchBtn.type = "button";
  watchBtn.className = "sticker-btn btn-primary btn-lg magnetic-btn";
  watchBtn.textContent = "▶ Watch Now";
  watchBtn.addEventListener("click", () => triggerApp(movie.title));
  btnWrap.appendChild(watchBtn);

  body.append(copy, btnWrap);
  banner.append(leftBtn, body);
}

function renderWeeklyDrops() {
  const grid = document.getElementById("weeklyDropsGrid");
  if (!grid) return;
  grid.textContent = "";

  for (const drop of WEEKLY_DROPS) {
    const card = document.createElement("div");
    card.className = "drop-card sticker-card reveal";
    card.style.backgroundColor = drop.bg;
    card.style.color = drop.textColor;

    const svgNS = "http://www.w3.org/2000/svg";
    const wave = document.createElementNS(svgNS, "svg");
    wave.setAttribute("viewBox", "0 0 320 90");
    wave.setAttribute("preserveAspectRatio", "none");
    wave.setAttribute("class", "drop-wave");
    wave.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M0,45 C80,90 220,0 320,45 L320,90 L0,90 Z");
    path.setAttribute("fill", "#0B1220");
    wave.appendChild(path);
    card.appendChild(wave);

    const head = document.createElement("div");
    head.className = "drop-head";
    const left = document.createElement("div");
    const kicker = document.createElement("p");
    kicker.className = "font-label";
    kicker.style.margin = "0";
    kicker.style.fontSize = "11px";
    kicker.textContent = "Weekly Drop";
    const h3 = document.createElement("h3");
    h3.className = "font-display drop-title";
    h3.textContent = drop.dayName;
    left.append(kicker, h3);

    const num = document.createElement("span");
    num.className = "font-display outlined-day-num tabular-nums";
    num.setAttribute("aria-hidden", "true");
    num.textContent = drop.dayNum;
    head.append(left, num);

    const ul = document.createElement("ul");
    ul.className = "drop-list";
    for (const title of drop.movies) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drop-movie-btn";
      const label = document.createElement("span");
      label.textContent = title;
      const play = document.createElement("span");
      play.className = "text-primary";
      play.textContent = "▶";
      btn.append(label, play);
      btn.addEventListener("click", () => triggerApp(title));
      li.appendChild(btn);
      ul.appendChild(li);
    }

    card.append(head, ul);
    grid.appendChild(card);
  }
}

function renderFeaturesAndSecurity() {
  const bento = document.getElementById("featuresBentoGrid");
  if (bento) {
    bento.textContent = "";
    for (const feat of FEATURES) {
      const card = document.createElement("div");
      card.className = "bento-card sticker-card reveal" + (feat.wide ? " is-wide" : "");

      const top = document.createElement("div");
      top.className = "bento-top";
      const icon = document.createElement("span");
      icon.className = "bento-icon";
      icon.style.backgroundColor = feat.accent;
      icon.style.color = feat.darkIcon ? "#0B1220" : "#FFFFFF";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = feat.symbol;
      const metric = document.createElement("span");
      metric.className = "font-label bento-metric";
      metric.textContent = feat.metric;
      top.append(icon, metric);

      const copy = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.className = "font-display bento-title";
      h3.textContent = feat.title;
      const desc = document.createElement("p");
      desc.className = "bento-desc";
      desc.textContent = feat.description;
      copy.append(h3, desc);

      card.append(top, copy);
      bento.appendChild(card);
    }
  }

  const secGrid = document.getElementById("securityPointsGrid");
  if (secGrid) {
    secGrid.textContent = "";
    for (const pt of SECURITY_POINTS) {
      const card = document.createElement("div");
      card.className = "security-point-card reveal";
      const h3 = document.createElement("h3");
      h3.className = "font-display security-point-title";
      h3.textContent = `✓ ${pt.title}`;
      const p = document.createElement("p");
      p.className = "security-point-detail";
      p.textContent = pt.detail;
      card.append(h3, p);
      secGrid.appendChild(card);
    }
  }

  const statsGrid = document.getElementById("statsGrid");
  if (statsGrid) {
    statsGrid.textContent = "";
    for (const st of STATS) {
      const card = document.createElement("div");
      card.className = "stat-card sticker-card";
      const val = document.createElement("p");
      val.className = "font-display stat-value tabular-nums count-up";
      val.dataset.target = String(st.value);
      val.dataset.suffix = st.suffix;
      val.dataset.decimals = String(st.decimals);
      val.textContent = "0" + st.suffix;
      const lbl = document.createElement("p");
      lbl.className = "stat-label";
      lbl.textContent = st.label;
      card.append(val, lbl);
      statsGrid.appendChild(card);
    }
  }

  const testGrid = document.getElementById("testimonialsGrid");
  if (testGrid) {
    testGrid.textContent = "";
    for (const t of TESTIMONIALS) {
      const art = document.createElement("article");
      art.className = "testimonial-card sticker-card reveal";
      const top = document.createElement("div");
      const stars = document.createElement("div");
      stars.className = "testimonial-stars";
      stars.setAttribute("aria-label", "5 out of 5 stars");
      stars.textContent = "★★★★★";
      const quote = document.createElement("p");
      quote.className = "testimonial-quote";
      quote.textContent = `“${t.quote}”`;
      top.append(stars, quote);

      const author = document.createElement("div");
      author.className = "testimonial-author";
      const av = document.createElement("span");
      av.className = "avatar-circle font-display";
      av.style.backgroundColor = t.avatarBg;
      av.setAttribute("aria-hidden", "true");
      av.textContent = t.initials;
      const meta = document.createElement("div");
      const name = document.createElement("p");
      name.className = "font-display author-name";
      name.textContent = t.name;
      const role = document.createElement("p");
      role.className = "author-role";
      role.textContent = t.role;
      meta.append(name, role);
      author.append(av, meta);

      art.append(top, author);
      testGrid.appendChild(art);
    }
  }
}

function renderDownloadAndFaq() {
  const meta = document.getElementById("downloadApkMeta");
  if (meta) meta.textContent = `${CONFIG.APK_VERSION} · ${CONFIG.APK_SIZE} · ${CONFIG.MIN_ANDROID}`;

  const shaEl = document.getElementById("apkShaCode");
  if (shaEl) shaEl.textContent = CONFIG.APK_SHA256;

  const stepsList = document.getElementById("installStepsList");
  if (stepsList) {
    stepsList.textContent = "";
    for (const s of INSTALL_STEPS) {
      const card = document.createElement("div");
      card.className = "install-step-card";
      const num = document.createElement("span");
      num.className = "font-display install-step-num tabular-nums";
      num.textContent = s.step;
      const body = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.className = "font-display install-step-title";
      h3.textContent = s.title;
      const p = document.createElement("p");
      p.className = "install-step-detail";
      p.textContent = s.detail;
      body.append(h3, p);
      card.append(num, body);
      stepsList.appendChild(card);
    }
  }

  const faqList = document.getElementById("faqAccordion");
  if (faqList) {
    faqList.textContent = "";
    FAQS.forEach((item, idx) => {
      const box = document.createElement("div");
      box.className = "faq-item";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-trigger";
      btn.setAttribute("aria-expanded", String(idx === 0));
      const qSpan = document.createElement("span");
      qSpan.textContent = item.question;
      const chev = document.createElement("span");
      chev.className = "faq-chevron";
      chev.setAttribute("aria-hidden", "true");
      chev.textContent = "⌄";
      btn.append(qSpan, chev);

      const ans = document.createElement("div");
      ans.className = "faq-answer";
      ans.hidden = idx !== 0;
      ans.textContent = item.answer;

      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        faqList.querySelectorAll(".faq-trigger").forEach((b) => b.setAttribute("aria-expanded", "false"));
        faqList.querySelectorAll(".faq-answer").forEach((a) => {
          a.hidden = true;
        });
        if (!isOpen) {
          btn.setAttribute("aria-expanded", "true");
          ans.hidden = false;
        }
      });

      box.append(btn, ans);
      faqList.appendChild(box);
    });
  }

  const emailLink = document.getElementById("supportEmailLink");
  if (emailLink) {
    emailLink.textContent = CONFIG.EMAIL;
    emailLink.setAttribute("href", "mailto:" + CONFIG.EMAIL);
  }

  const socialsWrap = document.getElementById("footerSocials");
  if (socialsWrap) {
    socialsWrap.textContent = "";
    for (const [label, href] of Object.entries(CONFIG.SOCIALS)) {
      const a = document.createElement("a");
      a.className = "social-pill";
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = label;
      socialsWrap.appendChild(a);
    }
    const mail = document.createElement("a");
    mail.className = "social-pill";
    mail.href = "mailto:" + CONFIG.EMAIL;
    mail.textContent = "Email";
    socialsWrap.appendChild(mail);
  }

  const pkgLabel = document.getElementById("footerPackageLabel");
  if (pkgLabel) pkgLabel.textContent = `Pure HTML/CSS/JS · Built for Android (${CONFIG.APP_PACKAGE})`;
}

/* ============================================================================
 * MY SPACE DRAWER
 * ============================================================================ */
function renderDrawerContent() {
  const container = document.getElementById("drawerContent");
  if (!container) return;
  container.textContent = "";

  if (activeDrawerTab === "favorites") {
    if (favorites.length === 0) {
      const p = document.createElement("p");
      p.className = "drawer-empty";
      p.textContent = "Tap the heart on any movie card to keep favorites here on your device.";
      container.appendChild(p);
      return;
    }
    for (const title of favorites) {
      const row = document.createElement("div");
      row.className = "drawer-row";
      const lbl = document.createElement("strong");
      lbl.textContent = title;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-btn btn-primary btn-sm";
      btn.textContent = "Open";
      btn.addEventListener("click", () => {
        document.getElementById("mySpaceDrawer").hidden = true;
        triggerApp(title);
      });
      row.append(lbl, btn);
      container.appendChild(row);
    }
  } else if (activeDrawerTab === "history") {
    if (watchHistory.length === 0) {
      const p = document.createElement("p");
      p.className = "drawer-empty";
      p.textContent = "Movies you tap will appear here once device storage is accepted.";
      container.appendChild(p);
      return;
    }
    for (const item of watchHistory) {
      const row = document.createElement("div");
      row.className = "drawer-row";
      const left = document.createElement("div");
      const title = document.createElement("p");
      title.style.margin = "0";
      title.style.fontWeight = "700";
      title.textContent = item.title;
      const count = document.createElement("p");
      count.className = "muted-xs tabular-nums";
      count.style.margin = "0";
      count.textContent = `Tapped ${item.count} ${item.count === 1 ? "time" : "times"}`;
      left.append(title, count);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-btn btn-primary btn-sm";
      btn.textContent = "Watch";
      btn.addEventListener("click", () => {
        document.getElementById("mySpaceDrawer").hidden = true;
        triggerApp(item.title);
      });
      row.append(left, btn);
      container.appendChild(row);
    }
  } else if (activeDrawerTab === "searches") {
    const searches = getSearchHistory();
    if (searches.length === 0) {
      const p = document.createElement("p");
      p.className = "drawer-empty";
      p.textContent = "No saved searches yet.";
      container.appendChild(p);
      return;
    }
    for (const s of searches) {
      const row = document.createElement("div");
      row.className = "drawer-row";
      const q = document.createElement("strong");
      q.textContent = s.query;
      const d = document.createElement("span");
      d.className = "muted-xs tabular-nums";
      d.textContent = new Date(s.timestamp).toLocaleDateString();
      row.append(q, d);
      container.appendChild(row);
    }
  } else if (activeDrawerTab === "messages") {
    const msgs = getSavedMessages();
    if (msgs.length === 0) {
      const p = document.createElement("p");
      p.className = "drawer-empty";
      p.textContent = "Messages submitted via Contact are saved locally here.";
      container.appendChild(p);
      return;
    }
    for (const m of msgs) {
      const card = document.createElement("div");
      card.className = "drawer-row";
      card.style.flexDirection = "column";
      card.style.alignItems = "flex-start";
      const who = document.createElement("strong");
      who.textContent = `${m.name} (${m.email})`;
      const text = document.createElement("p");
      text.style.margin = "4px 0 0";
      text.style.fontSize = "13px";
      text.textContent = m.message;
      card.append(who, text);
      container.appendChild(card);
    }
  } else {
    // Settings & Data Controls
    const motionRow = document.createElement("div");
    motionRow.className = "drawer-row";
    const mCopy = document.createElement("div");
    const mTitle = document.createElement("p");
    mTitle.style.margin = "0";
    mTitle.style.fontWeight = "700";
    mTitle.textContent = "Reduce Animations";
    const mSub = document.createElement("p");
    mSub.className = "muted-xs";
    mSub.style.margin = "0";
    mSub.textContent = "Minimizes motion for battery or comfort";
    mCopy.append(mTitle, mSub);

    const sw = document.createElement("button");
    sw.type = "button";
    sw.setAttribute("role", "switch");
    sw.setAttribute("aria-checked", String(settings.reduceAnimations));
    sw.className = "switch-btn" + (settings.reduceAnimations ? " is-on" : "");
    const knob = document.createElement("span");
    knob.className = "switch-knob";
    sw.appendChild(knob);
    sw.addEventListener("click", () => {
      toggleReduceMotion(!settings.reduceAnimations);
      renderDrawerContent();
    });
    motionRow.append(mCopy, sw);

    const dataCard = document.createElement("div");
    dataCard.className = "drawer-row";
    dataCard.style.flexDirection = "column";
    dataCard.style.alignItems = "flex-start";
    const dTitle = document.createElement("strong");
    dTitle.textContent = "Your Local Data Controls";
    const dSub = document.createElement("p");
    dSub.className = "muted-xs";
    dSub.style.margin = "0 0 8px";
    dSub.textContent = "Nothing leaves your browser. Export a backup or erase everything anytime.";
    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.flexWrap = "wrap";
    actions.style.gap = "8px";

    const exportBtn = document.createElement("button");
    exportBtn.type = "button";
    exportBtn.className = "sticker-btn btn-white btn-sm";
    exportBtn.textContent = "Export JSON";
    exportBtn.addEventListener("click", () => {
      const json = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          favorites,
          watchHistory,
          searches: getSearchHistory(),
          messages: getSavedMessages(),
          settings,
        },
        null,
        2
      );
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cooked-lama-local-data.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Exported local browser data as JSON");
    });

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = confirmClearArmed
      ? "sticker-btn btn-primary btn-sm"
      : "sticker-btn btn-yellow btn-sm";
    clearBtn.textContent = confirmClearArmed ? "Confirm Erase" : "Delete All Data";
    clearBtn.addEventListener("click", () => {
      if (!confirmClearArmed) {
        confirmClearArmed = true;
        renderDrawerContent();
        return;
      }
      Object.values(STORAGE_KEYS).forEach((k) => safeRemove(k));
      memStore.clear();
      favorites = [];
      watchHistory = [];
      confirmClearArmed = false;
      renderContinueRow();
      renderGenreChips();
      renderMoviesGrid();
      renderDrawerContent();
      showToast("All local browser data deleted");
    });

    actions.append(exportBtn, clearBtn);
    dataCard.append(dTitle, dSub, actions);
    container.append(motionRow, dataCard);
  }
}

function toggleReduceMotion(val) {
  settings.reduceAnimations = val;
  safeSet(STORAGE_KEYS.settings, JSON.stringify(settings));
  document.documentElement.setAttribute("data-reduce-motion", val ? "true" : "false");
  const footerBtn = document.getElementById("footerReduceMotionBtn");
  if (footerBtn) footerBtn.textContent = val ? "Animations: Reduced" : "Reduce Animations";
  showToast(val ? "Animations reduced" : "Full animations enabled");
}

/* ============================================================================
 * MOTION, PARALLAX, SCROLL REVEAL & INTERACTIONS
 * ============================================================================ */
function initMotionAndEvents() {
  // Splash loader
  const loader = document.getElementById("pageLoader");
  const fill = document.getElementById("loaderBarFill");
  if (loader && fill) {
    const fast = settings.reduceAnimations || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      fill.style.width = "100%";
    }, fast ? 40 : 180);
    window.setTimeout(() => {
      loader.classList.add("is-done");
    }, fast ? 180 : 780);
    window.setTimeout(() => {
      loader.style.display = "none";
    }, fast ? 380 : 1050);
  }

  // Hero word-swap
  const words = ["Get Cooked.", "Earn Rewards.", "Stream Smart."];
  let wordIdx = 0;
  const swapEl = document.getElementById("heroSwapWord");
  if (swapEl) {
    window.setInterval(() => {
      if (settings.reduceAnimations) return;
      wordIdx = (wordIdx + 1) % words.length;
      swapEl.textContent = words[wordIdx];
    }, 2600);
  }

  // Visit counter kicker
  if (hasFullConsent()) {
    const prev = Number(safeGet(STORAGE_KEYS.visitCount) || "0");
    const next = Number.isFinite(prev) ? prev + 1 : 1;
    safeSet(STORAGE_KEYS.visitCount, String(next));
    const kicker = document.getElementById("heroVisitKicker");
    if (kicker && next > 1) {
      kicker.textContent = `Welcome back (Visit #${next}) · Android Movie Companion`;
    }
  }

  // Consent Banner
  const consentBanner = document.getElementById("consentBanner");
  if (consentBanner && !safeGet(STORAGE_KEYS.consent)) {
    consentBanner.hidden = false;
  }
  document.getElementById("acceptConsentBtn")?.addEventListener("click", () => {
    safeSet(STORAGE_KEYS.consent, "accepted");
    if (consentBanner) consentBanner.hidden = true;
    showToast("Local browser storage enabled");
  });
  document.getElementById("essentialConsentBtn")?.addEventListener("click", () => {
    safeSet(STORAGE_KEYS.consent, "essential");
    if (consentBanner) consentBanner.hidden = true;
    showToast("Browsing without saving history");
  });

  // Scroll Progress, Active Nav & Parallax
  const progressBar = document.getElementById("scrollProgress");
  const navPill = document.getElementById("navPill");
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (progressBar && max > 0) {
          progressBar.style.transform = `scaleX(${Math.min(1, y / max)})`;
        }
        if (navPill) navPill.classList.toggle("is-scrolled", y > 24);

        let bestId = "home";
        let bestDist = Infinity;
        for (const link of navLinks) {
          const id = link.getAttribute("data-nav");
          const sec = id ? document.getElementById(id) : null;
          if (!sec) continue;
          const dist = Math.abs(sec.getBoundingClientRect().top - 120);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = id;
          }
        }
        for (const link of navLinks) {
          link.classList.toggle("is-active", link.getAttribute("data-nav") === bestId);
        }

        if (!settings.reduceAnimations) {
          for (const el of parallaxEls) {
            const speed = Number(el.getAttribute("data-parallax") || "0");
            el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
          }
        }
        scrollTicking = false;
      });
    },
    { passive: true }
  );

  // Reveal Observer + Count-Up Observer
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revObs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revObs.observe(el));

    const statObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          statObs.unobserve(el);
          const target = Number(el.dataset.target || "0");
          const suffix = el.dataset.suffix || "";
          const decimals = Number(el.dataset.decimals || "0");
          if (settings.reduceAnimations) {
            el.textContent = (decimals > 0 ? target.toFixed(decimals) : target.toLocaleString()) + suffix;
            continue;
          }
          const start = performance.now();
          const step = (now) => {
            const p = Math.min(1, (now - start) / 900);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.textContent =
              (decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString()) + suffix;
            if (p < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.35 }
    );
    document.querySelectorAll(".count-up").forEach((el) => statObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  // Desktop Cursor Follower
  const follower = document.getElementById("cursorFollower");
  if (follower && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "mousemove",
      (e) => {
        if (settings.reduceAnimations) return;
        follower.style.opacity = "1";
        follower.style.transform = `translate3d(${e.clientX - 14}px, ${e.clientY - 14}px, 0)`;
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => {
      follower.style.opacity = "0";
    });
  }

  // Magnetic hover on primary CTAs
  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      if (settings.reduceAnimations || !window.matchMedia("(pointer: fine)").matches) return;
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  // Mobile menu drawer
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!open));
      mobileDrawer.hidden = open;
    });
    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // Global Download APK buttons
  document.querySelectorAll("[data-download-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      trackEvent("apk_download_click", {
        source: btn.getAttribute("data-download-trigger") || "unknown",
      });
      triggerApp("");
    });
  });

  // Trending carousel arrows
  const trendTrack = document.getElementById("trendingTrack");
  document.getElementById("trendPrevBtn")?.addEventListener("click", () => {
    trendTrack?.scrollBy({ left: -260, behavior: settings.reduceAnimations ? "auto" : "smooth" });
  });
  document.getElementById("trendNextBtn")?.addEventListener("click", () => {
    trendTrack?.scrollBy({ left: 260, behavior: settings.reduceAnimations ? "auto" : "smooth" });
  });

  // Search input (debounced + local history + '/' shortcut)
  const searchInput = document.getElementById("movieSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const sugBox = document.getElementById("searchSuggestions");
  let searchTimer = null;

  function renderSuggestions() {
    if (!sugBox) return;
    const recent = getSearchHistory();
    if (recent.length === 0 || (searchInput && searchInput.value.trim())) {
      sugBox.hidden = true;
      return;
    }
    sugBox.textContent = "";
    for (const s of recent.slice(0, 5)) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "suggestion-item";
      b.textContent = s.query;
      b.addEventListener("mousedown", () => {
        if (searchInput) searchInput.value = s.query;
        searchQuery = s.query;
        if (clearBtn) clearBtn.hidden = false;
        sugBox.hidden = true;
        renderMoviesGrid();
      });
      sugBox.appendChild(b);
    }
    sugBox.hidden = false;
  }

  searchInput?.addEventListener("focus", renderSuggestions);
  searchInput?.addEventListener("blur", () => {
    window.setTimeout(() => {
      if (sugBox) sugBox.hidden = true;
    }, 160);
  });
  searchInput?.addEventListener("input", () => {
    const val = searchInput.value.slice(0, 60);
    if (clearBtn) clearBtn.hidden = !val;
    if (sugBox) sugBox.hidden = true;
    if (searchTimer) window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      searchQuery = val;
      if (val.trim().length >= 2) {
        trackEvent("search", { search_term: val.trim() });
      }
      if (hasFullConsent() && val.trim().length >= 2) {
        const next = [
          { query: val.trim(), timestamp: Date.now() },
          ...getSearchHistory().filter((s) => s.query.toLowerCase() !== val.trim().toLowerCase()),
        ].slice(0, 15);
        safeSet(STORAGE_KEYS.searches, JSON.stringify(next));
      }
      renderMoviesGrid();
    }, 240);
  });

  clearBtn?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    searchQuery = "";
    clearBtn.hidden = true;
    renderMoviesGrid();
  });

  document.getElementById("movieSortSelect")?.addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderMoviesGrid();
  });

  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.hidden = true;
    searchQuery = "";
    selectedGenre = "All";
    renderGenreChips();
    renderMoviesGrid();
  });

  // Copy SHA-256 checksum
  document.getElementById("copyShaBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.APK_SHA256);
      showToast("SHA-256 checksum copied");
    } catch {
      showToast("Copy failed—select checksum manually");
    }
  });

  // Validated Contact Form (honeypot + length checks + 3/min rate limit)
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = document.getElementById("contactError");
    const okEl = document.getElementById("contactSuccess");
    if (errEl) errEl.hidden = true;
    if (okEl) okEl.hidden = true;

    const trap = (document.getElementById("contactWebsite")?.value || "").trim();
    if (trap.length > 0) {
      if (okEl) {
        okEl.textContent = "Message received.";
        okEl.hidden = false;
      }
      return;
    }

    const name = (document.getElementById("contactName")?.value || "").trim();
    const email = (document.getElementById("contactEmail")?.value || "").trim();
    const msg = (document.getElementById("contactMessage")?.value || "").trim();

    if (name.length < 2 || name.length > 80) {
      if (errEl) {
        errEl.textContent = "Please enter your name (2–80 characters).";
        errEl.hidden = false;
      }
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
      if (errEl) {
        errEl.textContent = "Please enter a valid email address.";
        errEl.hidden = false;
      }
      return;
    }
    if (msg.length < 8 || msg.length > 600) {
      if (errEl) {
        errEl.textContent = "Message must be between 8 and 600 characters.";
        errEl.hidden = false;
      }
      return;
    }

    const now = Date.now();
    const stamps = safeJson(safeGet(STORAGE_KEYS.rateLimit), []).filter((t) => now - t < 60000);
    if (stamps.length >= 3) {
      const wait = Math.max(1, Math.ceil((60000 - (now - Math.min(...stamps))) / 1000));
      if (errEl) {
        errEl.textContent = `Rate limit reached. Please wait ${wait}s before sending again.`;
        errEl.hidden = false;
      }
      return;
    }
    safeSet(STORAGE_KEYS.rateLimit, JSON.stringify([...stamps, now]));

    if (hasFullConsent()) {
      const saved = [
        { id: "msg-" + now, name, email, message: msg, timestamp: now },
        ...getSavedMessages(),
      ].slice(0, 20);
      safeSet(STORAGE_KEYS.messages, JSON.stringify(saved));
    }

    trackEvent("support_message_saved");
    form.reset();
    if (okEl) {
      okEl.textContent = `Saved locally! View messages inside My Space or email ${CONFIG.EMAIL}.`;
      okEl.hidden = false;
    }
    showToast("Message saved locally in My Space");
  });

  // Modals & My Space Drawer
  const androidDialog = document.getElementById("androidDialog");
  document.getElementById("closeAndroidDialog")?.addEventListener("click", () => {
    if (androidDialog) androidDialog.hidden = true;
  });
  androidDialog?.addEventListener("click", (e) => {
    if (e.target === androidDialog) androidDialog.hidden = true;
  });

  const legalDialog = document.getElementById("legalDialog");
  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-legal");
      const doc = key && LEGAL_DOCS[key];
      if (!doc || !legalDialog) return;
      document.getElementById("legalDialogTitle").textContent = doc.title;
      const body = document.getElementById("legalDialogBody");
      body.textContent = "";
      for (const pText of doc.paragraphs) {
        const p = document.createElement("p");
        p.textContent = pText;
        body.appendChild(p);
      }
      legalDialog.hidden = false;
    });
  });
  const closeLegal = () => {
    if (legalDialog) legalDialog.hidden = true;
  };
  document.getElementById("closeLegalDialog")?.addEventListener("click", closeLegal);
  document.getElementById("confirmLegalDialog")?.addEventListener("click", closeLegal);
  legalDialog?.addEventListener("click", (e) => {
    if (e.target === legalDialog) closeLegal();
  });

  const mySpaceDrawer = document.getElementById("mySpaceDrawer");
  const openDrawer = () => {
    if (!mySpaceDrawer) return;
    confirmClearArmed = false;
    renderDrawerContent();
    mySpaceDrawer.hidden = false;
  };
  document.getElementById("navMySpaceBtn")?.addEventListener("click", openDrawer);
  document.getElementById("mobileMySpaceBtn")?.addEventListener("click", openDrawer);
  document.getElementById("footerMySpaceBtn")?.addEventListener("click", openDrawer);
  document.getElementById("closeMySpaceBtn")?.addEventListener("click", () => {
    if (mySpaceDrawer) mySpaceDrawer.hidden = true;
  });
  mySpaceDrawer?.addEventListener("click", (e) => {
    if (e.target === mySpaceDrawer) mySpaceDrawer.hidden = true;
  });

  document.querySelectorAll("#drawerTabs .drawer-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      activeDrawerTab = tabBtn.getAttribute("data-tab") || "favorites";
      document.querySelectorAll("#drawerTabs .drawer-tab").forEach((b) => {
        b.classList.toggle("is-active", b === tabBtn);
      });
      renderDrawerContent();
    });
  });

  document.getElementById("footerReduceMotionBtn")?.addEventListener("click", () => {
    toggleReduceMotion(!settings.reduceAnimations);
  });

  // Keyboard shortcuts: '/' focuses search, 'Escape' closes modals/drawers
  window.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      document.activeElement?.tagName !== "INPUT" &&
      document.activeElement?.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === "Escape") {
      if (androidDialog) androidDialog.hidden = true;
      if (legalDialog) legalDialog.hidden = true;
      if (mySpaceDrawer) mySpaceDrawer.hidden = true;
    }
  });
}

/* ============================================================================
 * BOOTSTRAP
 * ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  if (settings.reduceAnimations) {
    document.documentElement.setAttribute("data-reduce-motion", "true");
    const footerBtn = document.getElementById("footerReduceMotionBtn");
    if (footerBtn) footerBtn.textContent = "Animations: Reduced";
  }

  renderHeroPhone();
  renderExploreGenres();
  renderContinueRow();
  renderTrendingCarousel();
  renderGenreChips();
  renderMoviesGrid();
  renderFeaturedBanner();
  renderWeeklyDrops();
  renderFeaturesAndSecurity();
  renderDownloadAndFaq();
  initMotionAndEvents();
});
