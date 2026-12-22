
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDTjHEDtrvhZq6ET1lcEaAoNIksdevFlso",
  authDomain: "basket-tracker-d5ba7.firebaseapp.com",
  projectId: "basket-tracker-d5ba7",
  storageBucket: "basket-tracker-d5ba7.firebasestorage.app",
  messagingSenderId: "53996691267",
  appId: "1:53996691267:web:33357d58e4f43bd85b59f6",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);