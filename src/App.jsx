import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import ProductSection from './components/ProductSection/ProductSection';
import ServicesSection from './components/ServicesSection/ServicesSection';
import Cart from './components/Cart/Cart';
import Footer from './components/Footer/Footer';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import OrdersPage from './pages/OrdersPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import useLocalStorage from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useLocalStorage('cart', []);
  const [notification, setNotification] = useState({ show: false, message: '' });

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity }];
      }
    });
    
    // Show notification
    setNotification({ show: true, message: `${product.name} added to cart!` });
    
    // Hide notification after 3 seconds
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <Router>
      <div className="App">
        <Header 
          toggleCart={toggleCart} 
          cartItems={cartItems} 
        />
        <main className="main-content">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <ProductSection addToCart={addToCart} />
                <ServicesSection />
              </>
            } />
            <Route path="/products" element={
              <ProductsPage 
                addToCart={addToCart} 
              />
            } />
            <Route path="/product/:id" element={
              <ProductDetailPage 
                addToCart={addToCart} 
                toggleCart={toggleCart} 
              />
            } />
            <Route path="/orders" element={
              <OrdersPage />
            } />
            <Route path="/register" element={
              <RegisterPage />
            } />
            <Route path="/login" element={
              <LoginPage />
            } />
          </Routes>
        </main>
        <Footer />
        <Cart 
          isOpen={isCartOpen} 
          toggleCart={toggleCart}
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
        />
        {notification.show && (
          <div className="notification">
            {notification.message}
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;