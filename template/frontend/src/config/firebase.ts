// Import the functions you need from the SDKs you need
import { initializeApp  } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";
import { getAuth, connectAuthEmulator } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
console.log("✅ Firebase configuration");
// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db  = getFirestore(app);
export const auth  = getAuth(app);
export default app;
export const functions = app ? getFunctions(app) : null;
console.log("✅ Firebase function 1" + functions?"+":"-");
// Подключаем локальные эмуляторы в режиме разработки
if (functions && import.meta.env.DEV) {
console.log("✅ Firebase локально");
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  connectFunctionsEmulator(functions, '127.0.0.1', 5001);
  connectAuthEmulator(auth, "http://127.0.0.1:9099");
  console.log("✅ Firebase эмулятор подключился");
}
