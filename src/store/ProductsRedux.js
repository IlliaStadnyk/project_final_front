import {API_URL} from "../config";
const createActionName = (actionName) => `app/products/${actionName}`;

const FETCH_PRODUCTS_SUCCESS = createActionName("FETCH_PRODUCTS_SUCCESS");
const FETCH_PRODUCTS_ERROR = createActionName("FETCH_PRODUCTS_ERROR");
const SEARCH_PRODUCTS_SUCCESS = "app/products/SEARCH_PRODUCTS_SUCCESS";


export const fetchProductsSuccess = (products) => ({ type: FETCH_PRODUCTS_SUCCESS, payload: products });
export const fetchProductsError = (error) => ({ type: FETCH_PRODUCTS_ERROR, payload: error });
export const searchProductsSuccess = (products) => ({
    type: SEARCH_PRODUCTS_SUCCESS,
    payload: products,
});

export const fetchProducts = () => {
    return async (dispatch) => {
        try {
            const res = await fetch(API_URL + '/products');
            if (!res.ok) throw new Error('Network response was not ok');
            const data = await res.json();
            dispatch(fetchProductsSuccess(data));
            return data;
        } catch (error) {
            dispatch(fetchProductsError(error.message));
            return [];
        }
    };
};

export const getProducts = (state) => {
    return state.products;
}
export const getProductById = (state, id) =>{
}
export const searchProducts =  (searchInput) => async (dispatch, getState) => {
    await dispatch(fetchProducts());
    const { products } = getState();
    const filtered = products.filter((product) =>
        product.title.toLowerCase().includes(searchInput.toLowerCase())
    );
    dispatch(searchProductsSuccess(filtered));
};

const productsReducer = (state = [], action) => {
    switch (action.type) {
        case FETCH_PRODUCTS_SUCCESS:
            return Array.isArray(action.payload) ? action.payload : [];
        case FETCH_PRODUCTS_ERROR:
            return { ...state, loading: false, error: action.payload };
        case SEARCH_PRODUCTS_SUCCESS:
            return action.payload;
        default:
            return state;
    }
}

export default productsReducer;