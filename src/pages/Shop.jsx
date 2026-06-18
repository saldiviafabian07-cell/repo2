import { useMemo, useState } from 'react';
import { CreditCard, Landmark, WalletCards, X } from 'lucide-react';
import Cart from '../components/Cart.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { formatPrice, paymentMethods, products } from '../data.js';

const methodIcons = {
  'Tarjeta crédito/débito': CreditCard,
  WebPay: WalletCards,
  Transferencia: Landmark,
  'Mercado Pago': WalletCards,
};

function PaymentModal({ total, onClose, onSuccess }) {
  const [method, setMethod] = useState(paymentMethods[0]);

  function handleSubmit(event) {
    event.preventDefault();
    onSuccess();
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="payment-title">
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Cerrar pago">
          <X size={20} aria-hidden="true" />
        </button>
        <p className="eyebrow">Pago simulado</p>
        <h2 id="payment-title">Finalizar compra</h2>
        <p className="modal-total">Total: {formatPrice(total)}</p>

        <form className="payment-form" onSubmit={handleSubmit}>
          <label>
            <span>Nombre</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            <span>Correo</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>Dirección</span>
            <input name="address" type="text" autoComplete="street-address" required />
          </label>

          <fieldset>
            <legend>Método de pago</legend>
            <div className="payment-methods">
              {paymentMethods.map((option) => {
                const Icon = methodIcons[option];
                return (
                  <label className="payment-method" key={option}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option}
                      checked={method === option}
                      onChange={() => setMethod(option)}
                    />
                    <Icon size={18} aria-hidden="true" />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <button className="btn btn-primary full" type="submit">
            Confirmar compra
          </button>
        </form>
      </section>
    </div>
  );
}

export default function Shop() {
  const [cart, setCart] = useState([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  function addToCart(product, size) {
    setIsComplete(false);
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id && item.size === size);
      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, size, quantity: 1 }];
    });
  }

  function increase(itemToUpdate) {
    setCart((current) =>
      current.map((item) =>
        item.id === itemToUpdate.id && item.size === itemToUpdate.size
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decrease(itemToUpdate) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === itemToUpdate.id && item.size === itemToUpdate.size
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function remove(itemToRemove) {
    setCart((current) =>
      current.filter((item) => !(item.id === itemToRemove.id && item.size === itemToRemove.size)),
    );
  }

  function completePurchase() {
    setIsCheckoutOpen(false);
    setCart([]);
    setIsComplete(true);
  }

  return (
    <section className="page-shell shop-page" aria-labelledby="shop-title">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">Tienda oficial</p>
          <h1 id="shop-title">Colección Deportes Puerto Montt</h1>
          <p>Camisetas, abrigo y accesorios para vivir el club dentro y fuera del Chinquihue.</p>
        </div>

        {isComplete && (
          <div className="success-message" role="status">
            Compra confirmada. Recibirás el detalle en tu correo.
          </div>
        )}

        <div className="shop-layout">
          <div className="product-grid" aria-label="Productos oficiales">
            {products.map((product) => (
              <ProductCard product={product} key={product.id} onAdd={addToCart} />
            ))}
          </div>

          <Cart
            items={cart}
            total={total}
            onIncrease={increase}
            onDecrease={decrease}
            onRemove={remove}
            onCheckout={() => setIsCheckoutOpen(true)}
          />
        </div>
      </div>

      {isCheckoutOpen && (
        <PaymentModal total={total} onClose={() => setIsCheckoutOpen(false)} onSuccess={completePurchase} />
      )}
    </section>
  );
}
