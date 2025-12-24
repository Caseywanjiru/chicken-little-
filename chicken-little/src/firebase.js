// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBfkoxLzGm_QAC6IAk_j6hsrjDXoJ0OxwU",
    authDomain: "kwakwa-chicken.firebaseapp.com",
    projectId: "kwakwa-chicken",
    storageBucket: "kwakwa-chicken.firebasestorage.app",
    messagingSenderId: "105806122538",
    appId: "1:105806122538:web:7a7453b1683baf1cb3fd53",
    measurementId: "G-SVZD2BY4B3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
