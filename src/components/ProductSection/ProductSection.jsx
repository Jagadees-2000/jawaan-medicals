import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import './ProductSection.css';

const ProductSection = ({ addToCart }) => {
  const navigate = useNavigate();

  const viewAllProducts = () => {
    navigate('/products');
  };

  const viewProductDetails = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <section className="section product-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Medical Equipment</h2>
          <button className="btn view-all-btn" onClick={viewAllProducts}>
            View All Products
          </button>
        </div>
        
        <div className="products-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductCard 
              key={index} 
              productId={index + 1} 
              addToCart={addToCart}
              viewDetails={() => viewProductDetails(index + 1)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;