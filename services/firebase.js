// services/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyA2HPG3ugYcyK9JVI6pxfaL--XfmaGxO7E",
  authDomain: "mobileprogramming-b5fc9.firebaseapp.com",
  projectId: "mobileprogramming-b5fc9",
  storageBucket: "mobileprogramming-b5fc9.appspot.com",
  messagingSenderId: "1084036700392",
  appId: "1:1084036700392:web:8e2a628e62d962ec51115d",
  measurementId: "G-KE72SNE6HB",
};

const app = initializeApp(firebaseConfig);

// 🔥 TÄRKEÄÄ: käytetään initializeAuth
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);