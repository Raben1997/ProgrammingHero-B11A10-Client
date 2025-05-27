import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyDOr-WcZd8P9XTYgxHFvIvaW6NVv_ArM9M",
//   authDomain: "roommate-finder-33c6c.firebaseapp.com",
//   projectId: "roommate-finder-33c6c",
//   storageBucket: "roommate-finder-33c6c.firebasestorage.app",
//   messagingSenderId: "879844877651",
//   appId: "1:879844877651:web:53f13afffb595ed5c82da6",
// };

const firebaseConfig = {
  apiKey:import.meta.env.VITE_apiKey,
  authDomain:import.meta.env.VITE_authDomain,
  projectId:import.meta.env.VITE_projectId,
  storageBucket:import.meta.env.VITE_storageBucket,
  messagingSenderId:import.meta.env.VITE_messagingSenderId,
  appId:import.meta.env.VITE_appId,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
