import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";  
import { getAuth } from "firebase/auth";{/*se agrega getAut */}

const firebaseConfig = {
  apiKey: "AIzaSyD3DPugyU1rYcgswl72eBDofGBMpt7rz9E",
  authDomain: "tienda-react-jasg.firebaseapp.com",
  projectId: "tienda-react-jasg",
  storageBucket: "tienda-react-jasg.firebasestorage.app",
  messagingSenderId: "339763113910",
  appId: "1:339763113910:web:895378c68e451a9e149b17"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);   

export const db = getFirestore(app);
export const auth = getAuth(app);//