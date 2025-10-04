import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Home from "../pages/home/Home";
import RootLayout from "../layout/RootLayout";
import Cart from "../pages/cart/Cart";
import Profile from "../pages/profile/Profile";
import SingleProductDetails from "../pages/product/ProductDetails";
import ProductPage from "../pages/product/ProductPage";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Home />} />
      <Route path="products" element={<ProductPage />}/>
      <Route path="product/:id" element={<SingleProductDetails/>}/>
      <Route path="cart" element={<Cart />} />
      <Route path="profile" element={<Profile />} />
    </Route>
  )
);
