import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBcAu-bwflAWkn5PiGXlKe2wFodK4ZwzCY",
  authDomain: "stock-dashboard-3d75b.firebaseapp.com",
  projectId: "stock-dashboard-3d75b",
  storageBucket: "stock-dashboard-3d75b.firebasestorage.app",
  messagingSenderId: "366592224001",
  appId: "1:366592224001:web:ac65505c7df1f71c7b4900"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
