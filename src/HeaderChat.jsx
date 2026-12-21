import { ShoppingCart, Store } from "lucide-react";
import { useCart } from "./contexts/CartContext";
import { products } from "./db.json";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { useState } from "react";
import { Link } from "react-router-dom";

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

export default function Header({ onOpenCart }) {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <h1 style={{ marginLeft: "8px", fontSize: "22px" }} className="logo">
            <span style={{ color: "orange" }}>TECH</span>
            <span style={{ marginLeft: "-7px" }}>STORE</span>
          </h1>
          <div className="inner-content">
            <div className="ul">
              <span onClick={() => alert("Clicou em Home!")}>Home</span>

              <Link to="/profile">Produto</Link>
              <span onClick={() => alert("Clicou em Sobre!")}>Sobre</span>
              <span onClick={() => alert("Clicou em Contatos!")}>Contatos</span>
              <span onClick={() => alert("Clicou em Conta!")}>Conta</span>
            </div>
          </div>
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

          <button className="cart-button" onClick={onOpenCart}>
            <ShoppingCart size={22} />
            <span>Carrinho</span>
            <span className="cart-count">{totalItems}</span>
          </button>
        </div>
      </header>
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
    </>
  );
}

// export function ProductCard({ product }) {
export function ProductCard() {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={products.image} alt={products.name} />
      </div>

      <div className="product-info">
        {/* <span className="category">{product.category}</span> */}

        <h3>{products.name}</h3>

        {/* <p>{product.description}</p> */}

        <div className="product-footer">
          {/* <strong>
            {products.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </strong> */}
          {products.price}

          <button
            className="add-button"
            onClick={() => addToCart(products)}
            aria-label={`Adicionar ${products.name} ao carrinho`}
          >
            <ShoppingCart size={19} />
            Adicionar Cart
          </button>
        </div>
      </div>
    </article>
  );
}
