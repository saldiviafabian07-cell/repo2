import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '../data.js';

export default function Cart({ items, total, onIncrease, onDecrease, onRemove, onCheckout }) {
  return (
    <aside className="cart-panel" aria-label="Carrito de compras">
      <div className="cart-header">
        <h2>Carrito</h2>
        <span>{items.length} productos</span>
      </div>

      {items.length === 0 ? (
        <p className="empty-cart">Tu carrito está vacío.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <li key={`${item.id}-${item.size}`}>
              <div>
                <strong>{item.name}</strong>
                <span>Talla {item.size}</span>
                <span>{formatPrice(item.price)}</span>
              </div>
              <div className="quantity-control" aria-label={`Cantidad de ${item.name}`}>
                <button type="button" onClick={() => onDecrease(item)} aria-label="Restar una unidad">
                  <Minus size={15} aria-hidden="true" />
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => onIncrease(item)} aria-label="Sumar una unidad">
                  <Plus size={15} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => onRemove(item)} aria-label="Eliminar producto">
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-total">
        <span>Total</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <button className="btn btn-primary full" type="button" disabled={!items.length} onClick={onCheckout}>
        Confirmar compra
      </button>
    </aside>
  );
}
