import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
 apiKey: "AIzaSyB0wR0Ze0rSkjQnvfDt9nM-0EWyPLd1Cz0",
  authDomain: "campuslostandfound-3a407.firebaseapp.com",
  projectId: "campuslostandfound-3a407",
  storageBucket: "campuslostandfound-3a407.firebasestorage.app",
  messagingSenderId: "543611008376",
  appId: "1:543611008376:web:f562ae58f273a583a6c48d",
  measurementId: "G-N7N0SKVN86",
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);