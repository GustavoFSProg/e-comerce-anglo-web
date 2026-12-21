import styled from "styled-components";
import { products } from "../db.json";
import Cart from "../components/Cart";
import Header from "../HeaderChat";
import { useContext, useState } from "react";
import CartContext from "../contexts/CartContext";

const Card = styled.div`
  display: flex;
  width: 80%;
  height: 100vh;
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

const Imagem = styled.img`
  border-radius: 15px;
  margin-top: -6px;
  /* width: 250px; */
  /* height: 200px; */

  @media screen and (max-width: 750px) {
    margin-top: -45px;
    width: 300px;
    height: 300px;
  }
`;

function Profile() {
  const [cartOpen, setCartOpen] = useState(false);
  const { addToCart } = useContext(CartContext);

  return (
    <>
      <Header onOpenCart={() => setCartOpen(true)} />
      <div style={{ display: "flex", widht: "100%", justifyContent: "center" }}>
        {/* {products.map((produto, index) => { */}
        {/* <>
          {products[0].id === 1 ? (
            <>
              <p>ACHOU!</p>
            </>
          ) : (
            <p>Não Achou</p>
          )}
        </> */}
        {/* })} */}
        <Card>
          <Imagem src={products[0].image} alt={products[0].name} />
          <h2>{products[0].name}</h2>
          <h3 style={{ color: "blue", marginTop: "10px" }}>
            R$ {products[0].price}
          </h3>

          <button
            style={{
              display: "flex",
              width: "300px",
              justifyContent: "center",
              fontSize: "15px",
              height: "60px",
              padding: "12px",

              alignItems: "center",
              marginTop: "70px",
            }}
            className="add-button"
            onClick={() => addToCart(products[0])}
            aria-label={`Adicionar ${products[0].name} ao carrinho`}
          >
            Adicionar ao Carrinho
          </button>
        </Card>
        <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </>
  );
}

export default Profile;
