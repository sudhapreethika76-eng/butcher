import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import bgImage from '../assets/images/pi.jpg';

const Order = ({ cart }) => {
  const navigate = useNavigate();
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order placement
    setOrderPlaced(true);
    setTimeout(() => {
      navigate('/');
      // In a real app, we would clear the cart here too via a clearCart prop
    }, 4000);
  };

  const inputStyle = {
    width: "100%",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
    outline: "none",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    fontSize: "1rem"
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#111", color: "#fff" }}>
        <div style={{ textAlign: "center" }}>
          <h2>Your cart is empty</h2>
          <p>Please add items to your cart before proceeding to checkout.</p>
          <Link to="/">
            <button style={{ padding: "10px 20px", background: "#e74c3c", color: "#fff", border: "none", borderRadius: "8px", marginTop: "15px" }}>
              Return to Shop
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "80px 20px",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        position: "relative",
      }}
    >
      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.85)",
          zIndex: 1,
        }}
      ></div>

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        
        {orderPlaced ? (
          <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center", padding: "60px 40px", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ width: "80px", height: "80px", background: "#2ecc71", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "40px", color: "#fff" }}>
              ✓
            </div>
            <h2 style={{ color: "#fff", marginBottom: "15px", fontWeight: "800" }}>Order Confirmed!</h2>
            <p style={{ color: "#aaa", fontSize: "1.1rem" }}>Thank you for choosing Heritage Meats. Your premium cuts are being prepared and will be delivered shortly.</p>
            <p style={{ color: "#e74c3c", fontWeight: "600", marginTop: "20px" }}>Redirecting to Home...</p>
          </div>
        ) : (
          <>
            <div style={{ textAlign: "center", marginBottom: "50px" }}>
              <h2 style={{ color: "#fff", fontWeight: "800", fontSize: "2.5rem", letterSpacing: "1px", textTransform: "uppercase" }}>
                Secure Checkout
              </h2>
              <div style={{ width: "60px", height: "4px", backgroundColor: "#e74c3c", margin: "15px auto 0" }}></div>
            </div>

            <div className="row justify-content-center g-5">
              
              <div className="col-lg-6">
                <div style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(15px)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "20px", padding: "40px", boxShadow: "0 15px 35px rgba(0,0,0,0.4)" }}>
                  <h4 style={{ color: "#fff", marginBottom: "30px", fontWeight: "600" }}>Delivery Details</h4>
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6">
                        <input type="text" placeholder="First Name" style={inputStyle} required />
                      </div>
                      <div className="col-md-6">
                        <input type="text" placeholder="Last Name" style={inputStyle} required />
                      </div>
                    </div>
                    <input type="email" placeholder="Email Address" style={inputStyle} required />
                    <input type="tel" placeholder="Phone Number" style={inputStyle} required />
                    <input type="text" placeholder="Street Address" style={inputStyle} required />
                    <div className="row">
                      <div className="col-md-6">
                        <input type="text" placeholder="City" style={inputStyle} required />
                      </div>
                      <div className="col-md-6">
                        <input type="text" placeholder="Postal Code" style={inputStyle} required />
                      </div>
                    </div>

                    <h4 style={{ color: "#cb2828", marginTop: "20px", marginBottom: "20px", fontWeight: "600" }}>Payment Method</h4>
                    <select style={{ ...inputStyle, appearance: "none" }} required>
                      <option value="" disabled selected>Select Payment Method</option>
                      <option value="card">Credit / Debit Card</option>
                      <option value="upi">UPI / Wallet</option>
                      <option value="cod">Cash on Delivery (COD)</option>
                    </select>

                    <button
                      type="submit"
                      style={{ width: "100%", padding: "18px", marginTop: "10px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, #27ae60, #2ecc71)", color: "#fff", fontWeight: "bold", fontSize: "1.2rem", cursor: "pointer", transition: "0.3s", boxShadow: "0 10px 20px rgba(46, 204, 113, 0.3)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; }}
                    >
                      Place Order (₹{totalPrice})
                    </button>
                  </form>
                </div>
              </div>

              <div className="col-lg-5">
                <div style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(15px)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "20px", padding: "40px", boxShadow: "0 15px 35px rgba(0,0,0,0.4)", position: "sticky", top: "100px" }}>
                  <h4 style={{ color: "#fff", marginBottom: "30px", fontWeight: "600" }}>Order Summary</h4>
                  <div style={{ maxHeight: "300px", overflowY: "auto", paddingRight: "10px", marginBottom: "20px" }}>
                    {cart.map((item, idx) => (
                      <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px", paddingBottom: "15px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                          <img src={item.img} alt={item.name} style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "8px" }} />
                          <span style={{ color: "#ddd" }}>{item.name}</span>
                        </div>
                        <span style={{ color: "#fff", fontWeight: "600" }}>₹{item.price}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", color: "#ccc", marginBottom: "10px" }}>
                    <span>Subtotal</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#ccc", marginBottom: "20px" }}>
                    <span>Delivery Fee</span>
                    <span style={{ color: "#2ecc71" }}>Free</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#fff", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "20px", fontSize: "1.3rem", fontWeight: "800" }}>
                    <span>Total Amount</span>
                    <span style={{ color: "#e74c3c" }}>₹{totalPrice}</span>
                  </div>
                </div>
              </div>

            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Order;
