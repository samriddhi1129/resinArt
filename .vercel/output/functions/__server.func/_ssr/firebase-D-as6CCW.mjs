import { o as initializeApp } from "../_libs/@firebase/app+[...].mjs";
import "../_libs/firebase.mjs";
import { u as getFirestore } from "../_libs/@firebase/firestore+[...].mjs";
import { t as getStorage } from "../_libs/firebase__storage.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/firebase-D-as6CCW.js
var app = initializeApp({
	apiKey: "AIzaSyA3SeAFT57NWRMp0Fik-JhKthp3rTuZ4ok",
	authDomain: "resinbee-3f3d4.firebaseapp.com",
	projectId: "resinbee-3f3d4",
	storageBucket: "resinbee-3f3d4.firebasestorage.app",
	messagingSenderId: "524831725682",
	appId: "1:524831725682:web:2b91880246392d8b15caeb"
});
var db = getFirestore(app);
getStorage(app);
//#endregion
export { db as t };
