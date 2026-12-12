// import "./App.css";

import { Link } from "react-router-dom";
import { products } from "./db.json";
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import Header from "./components/Header/Header";
import imagem from "../src/images/01.jpg";

function App() {
  return (
    <>
      <div className="app">
        <Navbar />
        <Header />
        {products.map((itens) => {
          return (
            <>
              <div>
                <p>{itens.name}</p>
                <img src={itens.image} width="200" alt="imagens" />
                <p>{itens.price}</p>
              </div>
            </>
          );
        })}
      </div>
    </>
  );
}

export default App;
