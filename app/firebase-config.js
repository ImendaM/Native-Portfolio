import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyDz-pgOdzCUMb9Ces7ItfcSG39hYjxDZ2Q",
  authDomain: "portfolio-f00b8.firebaseapp.com",
  projectId: "portfolio-f00b8",
  storageBucket: "portfolio-f00b8.firebasestorage.app",
  messagingSenderId: "790548372865",
  appId: "1:790548372865:web:d9eeb406a1855c6a13dc80"
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage }