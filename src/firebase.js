import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDZYbPSaJIEnlu_513673lF0qQImm-o9Rc",
  authDomain: "mcity-d98cc.firebaseapp.com",
  projectId: "mcity-d98cc",
  storageBucket: "mcity-d98cc.firebasestorage.app",
  messagingSenderId: "1080892602629",
  appId: "1:1080892602629:web:72b03ad108351fac8f9f6c",
  measurementId: "G-7LS4W7ZLRB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export default app