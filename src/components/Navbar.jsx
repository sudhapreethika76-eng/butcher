import React from 'react';
import { Link } from 'react-router-dom';
import icon from '../assets/images/ic.png';

const Navbar = ({ cart, removeFromCart }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3" style={{ position: 'sticky', top: 0, zIndex: 1000 }}>
      <div className="container">
        <Link
          to="/"
          className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2"
        >
          <img
            src={icon}
            alt="logo"
            style={{ width: "45px", height: "45px", borderRadius: "10px" }}
          />
          HERITAGE MEATS
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-1 fw-semibold text-start">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/About">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Blog">
                Blogs
              </Link>
            </li>
            
            
          </ul>

          {/* Cart Dropdown */}
          <div className="cart-dropdown position-relative d-flex align-items-center gap-3">
            <Link to="/cart">
              <button
                className="cart-btn position-relative"
                style={{
                  background: "#e74c3c",
                  color: "#fff",
                  border: "none",
                  borderRadius: "30px",
                  padding: "8px 15px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 15px rgba(231, 76, 60, 0.3)"
                }}
              >
                🛒 Cart <span className="cart-count fw-bold">{cart.length}</span>
              </button>
            </Link>

            {cart.length > 0 && (
              <div
                className="cart-menu position-absolute shadow p-3"
                style={{
                  right: 0,
                  top: "140%",
                  width: "320px",
                  borderRadius: "15px",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  zIndex: 1000,
                  border: "1px solid rgba(0,0,0,0.1)",
                }}
              >
                {cart.slice(0, 3).map((item, idx) => (
                  <div
                    key={idx}
                    className="d-flex align-items-center justify-content-between mb-3 p-2"
                    style={{ background: "rgba(0,0,0,0.02)", borderRadius: "10px" }}
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        marginRight: "10px",
                      }}
                    />
                    <div style={{ flex: 1, fontSize: "0.9rem", color: "#333", display: "flex", flexDirection: "column" }}>
                      <span className="fw-semibold">{item.name}</span>
                      <span style={{ fontWeight: "700", color: "#e74c3c" }}>₹{item.price}</span>
                    </div>
                    <button
                      onClick={(e) => { e.preventDefault(); removeFromCart(idx); }}
                      style={{
                        border: "none",
                        background: "rgba(255,0,0,0.1)",
                        color: "red",
                        fontWeight: "bold",
                        cursor: "pointer",
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "0.2s"
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
                
                {cart.length > 3 && (
                  <div className="text-center mb-2" style={{ fontSize: "0.85rem", color: "#666" }}>
                    + {cart.length - 3} more items
                  </div>
                )}

                <div
                  className="d-flex justify-content-between align-items-center mt-3"
                  style={{ borderTop: "1px solid #eee", paddingTop: "15px" }}
                >
                  <span className="fw-bold text-dark">Total:</span>
                  <span className="fw-bold fs-5" style={{ color: "#e74c3c" }}>₹{totalPrice}</span>
                </div>
                
                <Link to="/cart" style={{ textDecoration: 'none' }}>
                  <button style={{
                    width: "100%",
                    marginTop: "15px",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#222",
                    color: "#fff",
                    fontWeight: "600",
                    transition: "0.3s"
                  }}>
                    View Cart
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
