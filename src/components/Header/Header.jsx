import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import HeaderImage from "../../images/header-image.png";

import { Link } from "react-router-dom";

import "./Header.css";

import styled from "styled-components";

const Text = styled.div`
  @media screen and (max-width: 800px) {
    display: none;
  }
`;

const MobileDiv = styled.div`
  @media screen and (max-width: 800px) {
    display: flex;
    margin-bottom: 80px;
  }
`;

const Imagem = styled.img`
  /* width: 52%; */
  /* background: green; */

  @media screen and (max-width: 800px) {
    margin-top: 100px;
    width: 500px;
    /* margin-left: -350px; */
  }
`;

function Header() {
  return (
    <>
      <div className="container">
        <h1>Bem-vindo à Nossa Loja</h1>
        <br />
        <br />
        <p>Encontre os melhores produtos com os melhores preços!</p>
      </div>
      <header>
        <div className="inner-content">
          <div className="left-side">
            <Text>
              <h2>Dê Um Novo Estilo ao Seu Trabalho!</h2>
              <p>
                Sucesso nem sempre tem a ver com a grandeza. Tem a ver com
                consistência. Trabalho duro consistente supera o sucesso. A
                grandeza virá.
              </p>
            </Text>
            <MobileDiv></MobileDiv>

            <Link to="/produtos" className="see-more-btn">
              <span>Ver Agora</span>
              <FontAwesomeIcon icon={faChevronRight} />
            </Link>
          </div>
          {/* <MobileDiv></MobileDiv> */}

          <div className="right-side">
            <Imagem src={HeaderImage} alt="Products" />
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
