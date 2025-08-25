const initialState = {
    products: localStorage.getItem('products')
            ? JSON.parse(localStorage.getItem('products'))
            : [],
    orders: [],
    // users: null,
    cart: localStorage.getItem('cart')
        ? JSON.parse(localStorage.getItem('cart'))
        : [],
    favorites: localStorage.getItem('favorites') ? JSON.parse(localStorage.getItem('favorites')) : [],
    carousel: localStorage.getItem('carousel') ? JSON.parse(localStorage.getItem('carousel')) : [],
}

export default initialState;