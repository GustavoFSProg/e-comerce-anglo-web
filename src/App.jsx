import styled from "styled-components";
import { Link } from "react-router-dom";
import { products } from "./db.json";
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import imagem from "../src/images/01.jpg";
import { RiStarSLine } from "react-icons/ri";
import { RiStarSFill } from "react-icons/ri";
import Moeda from "./FormatarMoeda";
import Footer from "./components/Footer/Footer";
import FiltrarProdutos from "./FiltrarProdutos";
import { BuscaProdutos } from "./PesquisarGoogleProdutos";
// import Header from "./HeaderChat";
import "./style.css";
import Cart from "./components/Cart";
import Header from "./HeaderChat";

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
    height: 465px;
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
`;

const Imagem = styled.img`
  border-radius: 15px;
  margin-top: -6px;
  width: 250px;
  height: 200px;

  @media screen and (max-width: 750px) {
    margin-top: -45px;
    width: 220px;
    height: 180px;
  }
`;

function App() {
  return (
    <>
      <div className="app">
        {/* <Navbar /> */}
        {/* <Cart /> */}
        {/* <Header /> */}

        <BuscaProdutos />
        {/* {products.map((items) => {
              return (
                <Card>
                  <Imagem src={items.image} />
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyItems: "flex-start",
                      // alignItems: "center",
                      width: "100%",
                      height: "auto",
                      // background: "green",
                      paddingLeft: "10px",
                    }}
                  >
                    <h2 style={{ fontSize: "19px", marginTop: "20px" }}>
                      {items.name}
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
                      {Moeda.formatar(items.price)}
                    </p>
                  </div>
                  <ButtonOrange onClick={() => alert("Botão Clicado!")}>
                    Comprar Agora
                  </ButtonOrange>
                  <ButtonBlue onClick={() => alert("Botão Clicado!")}>
                    Adicionar ao Carrinho
                  </ButtonBlue>
                </Card>
              );
            })} */}

        <br />
        <br />
        <br />
        <Footer />
      </div>
    </>
  );
}

export default App;
