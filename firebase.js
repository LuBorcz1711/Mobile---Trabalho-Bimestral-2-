// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCA_re3qbaqPL7agGrRctqiBX6DdnD-gaw",
  authDomain: "instagrammobileapp.firebaseapp.com",
  databaseURL: "https://instagrammobileapp-default-rtdb.firebaseio.com/",
  projectId: "instagrammobileapp",
  storageBucket: "instagrammobileapp.firebasestorage.app",
  messagingSenderId: "933217244857",
  appId: "1:933217244857:web:3f50ce3c484b297b2b6d68",
  measurementId: "G-R19FPV2QLF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const database = getDatabase(app);