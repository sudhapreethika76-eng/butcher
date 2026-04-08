import React, { useState } from 'react';
import './App.css';
import Home from './components/Home';
import Cart from './components/Cart';
import Order from './components/Order';
import Navbar from './components/Navbar';
import About from './components/About';
import Blog from './components/Blog';


import { HashRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <>
      <HashRouter>
        <Navbar cart={cart} removeFromCart={removeFromCart} />
        <Routes>
          <Route path="/" element={<Home cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
          <Route path="/order" element={<Order cart={cart} />} />
          <Route path="/About" element={<About/>} />
          <Route path="/Blog" element={<Blog/>} />
         
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;