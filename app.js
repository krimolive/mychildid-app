import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDFRC-WJoOI356bhaRv3buE0zLp7VMd-fk",
  authDomain: "mychildid2.firebaseapp.com",
  projectId: "mychildid2",
  storageBucket: "mychildid2.firebasestorage.app",
  messagingSenderId: "1054323913483",
  appId: "1:1054323913483:web:9278c01ab2e029e0a6e80e",
  measurementId: "G-3M2QPNG3Q7"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);