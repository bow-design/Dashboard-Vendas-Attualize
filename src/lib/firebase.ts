import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAh9y2Y9N3E_5W_B-x22s_5x_9Jz6y1f1o",
  authDomain: "attualize-insights-53a53.firebaseapp.com",
  projectId: "attualize-insights-53a53",
  storageBucket: "attualize-insights-53a53.appspot.com",
  messagingSenderId: "1097381029385",
  appId: "1:1097381029385:web:6111880e0b7590b65bbad8",
  measurementId: "G-L5E63B6E5B"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
