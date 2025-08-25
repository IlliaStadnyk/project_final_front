import {Routes, Route} from "react-router-dom";
import MainLayout from "./components/layouts/MainLayout/MainLayout";
import NotFound from "./components/pages/404NotFound/NotFound";
import HomePage from "./components/pages/Home/HomePage";
import ProductPage from "./components/pages/Product/ProductPage";
import CartPage from "./components/pages/Cart/CartPage";
import {useDispatch} from "react-redux";
import {useEffect} from "react";
import {fetchProducts} from "./store/ProductsRedux";
import OrderPage from "./components/pages/Order/OrderPage";
import FavoritePage from "./components/pages/Favorite/FavoritePage";
import {fetchCarousel} from "./store/CarouselRedux";


function App ()  {

  localStorage.clear();
  const dispatch = useDispatch();
  useEffect(() => {
    const load = async () => {
      await dispatch(fetchProducts());
      await dispatch(fetchCarousel());
    };
    load();
  }, [dispatch]);

  return (
  <MainLayout>
     <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/single-product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/favorites" element={<FavoritePage />} />
        <Route path="*" element={<NotFound />} />
     </Routes>
  </MainLayout>)
}

export default App;

