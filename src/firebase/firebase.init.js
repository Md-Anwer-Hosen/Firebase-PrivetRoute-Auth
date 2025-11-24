// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDyWJZf6GkKlHdb0taoh5ABL1nNzBFCpL4",
  authDomain: "auth-with-router-bf224.firebaseapp.com",
  projectId: "auth-with-router-bf224",
  storageBucket: "auth-with-router-bf224.firebasestorage.app",
  messagingSenderId: "716872757164",
  appId: "1:716872757164:web:8ce34ead6a8937b5979409",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
export default auth;
