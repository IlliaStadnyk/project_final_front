import { API_URL } from '../config';
const createActionName = (actionName) => `app/orders/${actionName}`;

const FETCH_ORDER_SUCCESS = createActionName('FETCH_ORDER_SUCCESS');
const FETCH_ORDER_ERROR = createActionName('FETCH_ORDER_ERROR');
const UPDATE_ORDER_PRODUCT_QUANTITY = createActionName(
  'UPDATE_ORDER_PRODUCT_QUANTITY'
);
const ADD_ORDER_PRODUCT = createActionName('ADD_ORDER_PRODUCT');
const UPDATE_ORDER_PRODUCT_DESCRIPTION = createActionName(
  'UPDATE_ORDER_PRODUCT_DESCRIPTION'
);
const ADD_ORDER = createActionName('ADD_ORDER');

const fetchOrderSuccess = (order) => ({
  type: FETCH_ORDER_SUCCESS,
  payload: order,
});
const fetchOrderERROR = (error) => ({
  type: FETCH_ORDER_ERROR,
  payload: error,
});
export const updateOrderProductQuantity = (productId, quantity) => ({
  type: UPDATE_ORDER_PRODUCT_QUANTITY,
  payload: { productId, quantity },
});
export const updateOrderProductDescription = (
  orderProductId,
  newDescription
) => {
  return {
    type: UPDATE_ORDER_PRODUCT_DESCRIPTION,
    payload: { orderProductId, newDescription },
  };
};
export const addOrderProductSuccess = (orderProduct) => ({
  type: ADD_ORDER_PRODUCT,
  payload: orderProduct,
});
export const addOrderProduct = ({ productId, quantity, description = '' }) => {
  return async (dispatch, getState) => {
    const state = getState();
    const order = state.order[0];

    if (!order || !order.id) {
      console.error('Order not found');
      return;
    }

    const newOrderProduct = {
      id: crypto.randomUUID(),
      orderId: order.id,
      productId,
      quantity,
      description,
    };

    dispatch(addOrderProductSuccess(newOrderProduct));

    try {
      const response = await fetch(`${API_URL}/order-product`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          orderId: order.id,
          quantity,
          description,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save order product to server');
      }

      const result = await response.json();
      console.log('OrderProduct saved on server:', result);
    } catch (error) {
      console.error('Server error while saving order product:', error);
    }
  };
};
export const addOrder = (order) => ({ type: ADD_ORDER, payload: order });

export const fetchOrders = () => {
  return (dispatch, getState) => {
    const userId = getState().user.data.user.id;
    fetch(`${API_URL}/orders/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => dispatch(fetchOrderSuccess(data)))
      .catch((error) => dispatch(fetchOrderERROR(error.message)));
  };
};

export const postOrders = (order) => {
  return async (dispatch) => {
    console.log(order);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(order),
    };

    console.log("Sending order:", options);

    try {
      const res = await fetch(`${API_URL}/orders`, options);

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await res.json();
      dispatch(addOrder(data));
    } catch (error) {
      console.error("Server error while saving order product:", error);
    }
  };
};

const orderReducer = (state = [], action) => {
  switch (action.type) {
    case FETCH_ORDER_SUCCESS:
      return Array.isArray(action.payload) ? action.payload : [];
    case FETCH_ORDER_ERROR:
      return { ...state, loading: false, error: action.payload };
    case ADD_ORDER: {
      console.log(action.payload);
      return [action.payload];
    }
    default:
      return state;
  }
};

export default orderReducer;
