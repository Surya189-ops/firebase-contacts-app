// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBPBfqrKq6hSoW7jtP835qU-tdNA23cg9U",
  authDomain: "vite-contact-30524.firebaseapp.com",
  projectId: "vite-contact-30524",
  storageBucket: "vite-contact-30524.firebasestorage.app",
  messagingSenderId: "280597639828",
  appId: "1:280597639828:web:8917b496d54aafbf3b3a81"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app)