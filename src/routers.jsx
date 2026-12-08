import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";

function Routers() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        {/* <Route path="/profile" element={<PostProfile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cadastro-admin" element={<CadastroAdmin />} /> */}
        {/* <Route path="/cadastro-post" element={<CadastroPost />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default Routers;
