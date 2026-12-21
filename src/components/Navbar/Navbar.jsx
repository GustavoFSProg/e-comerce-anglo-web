// import "./App.css";

// import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faSearch,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

import "./Navbar.css";
import styled from "styled-components";
import { useState } from "react";
import { Link } from "react-router-dom";
// import MenuMobile from "../MenuMobile";

const MenuBurguer = styled.div`
  display: none;

  @media screen and (max-width: 968px) {
    display: flex;
    margin-left: 7px;
  }
`;

const Container = styled.div`
  display: flex;
  width: auto;
  height: 180px;
  background-color: #c68610;
  position: absolute;
  margin-top: 140px;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  z-index: 9999;
  color: white;
  padding-right: 35px;
  padding-left: 15px;
  border-radius: 7px;
  margin-left: 10px;

  /* 
  @media screen and (max-width: 968px) {
    display: flex;
    margin-left: 7px;
  } */
`;

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="app">
        <div className="nav">
          <h1 className="logo">
            <span style={{ color: "orange" }}>TECH</span>
            <span>STORE</span>
          </h1>
          <div className="inner-content">
            <div className="ul">
              <span onClick={() => alert("Clicou em Home!")}>Home</span>

              <Link to="/profile">Produto</Link>
              <span onClick={() => alert("Clicou em Sobre!")}>Sobre</span>
              <span onClick={() => alert("Clicou em Contatos!")}>Contatos</span>
              <span onClick={() => alert("Clicou em Conta!")}>Conta</span>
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
                      cursor: "pointer",
                    }}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    type="button"
                    className="menu-button"
                  >
                    <FontAwesomeIcon
                      icon={faBars}
                      style={{ fontSize: "23px" }}
                      // onMouseLeave={() => setIsMenuOpen(false)}
                    />
                  </button>
                </MenuBurguer>

                {/* <MenuMobile /> */}
              </div>
            </div>
          </div>
        </div>
        {isMenuOpen ? (
          <>
            <div
              style={{
                display: "flex",
                width: "100%",
                justifyContent: "flex-end",
                paddingRight: "10px",
                marginTop: "-10px",
              }}
            >
              <Container>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    // alignItems: "center",
                    justifyContent: "space-between",
                    height: "135px",
                    fontSize: "17px",
                    fontWeight: "bold",
                    marginTop: "15px",
                  }}
                >
                  {/* <p onClick={() => alert("Clicou em Home!")}>Inicio</p> */}

                  <span
                    style={{ cursor: "pointer" }}
                    onClick={() => alert("Clicou em Home!")}
                  >
                    Home
                  </span>

                  <span onClick={() => alert("Clicou em Produtos!")}>
                    Produtos
                  </span>
                  <span onClick={() => alert("Clicou em Sobre!")}>Sobre</span>
                  <span onClick={() => alert("Clicou em Contatos!")}>
                    Contatos
                  </span>
                  <span onClick={() => alert("Clicou em Conta!")}>Conta</span>
                </div>
              </Container>
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}

export default Navbar;
