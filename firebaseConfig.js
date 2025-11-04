// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage"; 

const firebaseConfig = {
  apiKey: "AIzaSyBDdvOJ5juVWYOlgrFeLYL2y0gRew1hS9k",
  authDomain: "final-assign-95b40.firebaseapp.com",
  projectId: "final-assign-95b40",
  storageBucket: "final-assign-95b40.firebasestorage.app",
  messagingSenderId: "1052125069747",
  appId: "1:1052125069747:web:f25b5398edc7e6d3aecbc6",
  measurementId: "G-5VBTPF55JZ"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore
export const db = getFirestore(app);
