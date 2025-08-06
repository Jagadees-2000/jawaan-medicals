import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import productsData from '../../data/products';
import CheckoutModal from '../Checkout/CheckoutModal';
import './ProductCard.css';

const ProductCard = ({ productId, addToCart }) => {
  const [product, setProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const foundProduct = productsData.find(p => p.id === productId);
    setProduct(foundProduct);
  }, [productId]);

  if (!product) {
    return <div className="product-card loading">Loading...</div>;
  }

  const discountAmount = Math.round(product.price * (product.offer.discount / 100));
  const finalPrice = product.price - discountAmount;

  const handleCardClick = () => {
    // Scroll to top before navigating
    window.scrollTo(0, 0);
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent the card click event from firing
    addToCart(product);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation(); // Prevent the card click event from firing
    setShowCheckout(true);
  };

  const closeCheckout = () => {
    setShowCheckout(false);
  };

  return (
    <>
      <div className="product-card" onClick={handleCardClick}>
        <div className="product-image-container">
          {product.image ? (
            <img src={product.image} alt={product.name} className="product-image" />
          ) : (
            <div className="product-image-placeholder">
              <i className="fas fa-image"></i>
              <span>No Image Available</span>
            </div>
          )}
          {product.offer && (
            <div className="offer-badge">
              {product.offer.discount}% OFF
            </div>
          )}
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-price">
            <span className="final-price">₹{finalPrice}</span>
            {product.offer && (
              <span className="original-price">₹{product.price}</span>
            )}
            {product.offer && (
              <span className="discount-info">Save ₹{discountAmount} with {product.offer.code}</span>
            )}
            <span className="gst-info">+GST applicable</span>
          </div>
          <div className="product-delivery">
            <i className="fas fa-truck"></i>
            <span>Delivery by {product.delivery}</span>
          </div>
          <div className="product-buttons">
            <button 
              className="btn-small add-to-cart-btn" 
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <button 
              className="btn-small buy-now-btn" 
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
      
      {showCheckout && (
        <CheckoutModal 
          isOpen={showCheckout}
          onClose={closeCheckout}
          product={product}
          quantity={1}
          addToCart={addToCart}
        />
      )}
    </>
  );
};

export default ProductCard;