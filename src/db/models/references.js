import { doc, collection } from "firebase/firestore";
import { db } from "../firebase";
// collection references
const usersCollectionRef = collection(db, 'users')
const postsCollectionRef = collection(db, 'posts')
const notesCollectionRef = collection(db, 'notes')

// doc references
const alovelaceDocRef = doc(db, 'notes', 'alovelace')
const aturingDocRef = doc(db, 'notes', 'aturing')

const newDocumentRef = doc(db, 'notes/newNoteDocument'); // шинээр үүсгэнэ

const messageRef = doc(db, 'rooms', 'roomA', 'messages', 'message1') // sub collection


export { usersCollectionRef, postsCollectionRef, notesCollectionRef, alovelaceDocRef, aturingDocRef, newDocumentRef, messageRef }