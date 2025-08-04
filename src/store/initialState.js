const initialState = {
    products: localStorage.getItem('products')
            ? JSON.parse(localStorage.getItem('products'))
            : [],
    orders: [],
    // users: null,
    cart: localStorage.getItem('cart')
        ? JSON.parse(localStorage.getItem('cart'))
        : [],
}

export default initialState;