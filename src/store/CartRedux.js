const createActionName = (actionName) => `app/cart/${actionName}`;

const ADD_TO_CART = createActionName("ADD_TO_CART");
const REMOVE_FROM_CART = createActionName("REMOVE_FROM_CART");
const UPDATE_QUANTITY = createActionName("UPDATE_QUANTITY");
const UPDATE_ORDER_DESCRIPTION = createActionName("UPDATE_ORDER_DESCRIPTION");
const CLEAR_CART = createActionName("CLEAR_CART");

// Actions
export const addToCart = (product, quantity) => ({
    type: ADD_TO_CART,
    payload: { ...product, quantity, orderDescription: "" },
});

export const removeFromCartRedux = (id) => ({
    type: REMOVE_FROM_CART,
    payload: id,
});

export const updateQuantity = (id, quantity) => ({
    type: UPDATE_QUANTITY,
    payload: { id, quantity },
});

export const updateOrderDescription = (id, orderDescription) => ({
    type: UPDATE_ORDER_DESCRIPTION,
    payload: { id, orderDescription },
});

export const clearCart = () => ({
    type: CLEAR_CART,
});

export const getCart = (state) => state.cart;



// Reducer
const cartReducer = (state = [], action) => {
    switch (action.type) {
        case ADD_TO_CART:{
            return [
                ...state,
                {
                    ...action.payload,
                    id: crypto.randomUUID()
                }
            ];
        }
        case REMOVE_FROM_CART:
            return state.filter((item) => item.id !== action.payload);

        case UPDATE_QUANTITY: {
            return state.map((item) =>
                item.id === action.payload.id
                    ? { ...item, quantity: action.payload.quantity }
                    : item
            );
        }

        case UPDATE_ORDER_DESCRIPTION:
            return state.map((item) =>
                item.id === action.payload.id
                    ? { ...item, orderDescription: action.payload.orderDescription }
                    : item
            );

        case CLEAR_CART:
            return [];

        default:
            return state;
    }
};

export default cartReducer;
