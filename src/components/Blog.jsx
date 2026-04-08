


import React, { useState, useEffect,} from 'react';
import { Link } from 'react-router-dom';



import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import icon from '../assets/images/ic.png';

import image1 from '../assets/images/b1.jpg';
import image2 from '../assets/images/i6.jpg';
import image3 from '../assets/images/b3.jpg';
import image4 from '../assets/images/b4.jpg';
import image5 from '../assets/images/b5.jpg';
import image6 from '../assets/images/i5.jpg';



import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa";


function Blog (){

  
const blogData = [
    {
      title: "How to Choose Fresh Meat",
      desc: "Learn how to identify fresh and high-quality meat like a pro butcher.",
      image: image1
    },
    {
      title: "Top 5 Cooking Tips for Juicy Meat",
      desc: "Simple techniques to make your meat tender and flavorful every time.",
      image: image2
    },
    {
      title: "Why Organic Meat Matters",
      desc: "Discover the benefits of choosing organic and ethically sourced meat.",
      image: image3
    },
    {
      title: "Perfect Cuts for Every Recipe",
      desc: "Choose the right cut of meat for your favorite dishes.",
      image: image4
    },
    {
      title: "Storage Tips to Keep Meat Fresh",
      desc: "Best practices to store meat safely and maintain freshness.",
      image: image5
    },
    {
      title: "Secrets from Professional Butchers",
      desc: "Insider tips used by expert butchers every day.",
      image: image6
    }
  ];

  
const year = new Date().getFullYear();

  return (
    <>



  
    <section className="blog-section py-5">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="blog-title">Our Meat Expertise & Tips</h2>
          <p className="blog-subtitle">
            Learn, cook, and enjoy premium meat like a professional
          </p>
        </div>

        {/* Blog Grid */}
        <div className="row g-4">
          {blogData.map((blog, index) => (
            <div className="col-md-4" key={index}>
              <div className="blog-card">

                <div className="blog-img-wrapper">
                  <img src={blog.image} alt={blog.title} />
                </div>

                <div className="blog-content">
                  <h5>{blog.title}</h5>
                  <p>{blog.desc}</p>
                  <Link to="/BlogDetails" className="read-btn">
                    Read More →
                  </Link>
                </div>

              </div>
            </div>
          ))}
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

export default Blog;




















