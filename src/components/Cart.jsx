import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "../contexts/CartContext";

const formatPrice = (value) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

export default function Cart({ isOpen, onClose }) {
  // export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } =
    useCart();

  if (!isOpen) return null;

  function checkout() {
    if (!cart.length) return;

    const message = cart
      .map(
        (item) =>
          `${item.name} - ${item.quantity}x - ${formatPrice(item.price * item.quantity)}`,
      )
      .join("\n");

    const text = `Olá! Gostaria de fazer este pedido:\n\n${message}\n\nTotal: ${formatPrice(totalPrice)}`;

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Meu carrinho</h2>
          <button onClick={onClose} aria-label="Fechar carrinho">
            <X />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <span>🛒</span>
              <h3>Seu carrinho está vazio</h3>
              <p>Adicione produtos para continuar.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <strong>{formatPrice(item.price)}</strong>

                  <div className="quantity">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label="Diminuir quantidade"
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label="Aumentar quantidade"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remover ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="total">
              <span>Total:</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>

            <button
              className="checkout-button"
              onClick={() => alert("Pedido Finalizado!")}
            >
              Finalizar pedido
            </button>

            <button className="clear-button" onClick={clearCart}>
              Limpar carrinho
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
