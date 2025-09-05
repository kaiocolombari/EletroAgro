// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDjRyv43rW33Eay_xGIGAHSAsJAJaKb8zI",
  authDomain: "eletro-agro.firebaseapp.com",
  projectId: "eletro-agro",
  storageBucket: "eletro-agro.appspot.com",
  messagingSenderId: "884797680370",
  appId: "1:884797680370:web:fb1ee3ed3b4e86aa02be6b",
  measurementId: "G-JGFLB2HZ4E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});


export { auth };
export { app };