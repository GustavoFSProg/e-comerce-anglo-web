import { ShoppingCart, Store } from "lucide-react";
import { useCart } from "./contexts/CartContext";
import { products } from "./db.json";

export default function Header({ onOpenCart }) {
  const { totalItems } = useCart();

  return (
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
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}
