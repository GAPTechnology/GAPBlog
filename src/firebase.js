import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Same Firebase project as main site — shared Firestore database
const firebaseConfig = {
    apiKey: "AIzaSyARS4zl6ype5YKfy7Q6s-zMHc0iZnHRGUs",
    authDomain: "gapwebsite-c3e53.firebaseapp.com",
    projectId: "gapwebsite-c3e53",
    storageBucket: "gapwebsite-c3e53.firebasestorage.app",
    messagingSenderId: "609278801049",
    appId: "1:609278801049:web:d93f9b46e1b6d4f6ca3408",
    measurementId: "G-0JW9K75N0B"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export default app;
