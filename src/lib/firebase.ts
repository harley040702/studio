// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    projectId: "adaptable-canvas",
    appId: "1:1072687547556:web:eafb34fe3b649931edd231",
    storageBucket: "adaptable-canvas.firebasestorage.app",
    apiKey: "AIzaSyAHDWViFUCD1ATv1YN9fW4DcO6FWi-CpoQ",
    authDomain: "adaptable-canvas.firebaseapp.com",
    messagingSenderId: "1072687547556"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
