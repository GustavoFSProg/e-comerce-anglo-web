import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import HeaderImage from "../../images/header-image.png";

import { Link } from "react-router-dom";

import "./Header.css";

function Header() {
  return (
    <>
      <header>
        <div className="inner-content">
          <div className="left-side">
            <h2>Dê Um Novo Estilo ao Seu Trabalho!</h2>
            <p>
              Sucesso nem sempre tem a ver com a grandeza. Tem a ver com
              consistência. Trabalho duro consistente supera o sucesso. A
              grandeza virá.
            </p>

            <Link to="/produtos" className="see-more-btn">
              <span>Ver Agora</span>
              <FontAwesomeIcon icon={faChevronRight} />
            </Link>
          </div>
          <div className="right-side">
            <img src={HeaderImage} alt="Products" />
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
