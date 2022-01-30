import { db, } from '../firebase'
import { setDoc, doc, Timestamp, collection } from 'firebase/firestore'

const saveUser = async (user) => {
    console.log(`save into firebase ...`, user)
    const docData = {
        displayName: user?.displayName,
        email: user?.email,
        photoURL: user?.photoURL,
        purchases: [
            {
                productId: 1,
                name: 'lorem ipsum dolor',
                isAgreed: true,
                lessons: [
                    {
                        name: 'lesson 1',
                        description: 'lorem ipsum picsum dolor que statum ...',
                        isFinished: false,
                        video_url: 'https://www.youtube.com/watch?v=d43pMOF_MQI',
                        video_length: '20 минут'
                    },
                    {
                        name: 'lesson 2',
                        description: 'de esto karakum lorem ipsum picsum dolor que statum ...',
                        isFinished: false,
                        video_url: 'https://www.youtube.com/watch?v=NzcV8HXE_EI',
                        video_length: '10 минут'
                    },
                ]
            },
            {}
        ],
        date: Timestamp.fromDate(new Date())
    };
    await setDoc(doc(db, 'users', user?.uid), docData, { merge: false });
}

export { saveUser }