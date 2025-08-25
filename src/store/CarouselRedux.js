import carousel from "../components/features/Carousel/Carousel";
import {API_URL} from "../config";
import {fetchProductsError, fetchProductsSuccess} from "./ProductsRedux";

const createActionName = (actionName) => `app/cart/${actionName}`;

const FETCH_CAROUSEL_SUCCESS = createActionName("FETCH_CAROUSES_SUCCESS");
const FETCH_CAROUSEL_ERROR = createActionName("FETCH_CAROUSE_ERROR");

const fetchCarouselSuccess = (carousel) => ({ type: FETCH_CAROUSEL_SUCCESS, payload: carousel });
const fetchCarouselError = (error) => ({ type: FETCH_CAROUSEL_ERROR, payload: error });

export const getCarousel = (state) => state.carousel;

export const fetchCarousel = () => {
    return async (dispatch) => {
        try {
            const res = await fetch(API_URL + '/carousel');
            if (!res.ok) throw new Error('Network response was not ok');
            const data = await res.json();
            dispatch(fetchCarouselSuccess(data));
            return data;
        } catch (error) {
            dispatch(fetchCarouselError(error.message));
            return [];
        }
    };
};

const carouselReducer = (state = [], action) => {
    switch (action.type) {
        case FETCH_CAROUSEL_SUCCESS:
            return Array.isArray(action.payload) ? action.payload : [];
        case FETCH_CAROUSEL_ERROR:
            return { ...state, loading: false, error: action.payload }
        default:
            return state;
    }
}

export default carouselReducer;
