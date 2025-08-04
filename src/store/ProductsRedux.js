import {API_URL} from "../config";
const createActionName = (actionName) => `app/products/${actionName}`;

const FETCH_PRODUCTS_SUCCESS = createActionName("FETCH_PRODUCTS_SUCCESS");
const FETCH_PRODUCTS_ERROR = createActionName("FETCH_PRODUCTS_ERROR");

export const fetchProductsSuccess = (products) => ({ type: FETCH_PRODUCTS_SUCCESS, payload: products });
export const fetchProductsError = (error) => ({ type: FETCH_PRODUCTS_ERROR, payload: error });

export const fetchProducts = () => {
    return (dispatch) => {
        fetch(API_URL + '/products')
            .then(res => {
                if (!res.ok) throw new Error('Network response was not ok');
                return res.json();
            })
            .then(data => dispatch(fetchProductsSuccess(data)))
            .catch(error => dispatch(fetchProductsError(error.message)));
    };
}

    export const getProductById = (state, id) =>{
        // state.products?.items?.find(p => p.id === id);
    }

const productsReducer = (state = [], action) => {
    switch (action.type) {
        case FETCH_PRODUCTS_SUCCESS:
            return Array.isArray(action.payload) ? action.payload : [];
        case FETCH_PRODUCTS_ERROR:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
}

export default productsReducer;