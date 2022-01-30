import {
    loadProductsSuccess,
    productError,
    getProductSuccess,
    deleteProductSuccess,
    addProductSuccess
} from './product-actions';
import { getProducts } from '../../db/functions/products';

export const loadProducts = () => {
    return async function (dispatch) {
        try {
            const products = await getProducts()
            dispatch(loadProductsSuccess(products));
        } catch (e) {
            dispatch(productError())
        }
    };
};

