/*import React, { useState } from 'react';*/
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import useLocalStorage from '../../hooks/useLocalStorage';
import CheckoutModal from '../Checkout/CheckoutModal';
import './Cart.css';

const Cart = ({ isOpen, toggleCart, cartItems, updateQuantity, removeFromCart, clearCart }) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const navigate = useNavigate();
  
  // Constants for additional charges
  const GST_RATE = 0.18; // 18% GST
  const DELIVERY_CHARGE = 50; // Fixed delivery charge
  const PACKING_CHARGE = 20; // Fixed packing charge
  
  // Calculate subtotal
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  // Calculate GST amount
  const gstAmount = subtotal * GST_RATE;
  
  // Calculate total
  const total = subtotal + gstAmount + DELIVERY_CHARGE + PACKING_CHARGE;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      return;
    }
    
    if (cartItems.length === 1) {
      // If there's only one product, use the existing checkout modal
      setShowCheckout(true);
    } else {
      // If there are multiple products, navigate to a multi-product checkout page
      // For now, we'll still use the modal but with modifications
      setShowCheckout(true);
    }
  };

  const closeCheckout = () => {
    setShowCheckout(false);
  };

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={toggleCart}></div>}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart" onClick={toggleCart}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <i className="fas fa-shopping-cart"></i>
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <div className="item-price">₹{item.price}</div>
                    <div className="item-quantity">
                      <button 
                        className="quantity-btn" 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <i className="fas fa-minus"></i>
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn" 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <i className="fas fa-plus"></i>
                      </button>
                    </div>
                  </div>
                  <button className="remove-item" onClick={() => removeFromCart(item.id)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>GST (18%)</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charge</span>
                <span>₹{DELIVERY_CHARGE.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Packing Charge</span>
                <span>₹{PACKING_CHARGE.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="cart-actions">
              <button className="btn checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
              <button className="btn btn-outline clear-cart-btn" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
      
      {/* Multi-product checkout modal */}
      {showCheckout && (
        <MultiProductCheckoutModal 
          isOpen={showCheckout}
          onClose={closeCheckout}
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
        />
      )}
    </>
  );
};

// Multi-product checkout modal component
const MultiProductCheckoutModal = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  updateQuantity, 
  removeFromCart, 
  clearCart 
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [addresses, setAddresses] = useLocalStorage('addresses', []);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    nameOnCard: '',
    expiry: '',
    cvv: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState({});
  const [user] = useLocalStorage('user', null);

  useEffect(() => {
    // Set default address if available
    const defaultAddress = addresses.find(addr => addr.isDefault);
    if (defaultAddress) {
      setSelectedAddress(defaultAddress.id);
    }
  }, [addresses]);

  const handleAddAddress = (e) => {
    e.preventDefault();
    const addressId = Date.now().toString();
    const addressToAdd = {
      ...newAddress,
      id: addressId
    };
    
    setAddresses([...addresses, addressToAdd]);
    setSelectedAddress(addressId);
    
    // Reset form
    setNewAddress({
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewAddress({
      ...newAddress,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({
      ...cardDetails,
      [name]: value
    });
  };

  const handleNextStep = () => {
    if (currentStep === 1 && !selectedAddress) {
      alert('Please select or add a delivery address');
      return;
    }
    
    if (currentStep === 2 && !paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    
    if (currentStep === 2 && paymentMethod === 'upi' && !upiId) {
      alert('Please enter your UPI ID');
      return;
    }
    
    if (currentStep === 2 && paymentMethod === 'card' && 
        (!cardDetails.cardNumber || !cardDetails.nameOnCard || !cardDetails.expiry || !cardDetails.cvv)) {
      alert('Please fill in all card details');
      return;
    }
    
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Process order
      processOrder();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const processOrder = () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const selectedAddressObj = addresses.find(addr => addr.id === selectedAddress);
      
      // Calculate pricing
      const GST_RATE = 0.18;
      const DELIVERY_CHARGE = 50;
      const PACKING_CHARGE = 20;
      
      const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
      const gstAmount = subtotal * GST_RATE;
      const totalAmount = subtotal + gstAmount + DELIVERY_CHARGE + PACKING_CHARGE;
      
      // Generate order details
      const newOrder = {
        id: 'ORD' + Date.now(),
        date: new Date().toLocaleDateString(),
        userId: user ? user.id : null,
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        subtotal,
        gstAmount,
        deliveryCharge: DELIVERY_CHARGE,
        packingCharge: PACKING_CHARGE,
        totalAmount,
        paymentMethod,
        deliveryAddress: selectedAddressObj,
        status: 'Confirmed',
        estimatedDelivery: {
          min: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB'),
          max: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB')
        }
      };
      
      setOrderDetails(newOrder);
      setIsOrderComplete(true);
      setIsProcessing(false);
      
      // Save order to localStorage
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      localStorage.setItem('orders', JSON.stringify([...existingOrders, newOrder]));
      
      // Clear cart after successful order
      clearCart();
    }, 2000);
  };

  const closeCheckout = () => {
    onClose();
    // Reset state for next time
    setCurrentStep(1);
    setSelectedAddress('');
    setPaymentMethod('');
    setUpiId('');
    setCardDetails({
      cardNumber: '',
      nameOnCard: '',
      expiry: '',
      cvv: ''
    });
    setIsOrderComplete(false);
    setOrderDetails({});
  };

  if (!isOpen) return null;

  // Calculate pricing
  const GST_RATE = 0.18;
  const DELIVERY_CHARGE = 50;
  const PACKING_CHARGE = 20;
  
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const gstAmount = subtotal * GST_RATE;
  const totalAmount = subtotal + gstAmount + DELIVERY_CHARGE + PACKING_CHARGE;

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal">
        <div className="checkout-header">
          <h2>Checkout</h2>
          <button className="close-checkout" onClick={closeCheckout}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        {isOrderComplete ? (
          <div className="order-complete">
            <div className="success-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your purchase. Your order has been confirmed.</p>
            
            <div className="order-summary">
              <h3>Order Details</h3>
              <div className="order-info">
                <p><strong>Order ID:</strong> {orderDetails.id}</p>
                <p><strong>Order Date:</strong> {orderDetails.date}</p>
                <p><strong>Payment Method:</strong> {orderDetails.paymentMethod === 'upi' ? 'UPI' : 
                  orderDetails.paymentMethod === 'card' ? 'Credit/Debit Card' : 
                  orderDetails.paymentMethod === 'netbanking' ? 'Net Banking' : 'Cash on Delivery'}</p>
                <p><strong>Estimated Delivery:</strong> {orderDetails.estimatedDelivery.min} to {orderDetails.estimatedDelivery.max}</p>
              </div>
              
              <div className="order-items">
                <h4>Items</h4>
                {orderDetails.items.map(item => (
                  <div key={item.id} className="order-item">
                    <div className="item-info">
                      <div className="item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="item-details">
                        <p className="item-name">{item.name}</p>
                        <p className="item-qty">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="item-price">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              
              <div className="order-total">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>₹{orderDetails.subtotal.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>GST (18%):</span>
                  <span>₹{orderDetails.gstAmount.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Delivery Charge:</span>
                  <span>₹{orderDetails.deliveryCharge.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Packing Charge:</span>
                  <span>₹{orderDetails.packingCharge.toFixed(2)}</span>
                </div>
                <div className="total-row final">
                  <span>Total:</span>
                  <span>₹{orderDetails.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div className="order-actions">
              <button className="btn view-orders-btn" onClick={() => {
                closeCheckout();
                window.location.href = '/orders';
              }}>
                View Orders
              </button>
              <button className="btn continue-shopping" onClick={closeCheckout}>
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="checkout-steps">
              <div className={`step ${currentStep === 1 ? 'active' : currentStep > 1 ? 'completed' : ''}`}>
                <div className="step-number">1</div>
                <div className="step-title">Delivery Address</div>
              </div>
              <div className={`step ${currentStep === 2 ? 'active' : currentStep > 2 ? 'completed' : ''}`}>
                <div className="step-number">2</div>
                <div className="step-title">Payment</div>
              </div>
              <div className={`step ${currentStep === 3 ? 'active' : ''}`}>
                <div className="step-number">3</div>
                <div className="step-title">Review Order</div>
              </div>
            </div>
            
            <div className="checkout-content">
              {currentStep === 1 && (
                <div className="address-step">
                  <h3>Select Delivery Address</h3>
                  
                  {addresses.length > 0 ? (
                    <div className="saved-addresses">
                      {addresses.map(address => (
                        <div 
                          key={address.id} 
                          className={`address-card ${selectedAddress === address.id ? 'selected' : ''}`}
                          onClick={() => setSelectedAddress(address.id)}
                        >
                          <div className="address-header">
                            <h4>{address.name}</h4>
                            {address.isDefault && <span className="default-badge">Default</span>}
                          </div>
                          <p>{address.phone}</p>
                          <p>{address.addressLine1}</p>
                          {address.addressLine2 && <p>{address.addressLine2}</p>}
                          <p>{address.city}, {address.state} - {address.pincode}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-addresses">No saved addresses. Please add a new address.</p>
                  )}
                  
                  <div className="add-new-address">
                    <h4>Add New Address</h4>
                    <form onSubmit={handleAddAddress}>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Full Name</label>
                          <input
                            type="text"
                            name="name"
                            value={newAddress.name}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            value={newAddress.phone}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        <label>Address Line 1</label>
                        <input
                          type="text"
                          name="addressLine1"
                          value={newAddress.addressLine1}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label>Address Line 2 (Optional)</label>
                        <input
                          type="text"
                          name="addressLine2"
                          value={newAddress.addressLine2}
                          onChange={handleInputChange}
                        />
                      </div>
                      
                      <div className="form-row">
                        <div className="form-group">
                          <label>City</label>
                          <input
                            type="text"
                            name="city"
                            value={newAddress.city}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>State</label>
                          <input
                            type="text"
                            name="state"
                            value={newAddress.state}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Pincode</label>
                          <input
                            type="text"
                            name="pincode"
                            value={newAddress.pincode}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="form-group checkbox-group">
                        <input
                          type="checkbox"
                          name="isDefault"
                          id="isDefault"
                          checked={newAddress.isDefault}
                          onChange={handleInputChange}
                        />
                        <label htmlFor="isDefault">Set as default address</label>
                      </div>
                      
                      <button type="submit" className="btn add-address-btn">
                        Add Address
                      </button>
                    </form>
                  </div>
                </div>
              )}
              
              {currentStep === 2 && (
                <div className="payment-step">
                  <h3>Select Payment Method</h3>
                  
                  <div className="payment-options">
                    <div 
                      className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('upi')}
                    >
                      <div className="payment-icon">
                        <i className="fas fa-mobile-alt"></i>
                      </div>
                      <div className="payment-info">
                        <h4>UPI</h4>
                        <p>Pay using any UPI app</p>
                      </div>
                    </div>
                    
                    <div 
                      className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <div className="payment-icon">
                        <i className="fas fa-credit-card"></i>
                      </div>
                      <div className="payment-info">
                        <h4>Credit/Debit Card</h4>
                        <p>Pay using your card</p>
                      </div>
                    </div>
                    
                    <div 
                      className={`payment-option ${paymentMethod === 'netbanking' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('netbanking')}
                    >
                      <div className="payment-icon">
                        <i className="fas fa-university"></i>
                      </div>
                      <div className="payment-info">
                        <h4>Net Banking</h4>
                        <p>Pay using your bank account</p>
                      </div>
                    </div>
                    
                    <div 
                      className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('cod')}
                    >
                      <div className="payment-icon">
                        <i className="fas fa-money-bill-wave"></i>
                      </div>
                      <div className="payment-info">
                        <h4>Cash on Delivery</h4>
                        <p>Pay when you receive the order</p>
                      </div>
                    </div>
                  </div>
                  
                  {paymentMethod === 'upi' && (
                    <div className="payment-details">
                      <h4>Enter UPI ID</h4>
                      <div className="form-group">
                        <input
                          type="text"
                          placeholder="yourname@upi"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  )}
                  
                  {paymentMethod === 'card' && (
                    <div className="payment-details">
                      <h4>Enter Card Details</h4>
                      <div className="form-group">
                        <label>Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={cardDetails.cardNumber}
                          onChange={handleCardInputChange}
                          maxLength={19}
                          required
                        />
                      </div>
                      
                      <div className="form-row">
                        <div className="form-group">
                          <label>Name on Card</label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            value={cardDetails.nameOnCard}
                            onChange={handleCardInputChange}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Expiry</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={cardDetails.expiry}
                            onChange={handleCardInputChange}
                            maxLength={5}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>CVV</label>
                          <input
                            type="text"
                            placeholder="123"
                            value={cardDetails.cvv}
                            onChange={handleCardInputChange}
                            maxLength={3}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {currentStep === 3 && (
                <div className="review-step">
                  <h3>Review Your Order</h3>
                  
                  <div className="order-summary">
                    <div className="order-items">
                      <h4>Items</h4>
                      {cartItems.map(item => (
                        <div key={item.id} className="order-item">
                          <div className="item-info">
                            <div className="item-image">
                              <img src={item.image} alt={item.name} />
                            </div>
                            <div className="item-details">
                              <p className="item-name">{item.name}</p>
                              <p className="item-qty">Qty: {item.quantity}</p>
                            </div>
                          </div>
                          <p className="item-price">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="price-summary">
                      <div className="price-row">
                        <span>Subtotal:</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                      </div>
                      <div className="price-row">
                        <span>GST (18%):</span>
                        <span>₹{gstAmount.toFixed(2)}</span>
                      </div>
                      <div className="price-row">
                        <span>Delivery Charge:</span>
                        <span>₹{DELIVERY_CHARGE.toFixed(2)}</span>
                      </div>
                      <div className="price-row">
                        <span>Packing Charge:</span>
                        <span>₹{PACKING_CHARGE.toFixed(2)}</span>
                      </div>
                      <div className="price-row total">
                        <span>Total:</span>
                        <span>₹{totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="delivery-info">
                      <h4>Delivery Information</h4>
                      {selectedAddress && (
                        <div className="delivery-address">
                          {addresses.find(addr => addr.id === selectedAddress) && (
                            <>
                              <p><strong>{addresses.find(addr => addr.id === selectedAddress).name}</strong></p>
                              <p>{addresses.find(addr => addr.id === selectedAddress).phone}</p>
                              <p>{addresses.find(addr => addr.id === selectedAddress).addressLine1}</p>
                              {addresses.find(addr => addr.id === selectedAddress).addressLine2 && (
                                <p>{addresses.find(addr => addr.id === selectedAddress).addressLine2}</p>
                              )}
                              <p>{addresses.find(addr => addr.id === selectedAddress).city}, {addresses.find(addr => addr.id === selectedAddress).state} - {addresses.find(addr => addr.id === selectedAddress).pincode}</p>
                            </>
                          )}
                        </div>
                      )}
                      
                      <div className="delivery-time">
                        <p><strong>Estimated Delivery:</strong> 3-5 days</p>
                        <p><strong>Delivery Time:</strong> 10AM to 6PM</p>
                      </div>
                    </div>
                    
                    <div className="payment-info">
                      <h4>Payment Method</h4>
                      <p>
                        {paymentMethod === 'upi' ? 'UPI' : 
                         paymentMethod === 'card' ? 'Credit/Debit Card' : 
                         paymentMethod === 'netbanking' ? 'Net Banking' : 'Cash on Delivery'}
                      </p>
                      {paymentMethod === 'upi' && <p>UPI ID: {upiId}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="checkout-footer">
              <div className="checkout-total">
                <span>Total: </span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
              
              <div className="checkout-actions">
                {currentStep > 1 && (
                  <button className="btn btn-outline" onClick={handlePrevStep}>
                    Back
                  </button>
                )}
                
                <button 
                  className="btn" 
                  onClick={handleNextStep}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span><i className="fas fa-spinner fa-spin"></i> Processing...</span>
                  ) : currentStep === 3 ? (
                    'Place Order'
                  ) : (
                    'Continue'
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;