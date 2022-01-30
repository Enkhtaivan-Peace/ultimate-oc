import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../db/functions/products'
import { loadProducts } from '../store/products/product-thunk';
const useFetchData = (tableName) => {
    const dispatch = useDispatch()
    const dataState = useSelector(state => state[tableName])
    /* const getData = async () => {
        const products = await getProducts()
        return products
    } */
    useEffect(() => {
        dispatch(loadProducts())
    }, [])
};

export default useFetchData