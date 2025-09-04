import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import { thunk } from 'redux-thunk';

import usersReducer from './usersRedux';
import initialState from './initialState';
import productsReducer from './ProductsRedux';
import orderReducer from './OrderRedux';
import cartReducer from './CartRedux';
import favoritesReducer from './FavoriteRedux';
import carouselReducer from './CarouselRedux';
import carousel from '../components/features/Carousel/Carousel';

const subreducer = {
  products: productsReducer,
  order: orderReducer,
  cart: cartReducer,
  favorites: favoritesReducer,
  carousel: carouselReducer,
};

const reducer = combineReducers(subreducer);

const composeEnhancers =
  (typeof window !== 'undefined' &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

const store = createStore(
  reducer,
  initialState,
  composeEnhancers(applyMiddleware(thunk))
);

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem('products', JSON.stringify(state.products));
  localStorage.setItem('cart', JSON.stringify(state.cart));
  localStorage.setItem('favorites', JSON.stringify(state.favorites));
  localStorage.setItem('carousel', JSON.stringify(state.carousel));
});

export default store;
