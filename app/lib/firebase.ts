import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBzQe2i27hMgZzwAezkPS44ledmkOLJnYI",
  authDomain: "recygran-69eca.firebaseapp.com",
  projectId: "recygran-69eca",
  storageBucket: "recygran-69eca.firebasestorage.app",
  messagingSenderId: "928071311379",
  appId: "1:928071311379:web:9145e198f0deffe8e1dfe6",
  measurementId: "G-GX0EGHHEVF",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);