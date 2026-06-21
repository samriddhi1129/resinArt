import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyA3SeAFT57NWRMp0Fik-JhKthp3rTuZ4ok",
  authDomain: "resinbee-3f3d4.firebaseapp.com",
  projectId: "resinbee-3f3d4",
  storageBucket: "resinbee-3f3d4.firebasestorage.app",
  messagingSenderId: "524831725682",
  appId: "1:524831725682:web:2b91880246392d8b15caeb"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);