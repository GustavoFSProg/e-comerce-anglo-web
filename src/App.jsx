import styled from "styled-components";
import { Link } from "react-router-dom";
import { products } from "./db.json";
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import Header from "./components/Header/Header";
import imagem from "../src/images/01.jpg";
import { RiStarSLine } from "react-icons/ri";
import Moeda from "./FormatarMoeda";

const Card = styled.div`
  display: flex;
  /* width: 80%; */
  height: 550px;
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
    height: auto;
    padding-top: 33px;
    padding-bottom: 33px;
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

function App() {
  return (
    <>
      <div className="app">
        <Navbar />
        <Header />
        <BodyContainer>
          <h2 style={{ marginTop: "30px" }}>Produtos Selecionados</h2>
          <hr style={{ width: "140px", color: "orange", marginTop: "5px" }} />
          <ContainerCards>
            {products.map((items) => {
              return (
                <Card>
                  {/* <buttom
                    style={{ cursor: "pointer", width: "100px" }}
                    // onClick={() => goToProfile(items.id)}
                  > */}

                  <img
                    src={items.image}
                    style={{ borderRadius: "15px", marginTop: "20px" }}
                    width="250"
                    height="200"
                  />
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
                    <h2 style={{ fontSize: "22px", marginTop: "20px" }}>
                      {items.name}
                    </h2>
                    <div
                      style={{
                        marginTop: "9px",
                      }}
                    >
                      <RiStarSLine />
                      <RiStarSLine />
                      <RiStarSLine />
                      <RiStarSLine />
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
                    {/* </buttom> */}
                  </div>
                </Card>
              );
            })}
          </ContainerCards>
        </BodyContainer>
      </div>
    </>
  );
}

export default App;
