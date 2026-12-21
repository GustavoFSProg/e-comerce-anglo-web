import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import { CartProvider } from "./contexts/CartContext";
import Cart from "./components/Cart";
import Profile from "./Pages/Profile";

function Routers() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          {/*  <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cadastro-admin" element={<CadastroAdmin />} /> */}
          {/* <Route path="/cadastro-post" element={<CadastroPost />} /> */}
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default Routers;
