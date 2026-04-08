



import React, { useState, useEffect,} from 'react';
import { Link } from 'react-router-dom';

import { GiMeat, GiCookingPot, GiForkKnifeSpoon } from "react-icons/gi";
import { MdDeliveryDining } from "react-icons/md";

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import icon from '../assets/images/ic.png';

import image1 from '../assets/images/a1.webp';

import image2 from '../assets/images/a2.webp';



import image3 from '../assets/images/t4.webp';
import image4 from '../assets/images/t5.webp';

import image5 from '../assets/images/t6.webp';

import image6 from '../assets/images/n5.webp';
import image7 from '../assets/images/n6.webp';
import image8 from '../assets/images/n12.webp';

import image19 from '../assets/images/pi.jpg';


import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
function About(){

  

  const [aboutImage, setAboutImage] = useState(0);

const aboutImages = [
  { top: image2, bottom: image1 }, 
  { top: image1, bottom: image2 }, 
];





  const butcherTeam = [
  { name: "Ramesh Kumar", role: "Head Butcher", photo: image3 },
  { name: "Karthick", role: "Meat Cutter", photo: image4 },
  { name: "Priya Sharma", role: "Customer Specialist", photo: image5 }
];

const year = new Date().getFullYear();


  return (
    <>


          
            <section className="about-premium-v2">
              <div className="container ap2-container">
                {/* IMAGE GALLERY */}
                <div 
                  className="ap2-image-gallery" 
                  onClick={() => setAboutImage(prev => (prev === 0 ? 1 : 0))} 
                  style={{cursor: 'pointer'}}
                >
                  <div className="ap2-image-main">
                    <img src={aboutImages[aboutImage].top} alt="Top meat" className="ap2-top-img" />
                  </div>
                  <div className="ap2-image-secondary">
                    <img src={aboutImages[aboutImage].bottom} alt="Bottom meat" className="ap2-bottom-img" />
                  </div>
                </div>

                {/* CONTENT */}
                <div className="ap2-content">
                  <h5 className="ap2-subtitle">Our Heritage Meat</h5>
                  
                  <p className="ap2-description">
                    Heritage Meats delivers only the finest cuts, handpicked by expert butchers. Experience the pinnacle of culinary excellence with meat that redefines flavor and texture.
                  </p>

                  <div className="ap2-features">
                    <div className="ap2-feature-card">
                      <div className="ap2-icon-wrapper"><GiMeat /></div>
                      <div>
                        <h4>Premium Cuts</h4>
                        <p>Hand-selected quality</p>
                      </div>
                    </div>
                    <div className="ap2-feature-card">
                      <div className="ap2-icon-wrapper"><MdDeliveryDining /></div>
                      <div>
                        <h4>Fast Delivery</h4>
                        <p>Freshness straight to you</p>
                      </div>
                    </div>
                    <div className="ap2-feature-card">
                      <div className="ap2-icon-wrapper"><GiCookingPot /></div>
                      <div>
                        <h4>Chef's Choice</h4>
                        <p>Trusted by culinary experts</p>
                      </div>
                    </div>
                    <div className="ap2-feature-card">
                      <div className="ap2-icon-wrapper"><GiForkKnifeSpoon /></div>
                      <div>
                        <h4>Ready to Savor</h4>
                        <p>Perfectly aged for taste</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ap2-action">
                    <button className="ap2-btn" onClick={() => setAboutImage(prev => (prev === 0 ? 1 : 0))}>
                      Switch Gallery
                    </button>
                    <Link to="/products" className="ap2-btn ap2-btn-outline">Explore Selection</Link>
                  </div>
                </div>
              </div>
            </section>



        
   





   <div
  style={{
    backgroundImage: `url(${image19})`, 
    backgroundAttachment: "fixed",
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "80px 20px",
    position: "relative"
  }}
>
  
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.6)"
    }}
  ></div>

  <div style={{ position: "relative", zIndex: 2 }}>
    <h2
      className="team-title"
      style={{
        color: "white",
        textAlign: "center",
        marginBottom: "40px",
        letterSpacing: "2px"
      }}
    >
      Meet Our Butcher Team
    </h2>

    <div className="team-container">
      {butcherTeam.map((member, index) => (
        <div
          className="team-card"
          key={index}
          style={{
            background: "rgba(175, 186, 188, 0.1)",
            backdropFilter: "blur(10px)",
            borderRadius: "15px",
            padding: "20px",
            color: "red",
            textAlign: "center",
            transition: "0.4s"
          }}
        >
          <img
            src={member.photo}
            alt={member.name}
            style={{
              width: "120px",
              height: "120px",
              objectFit: "cover",
              borderRadius: "50%",
              marginBottom: "15px",
              border: "3px solid #fff"
            }}
          />
          <h3 style={{ color: "#fff", fontWeight: "600" }}>
  {member.name}
</h3>

<p style={{ color: "#ea4949", fontSize: "14px" }}>
  {member.role}
</p>
        </div>
      ))}
    </div>
  </div>
</div>
  




<section class="butcher-info parallax-section py-5">
  <div class="container">

    <h2 className="team-title">Premium Cuts. Trusted Butchers</h2>
    <div class="row text-center align-items-center mt-4">

      <div class="col-md-4 mb-4 mt-4">
        <div class="info-box">
          <div class="img-wrapper">
            <img src={image6} class="info-img" alt=""/>
            <div class="smoke"></div>
          </div>
          <h5>OUR MISSION</h5>
          <p>Fresh cuts delivered with quality and trust.</p>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="info-box">
          <div class="img-wrapper">
            <img src={image7}class="info-img" alt=""/>
            <div class="smoke"></div>
          </div>
          <h5>OUR HISTORY</h5>
          <p>Years of tradition in premium meat craftsmanship.</p>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="info-box">
          <div class="img-wrapper">
            <img src={image8} class="info-img" alt=""/>
            <div class="smoke"></div>
          </div>
          <h5>WHAT WE DO</h5>
          <p>We serve hygienic, organic and juicy meat cuts.</p>
        </div>
      </div>

    </div>
  </div>
</section>







<section className="stats-section py-5">
  <div className="container">
    <div className="row text-center g-4">

      {/* ITEM 1 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>150</h1>
          <div className="stat-label">CUSTOMER’S</div>
        </div>
      </div>

      {/* ITEM 2 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>63</h1>
          <div className="stat-label">MEATS TYPE’S</div>
        </div>
      </div>

      {/* ITEM 3 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>82</h1>
          <div className="stat-label">ORGANIC FARM’S</div>
        </div>
      </div>

      {/* ITEM 4 */}
      <div className="col-lg-3 col-md-6">
        <div className="stat-box">
          <h1>50</h1>
          <div className="stat-label">OUTLET’S</div>
        </div>
      </div>

    </div>
  </div>
</section>











<br></br>
<br></br>








    
   
          

    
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

export default About;




















