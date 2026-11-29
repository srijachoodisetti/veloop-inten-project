import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCE8A9HRaDRMsNTtpBkTB5Tn8PUljdqKCM',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'fir-81dff.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'fir-81dff',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'fir-81dff.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '547714059652',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:547714059652:web:b8cb4352afbec79ccba1d1',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-RHDSBTQEED',
};

// Initialize Firebase only once
export const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize analytics if supported in current environment
export let analytics: Analytics | null = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      // Gracefully continue without analytics
    });
}

export default app;
