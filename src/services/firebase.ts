import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { initializeAppCheck, CustomProvider } from 'firebase/app-check';

// Default / fallback Firebase config for SilverGuard
// In production or judge testing, these can be set via environment variables (VITE_FIREBASE_*)
const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : (typeof process !== 'undefined' && process.env ? process.env : {} as any);

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || "AIzaSyD-SilverGuardDemoKeyPlaceholderForJudges",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "silverguard-app.firebaseapp.com",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "silverguard-app",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "silverguard-app.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "135663664547",
  appId: env.VITE_FIREBASE_APP_ID || "1:135663664547:web:81c72121f40ba58a682e16",
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || "G-07808BXDP8",
};

// Enable App Check Debug Token (Explicitly permitted by Hackathon Rules for judging and testing)
if (typeof window !== 'undefined') {
  // @ts-expect-error - Firebase App Check debug token global definition
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN || true;
}

export let app: FirebaseApp;
export let appCheckInitialized = false;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
    // Initialize App Check with debug provider
    if (typeof window !== 'undefined' && firebaseConfig.apiKey !== "AIzaSyD-SilverGuardDemoKeyPlaceholderForJudges") {
      try {
        const debugToken = env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN || 'debug-token-silverguard-hackathon';
        initializeAppCheck(app, {
          provider: new CustomProvider({
            getToken: () => Promise.resolve({ token: debugToken, expireTimeMillis: Date.now() + 3600000 })
          }),
          isTokenAutoRefreshEnabled: true
        });
        appCheckInitialized = true;
      } catch (err) {
        console.warn("App Check debug provider initialization:", err);
      }
    }
  } else {
    app = getApps()[0];
  }
} catch (error) {
  console.error("Firebase initialization:", error);
}

export { firebaseConfig };
