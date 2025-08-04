import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import {thunk} from 'redux-thunk';

// import reducers
import usersReducer from "./usersRedux";
import initialState from "./initialState";
import productsReducer from "./ProductsRedux";
import orderReducer from "./OrderRedux";
import cartReducer from "./CartRedux";

// combine reducers
const subreducer = {
    products: productsReducer,
    order: orderReducer,
    // user: usersReducer,
    cart: cartReducer,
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
});

export default store;
