import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

// Environment Variables are accessed globally in the Canvas runtime
const appId = typeof __app_id !== "undefined" ? __app_id : "default-app-id";
const firebaseConfig =
  typeof __firebase_config !== "undefined"
    ? JSON.parse(__firebase_config)
    : null;
const initialAuthToken =
  typeof __initial_auth_token !== "undefined" ? __initial_auth_token : null;

let app;
let db;
let auth;

/**
 * Initializes Firebase using secure environment configuration and signs in the user.
 */
const setupFirebase = async () => {
  if (!firebaseConfig) {
    console.error("Firebase config is missing. Cannot initialize Firebase.");
    return;
  }

  try {
    if (!app) {
      app = initializeApp(firebaseConfig);
      db = getFirestore(app);
      auth = getAuth(app);
      // Optional: setLogLevel('debug') for detailed console logging
    }

    // Authentication Logic: Prioritize custom token, fallback to anonymous
    await new Promise((resolve) => {
      const handleAuth = (userCredential) => {
        console.log("Auth success. UID:", userCredential.user.uid);
        resolve();
      };

      const handleAuthError = (error, isTokenAttempt) => {
        const type = isTokenAttempt ? "Custom token" : "Anonymous";
        console.error(`${type} sign-in failed:`, error.message);
        if (isTokenAttempt) {
          // If custom token fails, try anonymous sign-in
          signInAnonymously(auth)
            .then(handleAuth)
            .catch((err) => {
              console.error("Anonymous sign-in also failed:", err.message);
              resolve();
            });
        } else {
          resolve();
        }
      };

      if (initialAuthToken) {
        signInWithCustomToken(auth, initialAuthToken)
          .then(handleAuth)
          .catch((error) => handleAuthError(error, true));
      } else {
        signInAnonymously(auth)
          .then(handleAuth)
          .catch((error) => handleAuthError(error, false));
      }
    });
  } catch (error) {
    console.error("Critical error during Firebase setup:", error);
  }
};

// Renaming signOut from Firebase to avoid conflicts if the consuming component also needs a signOut function
const signOut = firebaseSignOut;

// Export all necessary utilities for Vue components to use
export {
  setupFirebase,
  auth,
  db,
  appId,
  signOut,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  doc,
  deleteDoc,
  updateDoc,
};
