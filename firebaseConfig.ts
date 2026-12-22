
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
  onAuthStateChanged,
  signInAnonymously,
} from "firebase/auth";
import type { Auth, User } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDTjHEDtrvhZq6ET1lcEaAoNIksdevFlso",
  authDomain: "basket-tracker-d5ba7.firebaseapp.com",
  projectId: "basket-tracker-d5ba7",
  storageBucket: "basket-tracker-d5ba7.firebasestorage.app",
  messagingSenderId: "53996691267",
  appId: "1:53996691267:web:33357d58e4f43bd85b59f6",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
let auth: Auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error: any) {
  if (error.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

export { auth };

let authReadyPromise: Promise<User> | null = null;

export function ensureAnonymousAuth(): Promise<User> {
  if (auth.currentUser) {
    return Promise.resolve(auth.currentUser);
  }

  if (!authReadyPromise) {
    authReadyPromise = new Promise((resolve, reject) => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        unsubscribe();

        if (user) {
          resolve(user);
          return;
        }

        try {
          const credential = await signInAnonymously(auth);
          resolve(credential.user);
        } catch (error) {
          reject(error);
        }
      });
    });
  }

  return authReadyPromise;
}
export const db = getFirestore(app);