import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// 1. Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI3dGqSJiZi93l_Xk_h4ITiNN_M0oEvJg",
  authDomain: "nancy-contact-book.firebaseapp.com",
  projectId: "nancy-contact-book",
  storageBucket: "nancy-contact-book.firebasestorage.app",
  messagingSenderId: "431153900790",
  appId: "1:431153900790:web:47c816b7b6636ed28d50d7"
}

// 2. Initialize Firebase
const app = initializeApp(firebaseConfig)

// 3. Connect to Firestore
const db = getFirestore(app)

export default db