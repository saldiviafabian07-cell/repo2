import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { formatPrice } from '../data.js';

export default function ProductCard({ product, onAdd }) {
  const [size, setSize] = useState(product.sizes[0]);

  return (
    <article className="product-card reveal">
      <div className="product-visual">
        <img src={product.image} alt={`Producto oficial: ${product.name}`} loading="lazy" />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="price">{formatPrice(product.price)}</p>
        <label>
          <span>Talla</span>
          <select value={size} onChange={(event) => setSize(event.target.value)}>
            {product.sizes.map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-primary" type="button" onClick={() => onAdd(product, size)}>
          <ShoppingCart size={17} aria-hidden="true" />
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}
