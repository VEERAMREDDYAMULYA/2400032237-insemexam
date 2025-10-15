import React, { useState } from 'react';
import './App.css';

function App() {
  const products = [
    { 
      id: 1,
      name: 'KL Hoodie',
      price: 50,
      shortDescription: 'It is a stylish KL-branded hoodie.',
      image: 'hoodie.jpg',
      extendedDescription: 'This premium cotton blend hoodie features the KL University logo on the front.'
    },
    { 
      id: 2,
      name: 'University Mug',
      price: 10,
      shortDescription: 'Ceramic mug with the university crest.',
      image: 'mug.jpg',
      extendedDescription: 'Enjoy your beverages with this elegant KL University ceramic mug.'
    },
    { 
      id: 3,
      name: 'KL T-Shirt',
      price: 20,
      shortDescription: 'Comfortable cotton T-shirt with KL logo.',
      image: 'tshirt.jpg',
      extendedDescription: 'Made from high-quality cotton with a stylish KL University print.'
    }
  ];

  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsPopupVisible(true);
  };

  const handleClosePopup = () => {
    setIsPopupVisible(false);
    setSelectedProduct(null);
  };

  return (
    <div className="online-store">
      <header className="store-header">
        <h1>KL UNIVERSITY ONLINE STORE</h1>
      </header>
<h2><p> Available products are: </p></h2>
      <div className="product-list-container">
        {products.map(product => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => handleProductClick(product)}
          >
            <img src={product.image} alt={product.name} className="product-thumb" />
            <h3>{product.name}</h3>
            <p className="price">Price: ${product.price.toFixed(2)}</p>
            <p>{product.shortDescription}</p>
          </div>
        ))}
      </div>

      {isPopupVisible && selectedProduct && (
        <div className="popup-overlay">
          <div className="product-popup">
            <button className="close-button" onClick={handleClosePopup}>
              &times;
            </button>
            <h2>{selectedProduct.name}</h2>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="product-image"
            />
            <p className="product-price">Price: ${selectedProduct.price.toFixed(2)}</p>
            <div className="extended-details">
              <h4>Details:</h4>
              <p>{selectedProduct.extendedDescription}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;