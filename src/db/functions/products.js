import faker from '@faker-js/faker'
import { db, } from '../firebase'
import { setDoc, doc, Timestamp, collection } from 'firebase/firestore'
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

export { addDummyData }