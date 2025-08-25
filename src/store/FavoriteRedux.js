const createActionName = (actionName) => `app/favorites/${actionName}`;

const ADD_FAVORITE = createActionName("ADD_FAVORITE");
const REMOVE_FAVORITE = createActionName("REMOVE_FAVORITE");
const TOGGLE_FAVORITE = createActionName("TOGGLE_FAVORITE");

export const addFavorite = (productId) => ({ type: ADD_FAVORITE, payload: productId });
export const removeFavorite = (productId) => ({ type: REMOVE_FAVORITE, payload: productId });
export const toggleFavorite = (productId) => ({ type: TOGGLE_FAVORITE, payload: productId });

export const getFavorites = (state) => state.favorites;
export const getFavoriteProducts = (state) => {
    return state.products.filter(product =>
        state.favorites.includes(product.id)
    );
};

const favoritesReducer = (statePart = [], action) => {
    switch (action.type) {
        case ADD_FAVORITE:
            if (!statePart.includes(action.payload)) {
                return [...statePart, action.payload];
            }
            return statePart;

        case REMOVE_FAVORITE:
            return statePart.filter(id => id !== action.payload);

        case TOGGLE_FAVORITE:
            return statePart.includes(action.payload)
                ? statePart.filter(id => id !== action.payload)
                : [...statePart, action.payload];

        default:
            return statePart;
    }
};

export default favoritesReducer;