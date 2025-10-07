import React from 'react';
import './ProductCard.css'; // se quiser CSS separado

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <strong>R$ {product.price.toFixed(2)}</strong>
    </div>
  );
}

export default ProductCard;
