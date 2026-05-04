// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDtwyzWaTBbvigVgdxiuLAb0g2If7ttcQk",
  authDomain: "desenvolvimento-web-aa84f.firebaseapp.com",
  projectId: "desenvolvimento-web-aa84f",
  storageBucket: "desenvolvimento-web-aa84f.firebasestorage.app",
  messagingSenderId: "385541615517",
  appId: "1:385541615517:web:aefd5adad7e572a509c974",
  measurementId: "G-F7G0QV4L45"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;