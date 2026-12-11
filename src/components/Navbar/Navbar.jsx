// import "./App.css";

import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faSearch,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

import "./Navbar.css";
import styled from "styled-components";

const MenuBurguer = styled.div`
  display: none;

  @media screen and (max-width: 968px) {
    display: flex;
    margin-left: 7px;
  }
`;

function Navbar() {
  return (
    <>
      <div className="app">
        <div className="nav">
          <h1 className="logo">
            <span style={{ color: "orange" }}>ROCK</span>
            <span>STORE</span>
          </h1>
          <div className="inner-content">
            <div className="ul">
              <Link to="/home">Home</Link>
              <Link to="/produtos">Produtos</Link>
              <Link to="/sobre">Sobre</Link>
              <Link to="/contacts">Contatos</Link>
              <Link to="/conta">Conta</Link>
            </div>
            <div className="navs-icon-container">
              <div className="search-input-container">
                <input
                  placeholder="Pesquisar"
                  type="search"
                  className="search-input"
                />
                <FontAwesomeIcon
                  style={{ marginLeft: "-30px", cursor: "pointer" }}
                  onClick={() => {
                    alert("Clicou no Search!!");
                  }}
                  icon={faSearch}
                />
              </div>
              <div className="search-container-all">
                <button
                  style={{ background: "none", border: "none", width: "80px" }}
                  className="shoping-cart"
                >
                  <div className="shopping-cart-container">
                    {" "}
                    <FontAwesomeIcon
                      icon={faShoppingCart}
                      className="shopping-cart-icon"
                    />
                    <div className="products-count">
                      <span style={{ fontWeight: "bold" }}>0</span>
                    </div>
                    {/* <div className="products-count"></div> */}
                  </div>
                </button>
                <MenuBurguer>
                  <button
                    style={{
                      background: "none",
                      // marginLeft: "-122px",
                      border: "none",
                    }}
                    className="menu-button"
                  >
                    <FontAwesomeIcon
                      icon={faBars}
                      style={{ fontSize: "23px" }}
                    />
                  </button>
                </MenuBurguer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
