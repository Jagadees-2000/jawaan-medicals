import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useMatch } from 'react-router-dom';
import useLocalStorage from '../../hooks/useLocalStorage';
import './Header.css';

const Header = ({ toggleCart, cartItems }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [user, setUser] = useLocalStorage('user', null);
  const accountRef = useRef(null);
  const location = useLocation();
  
  // Check if we're on a product-related page
  const isProductsPage = location.pathname === '/products';
  const isProductDetailPage = useMatch('/product/:id');
  const isProductRelated = isProductsPage || isProductDetailPage;

  // Close account dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setShowAccountDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Calculate total items in cart
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Toggle account dropdown
  const toggleAccountDropdown = () => {
    setShowAccountDropdown(!showAccountDropdown);
  };

  // Handle logout
  const handleLogout = () => {
    setUser(null);
    setShowAccountDropdown(false);
  };

  // Check if current path matches the link path
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-top">
          <div className="logo">
            <Link to="/">
              <h1>Jawaan</h1>
            </Link>
          </div>
          
          <div className="header-actions">
            <Link to="/orders" className={`header-icon ${isActive('/orders') ? 'active' : ''}`}>
              <i className="fas fa-box"></i>
              <span className="icon-text">Orders</span>
            </Link>
            
            <div className="account-dropdown" ref={accountRef}>
              <button 
                className={`header-icon account-btn ${showAccountDropdown ? 'active' : ''}`}
                onClick={toggleAccountDropdown}
              >
                <i className="fas fa-user"></i>
                <span className="icon-text">Account</span>
              </button>
              
              {showAccountDropdown && (
                <div className="dropdown-menu">
                  {user ? (
                    <>
                      <div className="user-info">
                        <div className="user-avatar">
                          <i className="fas fa-user-circle"></i>
                        </div>
                        <div className="user-details">
                          <div className="user-name">{user.name}</div>
                          <div className="user-email">{user.email}</div>
                        </div>
                      </div>
                      <div className="dropdown-divider"></div>
                      <Link to="/account/profile" className="dropdown-item">
                        <i className="fas fa-user"></i>
                        Personal Details
                      </Link>
                      <Link to="/account/orders" className="dropdown-item">
                        <i className="fas fa-box"></i>
                        Your Orders
                      </Link>
                      <Link to="/account/addresses" className="dropdown-item">
                        <i className="fas fa-map-marker-alt"></i>
                        Saved Addresses
                      </Link>
                      <Link to="/account/settings" className="dropdown-item">
                        <i className="fas fa-cog"></i>
                        Settings
                      </Link>
                      <div className="dropdown-divider"></div>
                      <button className="dropdown-item logout-btn" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i>
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="dropdown-item">
                        <i className="fas fa-user-plus"></i>
                        <Link to="/register">Create Account</Link>
                      </div>
                      <div className="dropdown-item">
                        <i className="fas fa-sign-in-alt"></i>
                        <Link to="/login">Sign In</Link>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
            
            <button className="cart-btn" onClick={toggleCart}>
              <i className="fas fa-shopping-cart"></i>
              {totalItems > 0 && (
                <span className="cart-count">{totalItems}</span>
              )}
            </button>
            <button className="mobile-menu-btn" onClick={toggleMenu}>
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
        
        <nav className={`main-nav ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><Link to="/" className={isActive('/') ? 'active' : ''} onClick={toggleMenu}>Home</Link></li>
            <li><Link to="/products" className={isProductRelated ? 'active' : ''} onClick={toggleMenu}>Products</Link></li>
            <li><Link to="/services" className={isActive('/services') ? 'active' : ''} onClick={toggleMenu}>Services</Link></li>
            <li><Link to="/about" className={isActive('/about') ? 'active' : ''} onClick={toggleMenu}>About</Link></li>
            <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={toggleMenu}>Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;