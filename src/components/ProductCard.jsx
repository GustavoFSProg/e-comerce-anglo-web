import { ShoppingCart, Store } from "lucide-react";
import { useCart } from "../context/CartContext";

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

export function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <span className="category">{product.category}</span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-footer">
          <strong>
            {product.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </strong>

          <button
            className="add-button"
            onClick={() => addToCart(product)}
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <ShoppingCart size={19} />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}
