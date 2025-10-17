// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_apiKey,
  authDomain:import.meta.env.VITE_authDomain,
  projectId:import.meta.env.VITE_projectId,
  storageBucket:import.meta.env.VITE_storageBucket,
  messagingSenderId:import.meta.env.VITE_messagingSenderId,
  appId:import.meta.env.VITE_appId,


  //  VITE_apiKey=AIzaSyANA5kKQJUylcG_07pLyNxbUkDKaLazc4U
  //  VITE_authDomain=dragon-news-projects-cd5c4.firebaseapp.com
  //  VITE_projectId=dragon-news-projects-cd5c4
  //  VITE_storageBucket=dragon-news-projects-cd5c4.firebasestorage.app
  //  VITE_messagingSenderId=737017793578
  //  VITE_appId=1:737017793578:web:bd63a040cdcb757ba10753

  
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;