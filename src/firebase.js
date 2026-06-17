import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBGhS2cpjFC3fz5__V3ODStErXiE6r_Qw8",
  authDomain: "sureway-express.firebaseapp.com",
  projectId: "sureway-express",
  storageBucket: "sureway-express.firebasestorage.app",
  messagingSenderId: "893261248269",
  appId: "1:893261248269:web:2120186f4a1c0485fee244"
};

const app = initializeApp(firebaseConfig);

// ✅ THESE EXPORTS MUST EXIST
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;