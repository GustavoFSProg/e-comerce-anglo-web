import { ShoppingCart, Store } from "lucide-react";
import { useCart } from "./contexts/CartContext";
import { products } from "./db.json";

export default function Header({ onOpenCart }) {
  const { totalItems } = useCart();

  return (
    <header className="header">
      <div className="container header-content">
        <h1 style={{ marginLeft: "8px", fontSize: "22px" }} className="logo">
          <span style={{ color: "orange" }}>TECH</span>
          <span style={{ marginLeft: "-7px" }}>STORE</span>
        </h1>
        <div className="inner-content">
          <div className="ul">
            <span onClick={() => alert("Clicou em Home!")}>Home</span>

            <span onClick={() => alert("Clicou em Produtos!")}>Produtos</span>
            <span onClick={() => alert("Clicou em Sobre!")}>Sobre</span>
            <span onClick={() => alert("Clicou em Contatos!")}>Contatos</span>
            <span onClick={() => alert("Clicou em Conta!")}>Conta</span>
          </div>
        </div>

        <button className="cart-button" onClick={onOpenCart}>
          <ShoppingCart size={22} />
          <span>Carrinho</span>
          <span className="cart-count">{totalItems}</span>
        </button>
      </div>
    </header>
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
