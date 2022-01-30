import React, { useEffect } from 'react';
import { addDummyData } from '../db/functions/products';

const useSeedProducts = () => {
    useEffect(() => {
        const runSeeder = async () => {
            for (let i = 0; i < 300; i++) {
                await addDummyData()
            }
        }
        runSeeder()
    }, [])
    return [];
};

export default useSeedProducts;
