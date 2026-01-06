import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAVkSWbY1huNp4nXcBNvzoTsQoy6kdH8hY",
  authDomain: "pilatesweb-3d814.firebaseapp.com",
  projectId: "pilatesweb-3d814",
  storageBucket: "pilatesweb-3d814.firebasestorage.app",
  messagingSenderId: "503949344130",
  appId: "1:503949344130:web:7a44267db6c421cbf7239b",
  measurementId: "G-Y2PS6P0ZV3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider, signInWithPopup, signOut, analytics };
