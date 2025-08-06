import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import productsData from '../data/products';
import ProductCard from '../components/ProductSection/ProductCard';
import './ProductsPage.css';

const ProductsPage = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Ensure all products have an image property
    const processedProducts = productsData.map(product => ({
      ...product,
      image: product.image || null
    }));
    
    setProducts(processedProducts);
    setFilteredProducts(processedProducts);
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  const viewProductDetails = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1 className="page-title">Medical Equipment</h1>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
        
        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <p>No products found matching your search.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                productId={product.id} 
                addToCart={addToCart}
                viewDetails={() => viewProductDetails(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;