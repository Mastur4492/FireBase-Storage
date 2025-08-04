import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database"; // ✅ Import Realtime DB

const firebaseConfig = {
  apiKey: "AIzaSyDEgBq6KJPERrBrQzKHcr_6186C3pejVmA",
  authDomain: "first-8898e.firebaseapp.com",
  databaseURL: "https://first-c7f34-default-rtdb.firebaseio.com", // ✅ Your correct DB URL
  projectId: "first-8898e",
  storageBucket: "first-8898e.appspot.com", // ✅ Fixed domain
  messagingSenderId: "314452538619",
  appId: "1:314452538619:web:7d5f08b9983090159cec5e"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app); // ✅ Export the database
