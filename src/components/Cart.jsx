import React from 'react';
import { Link } from 'react-router-dom';

// Import a nice background image to reuse for the premium look
import bgImage from '../assets/images/pi.jpg';

const Cart = ({ cart, removeFromCart }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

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
      {/* Dark Overlay for premium contrast */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          zIndex: 1,
        }}
      ></div>

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2
            style={{
              color: "#fff",
              fontWeight: "800",
              fontSize: "3rem",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Your Cart
          </h2>
          <div
            style={{
              width: "60px",
              height: "4px",
              backgroundColor: "#e74c3c",
              margin: "15px auto 0",
            }}
          ></div>
        </div>

        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#ddd" }}>
            <h4 style={{ fontWeight: "300" }}>Your cart is empty.</h4>
            <Link to="/">
              <button
                style={{
                  marginTop: "20px",
                  padding: "12px 30px",
                  borderRadius: "30px",
                  border: "none",
                  background: "#e74c3c",
                  color: "#fff",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "0.3s",
                }}
              >
                Go Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="row g-4" style={{ display: "flex", justifyContent: "center" }}>
            {/* Cart Items Column */}
            <div className="col-lg-8">
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(15px)",
                  WebkitBackdropFilter: "blur(15px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "20px",
                  padding: "30px",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.4)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {cart.map((item, idx) => (
                  <div
                    key={idx}
                    className="d-flex align-items-center justify-content-between flex-wrap"
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      padding: "20px",
                      borderRadius: "15px",
                      border: "1px solid rgba(255,255,255,0.05)",
                      transition: "0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.background = "rgba(0,0,0,0.4)";
                      e.currentTarget.style.borderColor = "rgba(231, 76, 60, 0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.background = "rgba(0,0,0,0.3)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                    }}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={item.img}
                        alt={item.name}
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "cover",
                          borderRadius: "12px",
                          boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
                        }}
                      />
                      <div>
                        <h5 style={{ color: "#fff", margin: 0, fontWeight: "600" }}>{item.name}</h5>
                        <p style={{ color: "#aaa", margin: "5px 0 0 0", fontSize: "0.9rem" }}>
                          Premium Quality Cut
                        </p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-4 mt-3 mt-sm-0">
                      <h4 style={{ color: "#e74c3c", margin: 0, fontWeight: "700" }}>₹{item.price}</h4>
                      <button
                        onClick={() => removeFromCart(idx)}
                        style={{
                          background: "rgba(231, 76, 60, 0.1)",
                          color: "#e74c3c",
                          border: "none",
                          padding: "10px 15px",
                          borderRadius: "10px",
                          fontWeight: "bold",
                          cursor: "pointer",
                          transition: "0.3s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#e74c3c";
                          e.currentTarget.style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "rgba(231, 76, 60, 0.1)";
                          e.currentTarget.style.color = "#e74c3c";
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary Column */}
            <div className="col-lg-4">
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(15px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "20px",
                  padding: "30px",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.4)",
                  position: "sticky",
                  top: "100px",
                }}
              >
                <h4 style={{ color: "#fff", fontWeight: "700", marginBottom: "25px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "15px" }}>
                  Order Summary
                </h4>
                
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", color: "#ccc" }}>
                  <span>Subtotal ({cart.length} items)</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", color: "#ccc" }}>
                  <span>Delivery</span>
                  <span>Free</span>
                </div>
                
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                  <span style={{ color: "#fff", fontSize: "1.2rem", fontWeight: "600" }}>Total</span>
                  <span style={{ color: "#e74c3c", fontSize: "1.5rem", fontWeight: "800" }}>₹{totalPrice}</span>
                </div>

                <Link to="/order">
                  <button
                    style={{
                      width: "100%",
                      padding: "15px",
                      marginTop: "30px",
                      borderRadius: "15px",
                      border: "none",
                      background: "linear-gradient(135deg, #e74c3c, #c0392b)",
                      color: "#fff",
                      fontWeight: "bold",
                      fontSize: "1.1rem",
                      cursor: "pointer",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      boxShadow: "0 10px 20px rgba(231, 76, 60, 0.3)"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.boxShadow = "0 15px 25px rgba(231, 76, 60, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow = "0 10px 20px rgba(231, 76, 60, 0.3)";
                    }}
                  >
                    Proceed to Order
                  </button>
                </Link>
                
                <div style={{ textAlign: "center", marginTop: "15px" }}>
                  <Link to="/" style={{ color: "#bbb", fontSize: "0.9rem", textDecoration: "none", transition: "0.2s" }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "#bbb"}
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>









  );
};

export default Cart;
