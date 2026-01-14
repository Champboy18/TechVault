// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD0iKL1cjh_8Ulr-Q38aGA4KvlachLWI7U",
  authDomain: "techvault-36c90.firebaseapp.com",
  projectId: "techvault-36c90",
  storageBucket: "techvault-36c90.firebasestorage.app",
  messagingSenderId: "57163958516",
  appId: "1:57163958516:web:cbc4fd16c39c09e7d3b6a1",
  measurementId: "G-JHRNCW83YN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);