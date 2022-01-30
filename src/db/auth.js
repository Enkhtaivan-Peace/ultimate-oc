import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { db } from './firebase'
const auth = getAuth()

const provider = new GoogleAuthProvider()

const login = async () => {
    return signInWithPopup(auth, provider)
        .then((result) => {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential?.accessToken;
            const user = result.user;
            console.log({ credential, token, user });
            return result.user
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            const email = error.email;
            // The AuthCredential type that was used.
            const credential = GoogleAuthProvider.credentialFromError(error);
            console.log({ errorCode, errorMessage, email, credential });
        });
};

const logout = async () => {
    auth.signOut();
    console.log("logout");
};


export { login, logout, auth }