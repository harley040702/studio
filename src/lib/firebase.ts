// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCQ7_MBS6eEYG2GPfCMFpR1uSrdPEUmlP8",
    authDomain: "modular-majestics-logist-31872.firebaseapp.com",
    projectId: "modular-majestics-logist-31872",
    storageBucket: "modular-majestics-logist-31872.appspot.com",
    messagingSenderId: "452594098102",
    appId: "1:452594098102:web:29a66f4b96ccb6caa9ab17",
    measurementId: "G-7PYRXNPPWM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);