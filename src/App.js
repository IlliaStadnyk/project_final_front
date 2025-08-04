import {Routes, Route} from "react-router-dom";
import MainLayout from "./components/layouts/MainLayout/MainLayout";
import NotFound from "./components/pages/404NotFound/NotFound";
import Logout from "./components/pages/Auth/Logout/Logout";
import HomePage from "./components/pages/Home/HomePage";
import RegisterPage from "./components/pages/Auth/Register/Register";
import LoginPage from "./components/pages/Auth/Login/Login";
import ProductPage from "./components/pages/Product/ProductPage";
import CartPage from "./components/pages/Cart/CartPage";
import {useDispatch} from "react-redux";
import {useEffect} from "react";
import {fetchProducts} from "./store/ProductsRedux";
import OrderPage from "./components/pages/Order/OrderPage";
import Footer from "./components/layouts/Footer/Footer";


const App = () => {

  localStorage.clear();
  const dispatch = useDispatch();
  useEffect(() => {
    const load = async () => {
      await dispatch(fetchProducts());
    };
    load();
  }, [dispatch]);


  console.log(document.cookie);
  return (<MainLayout>
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/*<Route path="/register" element={<RegisterPage />} />*/}
      {/*<Route path="/login" element={<LoginPage />} />*/}
      {/*<Route path="/logout" element={<Logout />} />*/}
      <Route path="/single-product/:id" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/order" element={<OrderPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </MainLayout>)
}

export default App;

