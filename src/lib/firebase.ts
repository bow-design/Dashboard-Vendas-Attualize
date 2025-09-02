import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  projectId: "attualize-insights-53a53",
  appId: "1:1097381029385:web:6111880e0b7590b65bbad8",
  storageBucket: "attualize-insights-53a53.appspot.com",
  apiKey: "AIzaSyCBg90eXXqLRtTpPMnf4BnLzvdZz9czWCw",
  authDomain: "attualize-insights-53a53.firebaseapp.com",
  messagingSenderId: "1097381029385",
  measurementId: "G-XXXXXXXXXX"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
