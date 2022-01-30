import { PRODUCTS_LOAD_SUCCESS, PRODUCTS_SINGLE_LOAD_SUCCESS, PRODUCTS_ADD_SUCCESS, PRODUCTS_DELETE_SUCCESS, PRODUCT_ERROR } from '../constants'

export const loadProductsSuccess = (data) => ({
    type: PRODUCTS_LOAD_SUCCESS,
    payload: data,
});

export const getProductSuccess = (record) => ({
    type: PRODUCTS_SINGLE_LOAD_SUCCESS,
    payload: record,
});

export const addProductSuccess = (record) => ({
    type: PRODUCTS_ADD_SUCCESS,
    payload: record
});

export const deleteProductSuccess = (id) => ({
    type: PRODUCTS_DELETE_SUCCESS,
    payload: id
});
export const productError = () => ({
    type: PRODUCT_ERROR
})