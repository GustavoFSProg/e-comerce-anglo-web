import { useMemo, useState } from "react";
import { products } from "./db.json";
import styled from "styled-components";

import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { RiStarSLine } from "react-icons/ri";
import { RiStarSFill } from "react-icons/ri";
// import { ShoppingCart, Store } from "lucide-react";

import Moeda from "./FormatarMoeda";
import "./index.css";
// import { useCart } from "./contexts/CartContext";
import { useContext } from "react";
import CartContext from "./contexts/CartContext";
import Cart from "./components/Cart";
import Header from "./HeaderChat";
import { Link } from "react-router-dom";

import HeaderImage from "./images/header-image.png";

// import CartContext from "./contexts/CartContext";

// const PRODUTOS = [
//   { id: 1, nome: "Tênis Corrida", preco: 349.9 },
//   { id: 2, nome: "Camiseta Algodão", preco: 79.9 },
//   { id: 3, nome: "Mochila Notebook", preco: 199.0 },
// ];

const Text = styled.div`
  display: flex;
  flex-direction: column;

  @media screen and (max-width: 800px) {
    display: flex;
    font-size: 16px;
    margin-top: 45px;
    height: auto;
  }
`;

const NavContainer = styled.div`
  display: flex;
  width: 100%;
  height: 450px;
  background: orange;
  flex-direction: column;
  color: white;

  @media screen and (max-width: 800px) {
    display: flex;
    width: 100%;
    height: 140px;
    background: orange;
    flex-direction: column;
    color: white;
  }
`;

const MobileDiv = styled.div`
  @media screen and (max-width: 800px) {
    display: flex;
    margin-bottom: 80px;
  }
`;

const ImagemB = styled.img`
  display: none;
  @media screen and (max-width: 800px) {
    margin-top: -115px;
    // width: 485;
    // height: 245px;
    /* margin-left: -350px; */
    // width: 52%;
    /* background: green; */
    margin-left: 182px;
    width: 135px;
    display: flex;
    padding-bottom: 10px;
  }
`;

const H2 = styled.p`
  font-size: 34px;
  font-weight: bold;
  margin-top: 1px;
  @media screen and (max-width: 800px) {
    font-size: 18px;
    /* display: flex;
    /* margin-top: 12px; */
    /* height: 770px;
    padding-left: 10px;
    margin-top: -20px; */
  }
`;

const VerLink = styled.span`
  @media screen and (max-width: 800px) {
    width: 500px;
  }
`;

const P = styled.p`
  font-size: 19px;
  width: 620px;
  margin-top: 30px;
  margin-left: 110px;
  @media screen and (max-width: 800px) {
    // margin-top: -30px;
    // width: 320px;
    // font-size: 17px;
    display: none;
  }
`;

const Card = styled.div`
  display: flex;
  /* width: 80%; */
  height: 500px;
  background: lightgray;
  /* background: #e07800; */
  /* background: #292f32; */

  align-items: center;
  /* justify-content: center; */
  flex-direction: column;
  margin-top: 20px;
  border-radius: 4px;
  color: black;
  border: 1px solid darkgrey;

  @media screen and (max-width: 750px) {
    display: flex;
    /* flex-direction: column; */
    width: 100%;
    height: 430px;
    padding-top: 33px;
    /* padding-bottom: 33px; */
  }
`;

const ContainerCards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  width: 80%;
  /* background: blue; */

  @media screen and (max-width: 750px) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`;

const ContainerGeral = styled.div`
  display: flex;
  width: 100vw;
  height: auto;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding-bottom: 200px;
  padding-top: 25px;
  /* background-image: linear-gradient(to bottom, #404040, gray); */
  /* background-image: linear-gradient(to bottom, #000066, darkblue, #0000b3); */
  background-image: linear-gradient(to bottom, #00004d, #000080);
  /* background-image: linear-gradient(to bottom, #000033, #000080); */

  @media screen and (max-width: 750px) {
    /* display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center; */
  }
`;

const BodyContainer = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  // background: "green",
  margin-left: 45px;
  flex-direction: column;

  @media screen and (max-width: 750px) {
    margin-left: 10px;
  }
`;

const ButtonOrange = styled.button`
  display: flex;
  cursor: pointer;
  width: 94%;
  height: 50px;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: orange;
  color: white;
  font-size: 16px;
  border-radius: 7px;
  margin-top: 60px;
  transition: ease all 0.7s;
  font-weight: bold;

  &:hover {
    background: #878181;
    margin-top: 80px;

    /* color: black; */
  }

  @media screen and (max-width: 750px) {
    height: 42px;
    font-size: 15px;
  }
`;

const ButtonBlue = styled.button`
  display: flex;
  cursor: pointer;
  width: 94%;
  height: 50px;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: blue;
  color: white;
  font-size: 16px;
  border-radius: 7px;
  margin-top: 10px;
  transition: ease all 0.7s;
  font-weight: bold;

  &:hover {
    background: green;
    color: lightgray;
  }

  @media screen and (max-width: 750px) {
    height: 42px;
    font-size: 15px;
  }
`;

const Imagem = styled.img`
  border-radius: 15px;
  margin-top: -6px;
  width: 250px;
  height: 200px;

  @media screen and (max-width: 750px) {
    margin-top: -45px;
    width: 220px;
    height: 300px;
  }
`;

const PFrase = styled.p`
  display: flex;
  padding: 20px;
  font-size: 28px;
  font-weight: bold;
  margin-left: 80px;
  margin-top: 30px;

  @media screen and (max-width: 750px) {
    display: flex;
    padding: 20px;
    font-size: 22px;
    font-weight: bold;
    margin-left: 0px;
    margin-top: 0px;
  }
`;

const VerContainer = styled.div`
  display: flex;
  margin-top: 68px;
  margin-left: 130px;
  /* background: blue; */

  @media screen and (max-width: 750px) {
    display: flex;
    margin-top: 8px;
    margin-left: 30px;
  }
`;

export function BuscaProdutos() {
  const [termo, setTermo] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  // const { totalItems } = useCart();
  // const { addToCart } = useCart();
  const { addToCart } = useContext(CartContext);

  const produtosFiltrados = useMemo(() => {
    const busca = termo.trim().toLowerCase();
    if (!busca) return products;

    return products.filter((produto) =>
      produto.name.toLowerCase().includes(busca),
    );
  }, [termo]);

  return (
    <div className="app">
      <Header onOpenCart={() => setCartOpen(true)} />
      <NavContainer>
        {/* <Text> */}
        <div>
          <PFrase>Veja nossos novos Produtos!</PFrase>
          <P>
            Com essa variedade de opções em produtos de tecnologia para
            celulares, notebooks, computadores você encontrará a melhor opção
            para sua demanda, em casa, no trabalho.
          </P>
        </div>
        {/* <P>
                Sucesso nem sempre tem a ver com a grandeza. Tem a ver com
                consistência. Trabalho duro consistente supera o sucesso. A
                grandeza virá.
              </P> */}
        {/* </Text> */}
        {/* <MobileDiv></MobileDiv> */}
        <VerContainer>
          <Link style={{}} to="/produtos" className="see-more-btn">
            <VerLink style={{ fontSize: "18px" }}>Ver Agora</VerLink>
            <FontAwesomeIcon icon={faChevronRight} />
          </Link>
          {/* <div className="right-side">
            <Imagem src={HeaderImage} alt="Products" />
          </div> */}
        </VerContainer>
      </NavContainer>

      {/* const {totalItems} = useCart(); return (
      <header className="header">
        <div className="container header-content">
          <a href="/" className="logo">
            <Store size={28} />
            <span>
              Shop<span className="highlight">Now</span>
            </span>
          </a>

          <nav>
            <a href="#inicio">Início</a>
            <a href="#produtos">Produtos</a>
          </nav>

          <button className="cart-button">
            <ShoppingCart size={22} />
            <span>Carrinho</span>
            <span className="cart-count">{totalItems}</span>
          </button>
        </div>
      </header>
      ); */}
      <div
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          flexDirection: "column",
          marginLeft: "-20px",
          marginTop: "20px",
        }}
      >
        <p style={{ marginLeft: "-74px" }}>Pesquisar Produtos</p>
        <input
          type="search"
          // style={{
          //   height: "36px",
          //   fontSize: "15px",
          //   width: "280px",
          //   marginLeft: "50px",
          //   borderRadius: "7px",
          //   padding: "10px",
          //   marginTop: "5px",
          // }}

          style={{
            height: "37px",
            width: "270px",
            borderRradius: "7px",
            padding: "15px",
            border: "none",
            borderBottom: " 1px solid #ccc",
            fontSize: "17px",
            background: "#f6f4f4",
            marginTop: "5px",
            marginLeft: "50px",
          }}
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Buscar produto por nome..."
        />
      </div>
      <BodyContainer>
        <h2 style={{ marginTop: "30px" }}>Produtos Selecionados</h2>
        <hr
          style={{
            width: "165px",
            color: "orange",
            background: "orange",
            marginTop: "5px",
          }}
        />
        <ContainerCards>
          {produtosFiltrados.length === 0 ? (
            <p style={{ marginTop: "28px" }}>Nenhum produto encontrado.</p>
          ) : (
            <>
              {produtosFiltrados.map((produto) => (
                // <span key={produto.id}>
                <>
                  {/* {produto.map((items) => { */}
                  <Card>
                    <Imagem src={produto.image} />
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyItems: "flex-start",
                        // alignItems: "center",
                        width: "100%",
                        height: "380px",
                        // background: "green",
                        paddingLeft: "10px",
                      }}
                    >
                      <h2 style={{ fontSize: "19px", marginTop: "20px" }}>
                        {produto.name}
                      </h2>
                      <div
                        style={{
                          marginTop: "9px",
                        }}
                      >
                        <RiStarSFill />
                        <RiStarSFill />
                        <RiStarSFill />
                        <RiStarSFill />
                        <RiStarSLine />
                      </div>

                      <p
                        style={{
                          width: "80%",
                          // textIndent: "18px",
                          textAlign: "justify",
                          marginTop: "9px",
                          fontWeight: "bold",
                        }}
                      >
                        {Moeda.formatar(produto.price)}
                      </p>
                    </div>
                    <button
                      style={{
                        display: "flex",
                        width: "300px",
                        justifyContent: "center",
                        fontSize: "15px",
                        height: "60px",
                        padding: "12px",

                        alignItems: "center",
                        // marginTop: "150px",
                      }}
                      className="add-button"
                      onClick={() => addToCart(produto)}
                      aria-label={`Adicionar ${produto.name} ao carrinho`}
                    >
                      {/* <ShoppingCart size={19} /> */}
                      Adicionar ao Carrinho
                    </button>
                    {/* <ButtonOrange onClick={() => alert("Botão Clicado!")}>
                      Comprar Agora
                    </ButtonOrange>
                    <ButtonBlue onClick={() => alert("Botão Clicado!")}>
                      Adicionar ao Carrinho
                    </ButtonBlue> */}
                  </Card>
                </>
              ))}
            </>
          )}
        </ContainerCards>
      </BodyContainer>
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
