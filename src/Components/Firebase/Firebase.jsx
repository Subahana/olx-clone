
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider } from "firebase/auth"; 
import {getStorage} from 'firebase/storage'
import { collection, getDocs, getFirestore } from "firebase/firestore"; 


const firebaseConfig = {
  apiKey: "AIzaSyCHZRcVWYwu0tUgo3sraJbxRQeuv__YczM",
  authDomain: "olx-clonereact-9e2c7.firebaseapp.com",
  projectId: "olx-clonereact-9e2c7",
  storageBucket: "olx-clonereact-9e2c7.firebasestorage.app",
  messagingSenderId: "938699827299",
  appId: "1:938699827299:web:cfd255613d4d41c00bb056"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);


const fetchFromFirestore = async () => {
    try {
      const productsCollection = collection(fireStore, 'products');
      const productSnapshot = await getDocs(productsCollection);
      const productList = productSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) 
      console.log("Fetched products from Firestore:", productList);
      return productList;
    } catch (error) {
      console.error("Error fetching products from Firestore:", error);
      return [];
    }
  };


  export {
    auth,
    provider,
    storage,
    fireStore,
    fetchFromFirestore
  }
