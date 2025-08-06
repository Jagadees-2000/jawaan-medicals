import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productsData from '../data/products';
import CheckoutModal from '../components/Checkout/CheckoutModal';
import './ProductDetailPage.css';

const ProductDetailPage = ({ addToCart, toggleCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [comment, setComment] = useState('');
  const [email, setEmail] = useState('');
  const [comments, setComments] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTimeSlot, setDeliveryTimeSlot] = useState('10AM-6PM');

  useEffect(() => {
    const productId = parseInt(id);
    const foundProduct = productsData.find(p => p.id === productId);
    
    if (foundProduct) {
      setProduct(foundProduct);
      // Scroll to top when product details page loads
      window.scrollTo(0, 0);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!product) return;
    
    addToCart(product, quantity);
  };

  const buyNow = () => {
    setShowCheckout(true);
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    
    if (!comment.trim() || !email.trim()) {
      alert('Please enter both comment and email');
      return;
    }
    
    const newComment = {
      id: comments.length + 1,
      text: comment,
      email,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setComments([...comments, newComment]);
    setComment('');
    setEmail('');
  };

  const handleThumbnailClick = (index) => {
    setSelectedImageIndex(index);
  };

  const closeCheckout = () => {
    setShowCheckout(false);
  };

  const handleSimilarProductClick = (productId) => {
    // Scroll to top before navigating
    window.scrollTo(0, 0);
    navigate(`/product/${productId}`);
  };

  const formatDeliveryDate = (deliveryInfo) => {
    const [minDays, maxDays] = deliveryInfo.split('-').map(d => parseInt(d));
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + minDays);
    
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + maxDays);
    
    return {
      min: minDate.toLocaleDateString('en-GB'), // dd/mm/yyyy format
      max: maxDate.toLocaleDateString('en-GB')
    };
  };

  if (!product) {
    return <div className="container">Loading...</div>;
  }

  const discountAmount = Math.round(product.price * (product.offer.discount / 100));
  const finalPrice = product.price - discountAmount;
  const totalPriceWithGST = finalPrice * quantity;

  // Get similar products (excluding current product)
  const similarProducts = productsData
    .filter(p => p.id !== product.id)
    .slice(0, 3);

  const deliveryInfo = formatDeliveryDate(product.delivery);

  return (
    <div className="product-detail-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/products')}>
          <i className="fas fa-arrow-left"></i> Back to Products
        </button>
        
        <div className="product-detail-container">
          <div className="product-image-gallery">
            <div className="main-image-container">
              {product.gallery && product.gallery[selectedImageIndex] ? (
                <img 
                  src={product.gallery[selectedImageIndex]} 
                  alt={`${product.name} view ${selectedImageIndex + 1}`} 
                  className="main-product-image" 
                />
              ) : (
                <div className="product-image-placeholder">
                  <i className="fas fa-image"></i>
                  <span>No Image Available</span>
                </div>
              )}
            </div>
            
            <div className="thumbnail-container">
              {product.gallery && product.gallery.map((image, index) => (
                <div 
                  key={index} 
                  className={`thumbnail ${selectedImageIndex === index ? 'active' : ''}`}
                  onClick={() => handleThumbnailClick(index)}
                >
                  {image ? (
                    <img src={image} alt={`${product.name} view ${index + 1}`} />
                  ) : (
                    <div className="thumbnail-placeholder">
                      <i className="fas fa-image"></i>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="product-info-container">
            <h1 className="product-name">{product.name}</h1>
            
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
              <span>Delivery by {deliveryInfo.min} to {deliveryInfo.max}</span>
            </div>
            
            <div className="product-details">
              <h3>Product Details</h3>
              <p>{product.description}</p>
              <p>This high-quality medical equipment is designed for durability and ease of use. It meets all industry standards and comes with a manufacturer's warranty.</p>
            </div>
            
            <div className="product-instructions">
              <h3>Instructions</h3>
              <ul>
                <li>Read the user manual carefully before use</li>
                <li>Keep away from water and moisture</li>
                <li>Clean regularly with a soft, dry cloth</li>
                <li>Store in a cool, dry place</li>
                <li>Consult a healthcare professional for proper usage</li>
              </ul>
            </div>
            
            <div className="delivery-options">
              <h3>Delivery Options</h3>
              <div className="delivery-form">
                <div className="form-group">
                  <label>Delivery Date:</label>
                  <select 
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                  >
                    <option value="">Select delivery date</option>
                    <option value={deliveryInfo.min}>{deliveryInfo.min}</option>
                    <option value={deliveryInfo.max}>{deliveryInfo.max}</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Delivery Time:</label>
                  <select 
                    value={deliveryTimeSlot}
                    onChange={(e) => setDeliveryTimeSlot(e.target.value)}
                  >
                    <option value="10AM-6PM">10AM to 6PM</option>
                    <option value="9AM-12PM">9AM to 12PM</option>
                    <option value="12PM-3PM">12PM to 3PM</option>
                    <option value="3PM-6PM">3PM to 6PM</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="purchase-section">
              <div className="quantity-selector">
                <button className="quantity-btn" onClick={decreaseQuantity}>
                  <i className="fas fa-minus"></i>
                </button>
                <span className="quantity">{quantity}</span>
                <button className="quantity-btn" onClick={increaseQuantity}>
                  <i className="fas fa-plus"></i>
                </button>
              </div>
              
              <div className="total-price">
                Total: ₹{totalPriceWithGST}
              </div>
              
              <div className="action-buttons">
                <button className="btn add-to-cart-btn" onClick={handleAddToCart}>
                  Add to Cart
                </button>
                <button className="btn buy-now-btn" onClick={buyNow}>
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="comments-section">
          <h2>Customer Reviews</h2>
          
          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input 
                type="email" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="comment">Comment:</label>
              <textarea 
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review here..."
                rows="4"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn submit-comment-btn">Submit Review</button>
          </form>
          
          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="no-comments">No reviews yet. Be the first to review this product!</p>
            ) : (
              comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-header">
                    <span className="comment-email">{comment.email}</span>
                    <span className="comment-date">{comment.date} at {comment.time}</span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
        
        <div className="similar-products-section">
          <h2>Similar Products</h2>
          <div className="similar-products-grid">
            {similarProducts.map(product => (
              <div key={product.id} className="similar-product-card" onClick={() => handleSimilarProductClick(product.id)}>
                <div className="similar-product-image">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <div className="product-image-placeholder">
                      <i className="fas fa-image"></i>
                    </div>
                  )}
                </div>
                <div className="similar-product-info">
                  <h3 className="similar-product-name">{product.name}</h3>
                  <div className="similar-product-price">₹{Math.round(product.price * (1 - (product.offer.discount / 100)))}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {showCheckout && (
        <CheckoutModal 
          isOpen={showCheckout}
          onClose={closeCheckout}
          product={product}
          quantity={quantity}
          addToCart={addToCart}
        />
      )}
    </div>
  );
};

export default ProductDetailPage;