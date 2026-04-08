

import React, { useState, useEffect,} from 'react';
import { Link } from 'react-router-dom';

import { GiMeat, GiCookingPot, GiForkKnifeSpoon } from "react-icons/gi";
import { MdDeliveryDining } from "react-icons/md";

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import icon from '../assets/images/ic.png';

import image1 from '../assets/images/p2.jpg';
import image2 from '../assets/images/a1.jpg';
import image3 from '../assets/images/a2.jpg';
import image4 from '../assets/images/n1.webp';
import image5 from '../assets/images/n2.webp';
import image6 from '../assets/images/n3.webp';
import image7 from '../assets/images/n4.webp';
import image8 from '../assets/images/n5.webp';
import image9 from '../assets/images/n6.webp';
import image10 from '../assets/images/n7.webp';
import image11 from '../assets/images/n8.webp';
import image12 from '../assets/images/n9.webp';
import image13 from '../assets/images/n11.webp';
import image14 from '../assets/images/n12.webp';

import image16 from '../assets/images/t1.jpg'; 
import image17 from '../assets/images/t2.jpg'; 
import image18 from '../assets/images/t3.jpg'; 

import image15 from '../assets/images/c1.jpg'; 
import image19 from '../assets/images/pi.jpg';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa";





function Home({ cart, addToCart, removeFromCart }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'chicken', 'seafood', 'pork', 'egg', 'beef'];

  const productsData = [
    { id: 1, category: 'chicken', name: 'Chicken', img: image4, price: 450 },
    { id: 2, category: 'chicken', name: 'Chicken Breast', img: image5, price: 350 },
    { id: 3, category: 'seafood', name: 'Salmon Fillet', img: image6, price: 600 },
    { id: 4, category: 'seafood', name: 'Fish Cut', img: image7, price: 500 },
    { id: 5, category: 'seafood', name: 'Crab', img: image10, price: 400 },
    { id: 6, category: 'pork', name: 'Pork Belly', img: image8, price: 550 },
    { id: 7, category: 'pork', name: 'Pork Ribs', img: image9, price: 550 },
    { id: 8, category: 'egg', name: 'Turkey Eggs', img: image11, price: 500 },
    { id: 9, category: 'egg', name: 'Organic Eggs', img: image12, price: 600 },
    { id: 10, category: 'beef', name: 'Beef Steak', img: image13, price: 500 },
    { id: 11, category: 'beef', name: 'Beef Ribs', img: image14, price: 600 },
  ];

  const handleCategoryClick = (category) => setActiveCategory(category);



  const filteredProducts = productsData.filter(
    (product) => activeCategory === 'all' || product.category === activeCategory
  );

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // About section image switch
  const imageSets = [
    { top: image2, bottom: image3 },
    { top: image3, bottom: image2 }
  ];
  const [index, setIndex] = useState(0);
  const changeImages = () => setIndex((prev) => (prev + 1) % imageSets.length);
  const currentImages = imageSets[index];

  // How it works steps
  const steps = [
    { title: "Choose", desc: "Pick your favorite fresh meat cuts from our premium collection.", icon: <GiMeat /> },
    { title: "Receive", desc: "Delivered fresh and hygienically right to your doorstep.", icon: <MdDeliveryDining /> },
    { title: "Cook", desc: "Prepare delicious meals effortlessly with our premium cuts.", icon: <GiCookingPot /> },
    { title: "Eat", desc: "Enjoy fresh, premium meals with family and friends.", icon: <GiForkKnifeSpoon /> },
  ];

  // Testimonials
  const slides = [
    { name: "Kathick.M",text: "Fresh chicken and mutton, every visit", img: image16 },
    { name: "Priya S.", text: "Always perfect cuts. Highly recommended.", img: image17 },
    { name: "Ramesh K.", text: "Fresh meat every time. Love it!", img: image18 },
  ];

  const [current, setCurrent] = useState(0);
  const changeSlide = (idx) => setCurrent(idx);

  // Auto slide every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);



const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  background: "rgba(255,255,255,0.1)",
  color: "#fff",
};


const year = new Date().getFullYear();


  return (
    <>






    



            

      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content mb-4">
          <h1>ORGANIC MEAT <br />STRAIGHT FROM THE BUTCHER</h1>
          <button className="shop-btn mb-5">SHOP NOW</button>
        </div>
      </section>

      {/* Features */}
      <div className="feature-container mt-5">
        <div className="container d-flex gap-3 flex-wrap justify-content-center">
          {[image1, image2, image3].map((img, idx) => (
            <div key={idx} className="feature-box">
              <img src={img} alt="" />
              <h6>
                {idx === 0 && "Handpicked quality cuts sourced from trusted farms."}
                {idx === 1 && "Our master butchers prepare meat to your exact preferences."}
                {idx === 2 && "Delivered fresh to your doorstep in eco-friendly packaging."}
              </h6>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className="about">
        <div className="container d-flex flex-wrap align-items-center justify-content-between">
          <div className="images">
            <img src={currentImages.top} className="img-top" alt="" onClick={changeImages} />
            <img src={currentImages.bottom} className="img-bottom" alt="" onClick={changeImages} />
          </div>
          <div className="content mt-3">
            <h2 style={{ color: 'red' }}>Our Butcher Promise</h2>
            <p>At Heritage Meats, we deliver farm-fresh, hygienic, and high-quality meat prepared by expert butchers. Every cut is handled with care to ensure freshness and taste.</p>
            <div className="features">
              <div>👤 Expert Butchers</div>
              <div>🚚 Fast Delivery</div>
              <div>🔁 Easy Returns</div>
              <div>💰 Best Prices</div>
            </div>
          </div>
        </div>
      </section>

      




      {/* How it Works */}
<section
  style={{
    position: "relative",
    padding: "100px 20px",

    /* ✅ FIXED */
    backgroundImage: `url(${image19})`,

    backgroundAttachment: window.innerWidth < 768 ? "scroll" : "fixed",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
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
      backgroundColor: "rgba(0, 0, 0, 0.75)",
      zIndex: 1,
    }}
  ></div>

  <div className="container" style={{ position: "relative", zIndex: 2 }}>
    <div style={{ textAlign: "center", marginBottom: "60px" }}>
      <h2
        style={{
          color: "#fff",
          fontWeight: "800",
          fontSize: "2.5rem",
          letterSpacing: "1px",
          textTransform: "uppercase",
        }}
      >
        How It Works
      </h2>

      <div
        style={{
          width: "60px",
          height: "4px",
          backgroundColor: "#e74c3c",
          margin: "15px auto 0",
        }}
      ></div>

      <p
        style={{
          color: "#ddd",
          marginTop: "15px",
          fontSize: "1.1rem",
        }}
      >
        Your journey from our block to your table in 4 simple steps
      </p>
    </div>

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "30px",
      }}
    >
      {steps.map((step, idx) => (
        <div
          key={idx}
          style={{
            flex: "1 1 250px",
            maxWidth: "280px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: "'Inter', 'Poppins', sans-serif",
            cursor: "pointer",
            transition:
              "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            padding: "40px 20px",
            textAlign: "center",
            boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-15px) scale(1.05)";
            e.currentTarget.style.background =
              "rgba(255, 255, 255, 0.1)";
            e.currentTarget.style.boxShadow =
              "0 20px 40px rgba(0,0,0,0.4)";
            e.currentTarget.style.borderColor =
              "rgba(231, 76, 60, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0) scale(1)";
            e.currentTarget.style.background =
              "rgba(255, 255, 255, 0.05)";
            e.currentTarget.style.boxShadow =
              "0 15px 35px rgba(0,0,0,0.2)";
            e.currentTarget.style.borderColor =
              "rgba(255, 255, 255, 0.1)";
          }}
        >
          <div
            style={{
              fontSize: "50px",
              color: "#e74c3c",
              marginBottom: "20px",
              background: "rgba(231, 76, 60, 0.1)",
              width: "100px",
              height: "100px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              boxShadow: "0 0 20px rgba(231, 76, 60, 0.2)",
            }}
          >
            {step.icon}
          </div>

          <h4
            style={{
              color: "#fff",
              marginBottom: "15px",
              fontWeight: "600",
              fontSize: "1.3rem",
            }}
          >
            {step.title}
          </h4>

          <p
            style={{
              fontSize: "0.95rem",
              color: "#bbb",
              lineHeight: "1.6",
              margin: 0,
            }}
          >
            {step.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
                  






      {/* Products */}
      <h3 className="text-center mt-4">Our Products</h3>
      <div className="category-list mb-5 d-flex flex-wrap gap-3 justify-content-center">
        {categories.map(cat => (
          <div key={cat} className={`category-btn ${activeCategory===cat?'active':''}`} onClick={()=>handleCategoryClick(cat)}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </div>
        ))}
      </div>

      <div className="container mb-5">
        <div className="row g-4">
          {filteredProducts.map(product => (
            <div key={product.id} className="col-md-3 col-sm-6">
              <div className="product-card-new">
                <div className="product-img">
                  <img src={product.img} alt={product.name} />
                </div>
                <h5 className="mt-2">{product.name}</h5>
                <div>{[1,2,3,4,5].map(star => <span key={star} className="star">★</span>)}</div>
                <p className="price">₹{product.price}</p>
                <button className="btn-cart" onClick={()=>addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>



      {/* Testimonials */}
      <section style={{ padding: "100px 20px", textAlign: "center", position: "relative" }}>
        <div style={{ position: "relative", zIndex: 2 }}>
            <h3 style={{ color: "#f01313", marginBottom: "15px", fontWeight: "800", fontSize: "2.8rem", textTransform: "uppercase", letterSpacing: "2px" }}>Client Stories</h3>
            <p style={{ color: "black", fontSize: "1.1rem", marginBottom: "60px" }}>Discover why our customers keep coming back for the freshest cuts.</p>

            <div
              className="carousel"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "30px",
                position: "relative",
                minHeight: "420px",
              }}
            >
              {slides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`testimonial-card ${current===idx?'active':'inactive'}`}
                  style={{
                    maxWidth: "400px",
                    width: "100%",
                    padding: "50px 40px",
                    borderRadius: "24px",
                    background: "rgba(255, 255, 255, 0.03)",
                    
                  
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
                    textAlign: "center",
                    opacity: current===idx ? 1 : 0,
                    transform: current===idx ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.9)',
                    filter: current===idx ? 'blur(0px)' : 'blur(5px)',
                    transition: 'all 0.7s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    position: current===idx ? 'relative' : 'absolute',
                    zIndex: current===idx ? 10 : 1,
                  }}
                >
                  <img src={slide.img} alt={slide.name} style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover", marginTop: "10px", marginBottom: "25px", border: "4px solid rgba(255,255,255,0.1)",  }} />
                  
                  <p style={{ color: "black", fontSize: "1.15rem", fontStyle: "italic", lineHeight: "1.8", marginBottom: "25px", fontWeight: "300" }}>{slide.text}</p>
                  
                  <h3 style={{ color: "#ec1010", fontSize: "1.3rem", fontWeight: "700", margin: 0, letterSpacing: "1px" }}>{slide.name}</h3>
                  <p style={{ color: "#e74c3c", fontSize: "0.9rem", fontWeight: "600", marginTop: "5px", textTransform: "uppercase", letterSpacing: "2px" }}></p>
                </div>
              ))}
            </div>
        </div>
      </section>







<section
  style={{
    position: "relative",
    padding: "100px 20px",
    backgroundImage: `url(${image19})`,
    backgroundAttachment: window.innerWidth < 768 ? "scroll" : "fixed",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  }}
>
  {/* Overlay */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0,0.75)",
      zIndex: 1,
    }}
  ></div>

  <div className="container" style={{ position: "relative", zIndex: 2 }}>
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "40px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* LEFT INFO */}
      <div style={{ flex: "1 1 300px", color: "#fff" }}>
        <h3 style={{ marginBottom: "20px" }}>Contact Info</h3>
        <p>📍 12/321 Valluvar Street,Padi, Chennai</p>
        <p>📞 9360814468</p>
        <p>✉️ heritage@gmail.com</p>
      </div>

      {/* RIGHT FORM */}
      <div
        style={{
          flex: "1 1 400px",
          padding: "30px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <h2 style={{ color: "#fff", marginBottom: "20px" }}>
          Send Your Request
        </h2>

        <input
          type="text"
          placeholder="Name"
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Email"
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Phone"
          style={inputStyle}
        />
        <textarea
          placeholder="Message"
          rows="4"
          style={inputStyle}
        ></textarea>

        <button
          style={{
            marginTop: "10px",
            padding: "12px",
            width: "100%",
            border: "none",
            borderRadius: "25px",
            background: "#e74c3c",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          SEND NOW
        </button>
      </div>
    </div>
  </div>
</section>








<footer className="footer">
      <div className="footer-content">
        {/* About */}
        <div className="footer-section about">
          <h3>Heritage Meats</h3>
          <p>
            Fresh cuts, responsibly sourced, delivered with care. Taste the difference with our premium quality meat.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
            <li><Link to="/Blog">Blog</Link></li>
            <li><Link to="/Cart">Cart</Link></li>
            <li><Link to="/Order">Order Online</Link></li>
          </ul>
        </div>

        {/* Special Services */}
        <div className="footer-section services">
          <h4>Our Services</h4>
          <ul>
            <li>Home Delivery</li>
            <li>Custom Cuts</li>
            <li>Organic & Grass-fed Meat</li>
            <li>Weekly Specials</li>
          </ul>
        </div>

        {/* Contact & Newsletter */}
        <div className="footer-section contact">
          <h4>Contact & Newsletter</h4>
          <p>12/321,Valluvar street,padi,Chennai</p>
          <p>+91 9360814468</p>
          <p>heritage@gmail.com</p>
          <form className="newsletter">
            <input type="email" placeholder="Your email" />
            <button type="submit"><FaEnvelope /></button>
          </form>
          <br></br>
          <div className="footer-social">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Opening Hours */}
        <div className="footer-section hours">
          <h4>Opening Hours</h4>
          <ul>
            <li>Mon – Fri: 9:00 AM – 8:00 PM</li>
            <li>Saturday: 9:00 AM – 6:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {year} Premium Butcher Shop. All rights reserved.
      </div>
    </footer>
  











    




   


    

        

    </>
  );
}

export default Home;












