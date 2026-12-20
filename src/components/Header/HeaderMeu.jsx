import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import HeaderImage from "../../images/header-image.png";

import { Link } from "react-router-dom";

import "./Header.css";

import styled from "styled-components";

const Text = styled.div`
  display: flex;
  flex-direction: column;

  @media screen and (max-width: 800px) {
    display: flex;
    font-size: 16px;
    margin-top: 45px;
  }
`;

const MobileDiv = styled.div`
  @media screen and (max-width: 800px) {
    display: flex;
    margin-bottom: 80px;
  }
`;

const Imagem = styled.img`
  width: 52%;
  /* background: green; */
  margin-left: 5rem;
  @media screen and (max-width: 800px) {
    // margin-top: 100px;
    // width: 485;
    // height: 245px;
    /* margin-left: -350px; */
    display: none;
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
  @media screen and (max-width: 800px) {
    font-size: 24px;
    margin-top: 12px;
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
  @media screen and (max-width: 800px) {
    // margin-top: -30px;
    // width: 320px;
    // font-size: 17px;
    display: none;
  }
`;

function HeaderMeu() {
  return (
    <>
      {/* <div className="container">
        <h1>Bem-vindo à Nossa Loja</h1>
        <br />
        <br />
        <p>Encontre os melhores produtos com os melhores preços!</p> */}
      {/* </div> */}
      <header>
        <div className="inner-content">
          <div className="left-side">
            <Text>
              <H2>Veja nossos novos Produtos!</H2>
              <P>
                Com essa variedade de opções em produtos de tecnologia para
                celulares, notebooks, computadores você encontrará a melhor
                opção para sua demanda, em casa, no trabalho.
              </P>
              {/* <P>
                Sucesso nem sempre tem a ver com a grandeza. Tem a ver com
                consistência. Trabalho duro consistente supera o sucesso. A
                grandeza virá.
              </P> */}
            </Text>
            <MobileDiv></MobileDiv>

            <Link to="/produtos" className="see-more-btn">
              <VerLink>Ver Agora</VerLink>
              <FontAwesomeIcon icon={faChevronRight} />
            </Link>
          </div>
          {/* <MobileDiv></MobileDiv> */}

          <div className="right-side">
            <Imagem src={HeaderImage} alt="Products" />
          </div>
        </div>
        <ImagemB src={HeaderImage} alt="Products" />
      </header>
    </>
  );
}

export default HeaderMeu;
