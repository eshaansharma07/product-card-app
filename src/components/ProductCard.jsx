import React from "react";
import "./ProductCard.css";

function ProductCard({ name, description, price, image, inStock, addToCart }) {

  return (
    <div className="card">
      <img src={image} alt={name} className="card-image" />

      <div className="card-body">
        <h2>{name}</h2>
        <p>{description}</p>
        <h3>₹{price}</h3>

        <p className={inStock ? "stock-in" : "stock-out"}>
          {inStock ? "In Stock" : "Out of Stock"}
        </p>

        <button disabled={!inStock} onClick={addToCart}>
  {inStock ? "Buy Now" : "Unavailable"}
</button>

      </div>
    </div>
  );
}

export default ProductCard;
