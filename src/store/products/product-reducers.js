import { PRODUCTS_LOAD_SUCCESS, PRODUCTS_SINGLE_LOAD_SUCCESS, PRODUCTS_ADD_SUCCESS, PRODUCTS_DELETE_SUCCESS } from '../constants';
const initialState = {
    products: [],
    productRecord: [],
    loading: true
};

const productReducers = (state = initialState, action) => {
    switch (action.type) {
        case PRODUCTS_LOAD_SUCCESS: {
            return {
                ...state,
                products: action.payload,
                loading: false,
            };
        }

        case PRODUCTS_SINGLE_LOAD_SUCCESS: {
            return {
                ...state,
                product: action.payload,
                loading: false,
            };
        }

        case PRODUCTS_DELETE_SUCCESS: {
            return {
                ...state,
                //* Get all the records exceot the one that was deleted
                products: state.products.filter(products => products.Id !== action.payload),
                loading: false
            }
        }

        case PRODUCTS_ADD_SUCCESS: {
            const newProductsArray = [...state.products];
            newProductsArray.splice(2, 0, action.payload);
            return {
                ...state,
                products: newProductsArray,
                loading: false
            };
        }

        default:
            return state;
    }
};

export default productReducers;