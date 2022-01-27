import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyAmHtYtfROOXIKwuZ_3YMyiEFkKA6x59TI",
    authDomain: "ultimate-oc.firebaseapp.com",
    projectId: "ultimate-oc",
    storageBucket: "ultimate-oc.appspot.com",
    messagingSenderId: "454528253771",
    appId: "1:454528253771:web:a7c0561c65048d65bf72ce"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export { db }