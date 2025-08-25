import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import {thunk} from 'redux-thunk';

// import reducers
import usersReducer from "./usersRedux";
import initialState from "./initialState";
import productsReducer from "./ProductsRedux";
import orderReducer from "./OrderRedux";
import cartReducer from "./CartRedux";
import favoritesReducer from "./FavoriteRedux";
import carouselReducer from "./CarouselRedux";
import carousel from "../components/features/Carousel/Carousel";

// combine reducers
const subreducer = {
    products: productsReducer,
    order: orderReducer,
    // user: usersReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
    carousel: carouselReducer,
};

const reducer = combineReducers(subreducer)
const store = createStore(
    reducer,
    initialState,
    compose(
        applyMiddleware(thunk),
        window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    )
);

store.subscribe(() => {
    const state = store.getState();
    localStorage.setItem('products', JSON.stringify(state.products));
    localStorage.setItem('cart', JSON.stringify(state.cart));
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    localStorage.setItem('carousel', JSON.stringify(state.carousel));
});

export default store;
