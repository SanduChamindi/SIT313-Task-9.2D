// src/firebase-config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2oiXFg3WCW6zSD_n2IYefTfhfV9GImuQ",
  authDomain: "sit313-9c-d2e26.firebaseapp.com",
  projectId: "sit313-9c-d2e26",
  storageBucket: "sit313-9c-d2e26.firebasestorage.app",
  messagingSenderId: "210760399590",
  appId: "1:210760399590:web:1e8e7748d09eb232885927",
  measurementId: "G-7BCNVZKFJX"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
