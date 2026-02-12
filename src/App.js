import React, { useState } from "react";

import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {

  const [cartCount, setCartCount] = useState(0);
  const handleAddToCart = () => {
  setCartCount(cartCount + 1);
  setAnimateCart(true);
  setTimeout(() => setAnimateCart(false), 300);
};
  

  const [animateCart, setAnimateCart] = useState(false);
  <p>Discover the latest tech at unbeatable prices.</p>


  const products = [
    {
      id: 1,
      name: "iPhone 15",
      description: "Latest Apple smartphone",
      price: "79999",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      inStock: true
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      description: "Powerful Android flagship",
      price: "74999",
      image: "https://images.unsplash.com/photo-1580910051074-3eb694886505",
      inStock: true
    },
    {
      id: 3,
      name: "Wireless Headphones",
      description: "Noise cancelling headphones",
      price: "4999",
      image: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b",
      inStock: false
    }
  ];

  return (
   <div className="container">


      <h1>Product Card App</h1>
      <h2 className={`cart ${animateCart ? "bump" : ""}`}>
  🛒 Cart: {cartCount}
</h2>
    


      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            image={product.image}
            inStock={product.inStock}
            addToCart={handleAddToCart}

          />
        ))}
      </div>
    </div>
  );
}

export default App;
