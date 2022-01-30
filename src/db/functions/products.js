import faker from '@faker-js/faker'
import { db, } from '../firebase'
import { setDoc, getDoc, getDocs, doc, Timestamp, collection, onSnapshot, query, where, orderBy, limit, serverTimestamp, startAt } from 'firebase/firestore'
const addDummyData = async () => {
    const randomValues = {
        name: faker.commerce.productName(),
    }
    const docData = {
        name: randomValues.name,
        slug: faker.helpers.slugify(randomValues.name),
        category: faker.commerce.department(),
        color: faker.commerce.color(),
        isPublished: true,
        price: faker.commerce.price(500, 1000, 1),
        salePrice: faker.commerce.price(20, 500, 1),
        purchaseCount: faker.commerce.price(2, 1000, 1),
        date: Timestamp.fromDate(faker.date.past()),
        timestamp: serverTimestamp(),
        image: faker.image.image(600, 400, true),
        description: faker.lorem.text(),
        objectExample: {
            a: 5,
            b: {
                nested: "foo"
            }
        }
    };
    const productRef = doc(collection(db, 'products'))

    await setDoc(productRef, docData);
}

const getProducts = async () => {
    const timeObj = new Timestamp()
    let products = []
    const q = query(collection(db, "products"), orderBy('timestamp', 'desc'), limit(12));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        // console.log(doc.id, " => ", doc.data());
        products.push({ id: doc.id, ...doc.data() })
    });
    return products
}
export { addDummyData, getProducts }