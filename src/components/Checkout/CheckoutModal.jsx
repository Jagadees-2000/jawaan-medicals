import React, { useState, useEffect } from 'react';
import useLocalStorage from '../../hooks/useLocalStorage';
import './CheckoutModal.css';

const CheckoutModal = ({ isOpen, onClose, product, quantity }) => {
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
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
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
    setShowAddAddressForm(false);
    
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
      
      // Calculate pricing with discounts
      const discountAmount = product.offer ? Math.round(product.price * (product.offer.discount / 100)) : 0;
      const discountedPrice = product.price - discountAmount;
      const subtotal = discountedPrice * quantity;
      
      const gstRate = 0.18;
      const gstAmount = subtotal * gstRate;
      const deliveryCharge = 50;
      const packingCharge = 20;
      const totalAmount = subtotal + gstAmount + deliveryCharge + packingCharge;
      
      // Generate order details
      const newOrder = {
        id: 'ORD' + Date.now(),
        date: new Date().toLocaleDateString(),
        userId: user ? user.id : null,
        items: [{
          id: product.id,
          name: product.name,
          price: product.price,
          discountedPrice: discountedPrice,
          discountAmount: discountAmount,
          discountCode: product.offer ? product.offer.code : null,
          quantity,
          image: product.image
        }],
        subtotal,
        gstAmount,
        deliveryCharge,
        packingCharge,
        totalAmount,
        paymentMethod,
        deliveryAddress: selectedAddressObj,
        status: 'Confirmed',
        estimatedDelivery: calculateDeliveryDate(product.delivery)
      };
      
      setOrderDetails(newOrder);
      setIsOrderComplete(true);
      setIsProcessing(false);
      
      // Save order to localStorage
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      localStorage.setItem('orders', JSON.stringify([...existingOrders, newOrder]));
    }, 2000);
  };

  const calculateDeliveryDate = (deliveryDays) => {
    const [minDays, maxDays] = deliveryDays.split('-').map(d => parseInt(d));
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + minDays);
    
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + maxDays);
    
    return {
      min: minDate.toLocaleDateString('en-GB'), // dd/mm/yyyy format
      max: maxDate.toLocaleDateString('en-GB')
    };
  };

  const formatDeliveryDate = (deliveryInfo) => {
    return `Delivery by ${deliveryInfo.min} to ${deliveryInfo.max}`;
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
    setShowAddAddressForm(false);
    setIsOrderComplete(false);
    setOrderDetails({});
  };

  if (!isOpen) return null;

  // Calculate pricing with discounts
  const discountAmount = product.offer ? Math.round(product.price * (product.offer.discount / 100)) : 0;
  const discountedPrice = product.price - discountAmount;
  const subtotal = discountedPrice * quantity;
  
  const gstRate = 0.18;
  const gstAmount = subtotal * gstRate;
  const deliveryCharge = 50;
  const packingCharge = 20;
  const totalAmount = subtotal + gstAmount + deliveryCharge + packingCharge;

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
                <p><strong>Estimated Delivery:</strong> {formatDeliveryDate(orderDetails.estimatedDelivery)}</p>
              </div>
              
              <div className="order-items">
                <h4>Items</h4>
                <div className="order-item">
                  <div className="item-info">
                    <p className="item-name">{orderDetails.items[0].name}</p>
                    <p className="item-qty">Qty: {orderDetails.items[0].quantity}</p>
                  </div>
                  <p className="item-price">₹{(orderDetails.items[0].discountedPrice * orderDetails.items[0].quantity).toFixed(2)}</p>
                </div>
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
                {orderDetails.items[0].discountAmount > 0 && (
                  <div className="total-row discount">
                    <span>Discount ({orderDetails.items[0].discountCode}):</span>
                    <span>-₹{(orderDetails.items[0].discountAmount * orderDetails.items[0].quantity).toFixed(2)}</span>
                  </div>
                )}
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
                  <h3>Delivery Address</h3>
                  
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
                          <div className="address-body">
                            <p><i className="fas fa-phone"></i> {address.phone}</p>
                            <p><i className="fas fa-map-marker-alt"></i> {address.addressLine1}</p>
                            {address.addressLine2 && <p><i className="fas fa-map-marker-alt"></i> {address.addressLine2}</p>}
                            <p><i className="fas fa-map-marker-alt"></i> {address.city}, {address.state} - {address.pincode}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="no-addresses">
                      <i className="fas fa-map-marker-alt"></i>
                      <p>No saved addresses. Please add a delivery address.</p>
                    </div>
                  )}
                  
                  <div className="add-address-section">
                    {showAddAddressForm ? (
                      <div className="add-address-form">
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
                                placeholder="Enter your full name"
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
                                placeholder="Enter your phone number"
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
                              placeholder="Street address, P.O. box, company name, etc."
                            />
                          </div>
                          
                          <div className="form-group">
                            <label>Address Line 2 (Optional)</label>
                            <input
                              type="text"
                              name="addressLine2"
                              value={newAddress.addressLine2}
                              onChange={handleInputChange}
                              placeholder="Apartment, suite, unit, building, floor, etc."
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
                                placeholder="City"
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
                                placeholder="State"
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
                                placeholder="6-digit pincode"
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
                          
                          <div className="form-actions">
                            <button type="button" className="btn btn-outline" onClick={() => setShowAddAddressForm(false)}>
                              Cancel
                            </button>
                            <button type="submit" className="btn">
                              Save Address
                            </button>
                          </div>
                        </form>
                      </div>
                    ) : (
                      <button 
                        className="btn add-address-btn" 
                        onClick={() => setShowAddAddressForm(true)}
                      >
                        <i className="fas fa-plus"></i> Add New Address
                      </button>
                    )}
                  </div>
                </div>
              )}
              
              {currentStep === 2 && (
                <div className="payment-step">
                  <h3>Payment Method</h3>
                  
                  <div className="payment-description">
                    <p>All transactions are secure and encrypted. Your payment information is never stored on our servers.</p>
                  </div>
                  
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
                        <p className="input-help">Your UPI ID (e.g., mobile@upi)</p>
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
                      <p className="security-note">
                        <i className="fas fa-lock"></i> Your card details are secure and encrypted
                      </p>
                    </div>
                  )}
                  
                  {paymentMethod === 'netbanking' && (
                    <div className="payment-details">
                      <h4>Select Your Bank</h4>
                      <div className="bank-options">
                        <div className="bank-option">
                          <input type="radio" id="sbi" name="bank" value="sbi" />
                          <label htmlFor="sbi">State Bank of India</label>
                        </div>
                        <div className="bank-option">
                          <input type="radio" id="hdfc" name="bank" value="hdfc" />
                          <label htmlFor="hdfc">HDFC Bank</label>
                        </div>
                        <div className="bank-option">
                          <input type="radio" id="icici" name="bank" value="icici" />
                          <label htmlFor="icici">ICICI Bank</label>
                        </div>
                        <div className="bank-option">
                          <input type="radio" id="pnb" name="bank" value="pnb" />
                          <label htmlFor="pnb">Punjab National Bank</label>
                        </div>
                      </div>
                      <p className="security-note">
                        <i className="fas fa-lock"></i> You will be redirected to your bank's secure payment page
                      </p>
                    </div>
                  )}
                </div>
              )}
              
              {currentStep === 3 && (
                <div className="review-step">
                  <h3>Review Your Order</h3>
                  
                  <div className="order-summary">
                    <div className="product-summary">
                      <div className="product-info">
                        <div className="product-image">
                          <img src={product.image} alt={product.name} />
                        </div>
                        <div className="product-details">
                          <h4>{product.name}</h4>
                          <p>Quantity: {quantity}</p>
                        </div>
                      </div>
                      <div className="product-price">₹{(discountedPrice * quantity).toFixed(2)}</div>
                    </div>
                    
                    <div className="price-breakdown">
                      <h4>Price Details</h4>
                      <div className="price-row">
                        <span>Price ({quantity} item{quantity > 1 ? 's' : ''})</span>
                        <span>₹{(product.price * quantity).toFixed(2)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="price-row discount">
                          <span>Discount ({product.offer.code})</span>
                          <span>-₹{(discountAmount * quantity).toFixed(2)}</span>
                        </div>
                      )}
                      <div className="price-row">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                      </div>
                      <div className="price-row">
                        <span>GST (18%)</span>
                        <span>₹{gstAmount.toFixed(2)}</span>
                      </div>
                      <div className="price-row">
                        <span>Delivery Charge</span>
                        <span>₹{deliveryCharge.toFixed(2)}</span>
                      </div>
                      <div className="price-row">
                        <span>Packing Charge</span>
                        <span>₹{packingCharge.toFixed(2)}</span>
                      </div>
                      <div className="price-row total">
                        <span>Total</span>
                        <span>₹{totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="delivery-info">
                      <h4>Delivery Information</h4>
                      {selectedAddress && (
                        <div className="delivery-address">
                          <div className="address-header">
                            <h5>Delivering to:</h5>
                          </div>
                          {addresses.find(addr => addr.id === selectedAddress) && (
                            <div className="address-body">
                              <p><i className="fas fa-user"></i> {addresses.find(addr => addr.id === selectedAddress).name}</p>
                              <p><i className="fas fa-phone"></i> {addresses.find(addr => addr.id === selectedAddress).phone}</p>
                              <p><i className="fas fa-map-marker-alt"></i> {addresses.find(addr => addr.id === selectedAddress).addressLine1}</p>
                              {addresses.find(addr => addr.id === selectedAddress).addressLine2 && (
                                <p><i className="fas fa-map-marker-alt"></i> {addresses.find(addr => addr.id === selectedAddress).addressLine2}</p>
                              )}
                              <p><i className="fas fa-map-marker-alt"></i> {addresses.find(addr => addr.id === selectedAddress).city}, {addresses.find(addr => addr.id === selectedAddress).state} - {addresses.find(addr => addr.id === selectedAddress).pincode}</p>
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="delivery-time">
                        <p><i className="fas fa-truck"></i> <strong>Estimated Delivery:</strong> {formatDeliveryDate(calculateDeliveryDate(product.delivery))}</p>
                        <p><i className="fas fa-clock"></i> <strong>Delivery Time:</strong> 10AM to 6PM</p>
                      </div>
                    </div>
                    
                    <div className="payment-info">
                      <h4>Payment Information</h4>
                      <div className="payment-method-details">
                        <p><i className="fas fa-credit-card"></i> <strong>Payment Method:</strong></p>
                        <p>
                          {paymentMethod === 'upi' ? 'UPI' : 
                           paymentMethod === 'card' ? 'Credit/Debit Card' : 
                           paymentMethod === 'netbanking' ? 'Net Banking' : 'Cash on Delivery'}
                        </p>
                        {paymentMethod === 'upi' && <p><i className="fas fa-mobile-alt"></i> UPI ID: {upiId}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="checkout-footer">
              <div className="checkout-total">
                <div className="total-label">Total Amount:</div>
                <div className="total-amount">₹{totalAmount.toFixed(2)}</div>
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

export default CheckoutModal;