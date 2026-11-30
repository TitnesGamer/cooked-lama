import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported, logEvent } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAPGPsn_s0lOKqtXxfegEJ0PLfpdGC6_Do",
  authDomain: "cooked-lama.firebaseapp.com",
  databaseURL: "https://cooked-lama-default-rtdb.firebaseio.com",
  projectId: "cooked-lama",
  storageBucket: "cooked-lama.firebasestorage.app",
  messagingSenderId: "447660155645",
  appId: "1:447660155645:web:c71cdcdcd2c9eb90ff5494",
  measurementId: "G-WFKF63SSQY",
};

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

let analyticsInstance = null;

export const analyticsReady =
  typeof window !== "undefined"
    ? isSupported()
        .then((supported) => {
          if (supported && !analyticsInstance) {
            analyticsInstance = getAnalytics(app);
          }
          return analyticsInstance;
        })
        .catch(() => null)
    : Promise.resolve(null);

export function getAnalyticsInstance() {
  return analyticsInstance;
}

export function trackEvent(eventName, params = {}) {
  try {
    if (analyticsInstance) {
      logEvent(analyticsInstance, eventName, params);
      return;
    }
    analyticsReady.then((instance) => {
      if (instance) {
        try {
          logEvent(instance, eventName, params);
        } catch {
          // Ignore analytics errors if blocked by browser privacy tools
        }
      }
    });
  } catch {
    // Ignore analytics errors if blocked by browser privacy tools
  }
}
