// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBnpatExXpR7DDKRS5OBMMIU4ufvz_Cwx0",
  authDomain: "arvora-e60d3.firebaseapp.com",
  projectId: "arvora-e60d3",
  storageBucket: "arvora-e60d3.firebasestorage.app",
  messagingSenderId: "178468758474",
  appId: "1:178468758474:web:b5c5676e3a0ad71762e533",
  measurementId: "G-XFJ43SD3X3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);