import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDlG2iBXs-6n_NwghfAPilohgoaAXxsmzA",
  authDomain: "jiyu-app.firebaseapp.com",
  databaseURL: "https://jiyu-app-default-rtdb.firebaseio.com",
  projectId: "jiyu-app",
  storageBucket: "jiyu-app.firebasestorage.app",
  messagingSenderId: "898777689181",
  appId: "1:898777689181:web:c0e9458c42e2f83fc5b1b4",
  measurementId: "G-Y2D8QDHL0P"
};

// Initialize Firebase (we use getApps() to prevent Next.js from initializing it twice during development)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const database = getDatabase(app);
