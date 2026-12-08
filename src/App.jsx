// import "./App.css";

import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faSearch,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

import "./index.css";

function App() {
  return (
    <>
      <div className="app">
        <div className="nav">
          <h1
            style={{ fontSize: "31px", marginLeft: "50px", marginTop: "5px" }}
            className="logo"
          >
            <span style={{ color: "orange" }}>ROCK</span>
            <span>STORE</span>
          </h1>
          <div className="inner-content">
            <div
              style={{
                display: "flex",
                // backgroundColor: "lightgray",
                justifyContent: "space-around",
                alignItems: "center",
                width: "500px",
                marginLeft: "250px",
              }}
            >
              <Link to="/home">Home</Link>
              <Link to="/produtos">Produtos</Link>
              <Link to="/sobre">Sobre</Link>
              <Link to="/contacts">Contatos</Link>
              <Link to="/conta">Conta</Link>
            </div>
            <div className="navs-icon-container">
              <div
                style={{
                  width: "500px",
                  alignItems: "center",
                  display: "flex",
                }}
                className="search-input-container"
              >
                <input
                  style={{
                    borderRadius: "5px",
                    height: "25px",
                    width: "250px",
                    padding: "15px",
                    border: "none",
                    borderBottom: "1px solid #ccc",
                    marginLeft: "200px",
                  }}
                  placeholder="Pesquisar"
                  type="search"
                />
                <FontAwesomeIcon
                  style={{ marginLeft: "-30px", cursor: "pointer" }}
                  onClick={() => {
                    alert("Clicou no Search!!");
                  }}
                  icon={faSearch}
                />
              </div>
              <button
                style={{ background: "none", border: "none", width: "80px" }}
                className="shoping-cart"
              >
                {" "}
                <FontAwesomeIcon
                  icon={faShoppingCart}
                  style={{ fontSize: "30px" }}
                />
                <div
                  style={{
                    display: "flex",
                    fontSize: "14px",
                    borderRadius: "100%",
                    backgroundColor: "red",
                    color: "white",
                    padding: "2px 6px",
                    height: "21px",
                    alingItens: "center",
                    justifyContent: "center",
                    width: "21px",
                    marginTop: "-10px",
                    marginLeft: "10px",
                    zIndex: "1",
                  }}
                >
                  <span style={{ fontWeight: "bold" }}>0</span>
                </div>
                <div className="products-count"></div>
              </button>
              <button
                style={{
                  background: "none",
                  marginLeft: "-22px",
                  border: "none",
                }}
                className="menu-button"
              >
                <FontAwesomeIcon icon={faBars} style={{ fontSize: "23px" }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
