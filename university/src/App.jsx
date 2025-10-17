import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "KL T-Shirt",
      price: "₹499",
      shortDesc: "Comfortable cotton T-shirt",
      fullDesc:
        "This KL University T-shirt is made from 100% soft cotton. Perfect for casual wear and campus events.",
    },
    {
      id: 2,
      name: "KL Mug",
      price: "₹299",
      shortDesc: "Ceramic mug with KL logo",
      fullDesc:
        "Start your day with a hot coffee in this stylish ceramic mug featuring the KL University logo.",
    },
    {
      id: 3,
      name: "KL Notebook",
      price: "₹199",
      shortDesc: "Spiral-bound KL notebook",
      fullDesc:
        "High-quality notebook with KL University branding. Ideal for students for note-taking.",
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  const openPopup = (product) => {
    setSelectedProduct(product);
  };

  const closePopup = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="App">
      <h1>KL University Store</h1>
      <div className="product-list">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => openPopup(product)}
          >
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup">
          <div className="popup-content">
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
            <button onClick={closePopup}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
