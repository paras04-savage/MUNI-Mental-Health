import React from "react";
import { Link } from "react-router-dom";
import { Brain, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <div className="footer-logo">
            <Brain className="logo-icon" />
            <span className="logo-text">MUNI</span>
          </div>
          <p className="footer-desc">
            Your trusted partner in mental health and wellness. AI-powered assessments,
            expert consultations, and personalized care.
          </p>
          <div className="social-links">
            <a href="https://facebook.com"><Facebook /></a>
            <a href="https://twitter.com"><Twitter /></a>
            <a href="https://instagram.com"><Instagram /></a>
            <a href="https://linkedin.com"><Linkedin /></a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/games">Mental Games</Link></li>
            <li><Link to="/consultation">Book Consultation</Link></li>
            <li><Link to="/assessment/history">Assessment History</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Resources</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul className="contact-info">
            <li><Mail /> support@muni.com</li>
            <li><Phone /> +91-9876543210</li>
            <li><MapPin /> Mumbai, Maharashtra, India</li>
          </ul>

          <div className="helpline-box">
            <p className="helpline-title">24/7 Crisis Helpline</p>
            <p className="helpline-number">1860 (Toll-Free)</p>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {currentYear} MUNI. All rights reserved.</p>
        <p>Made with ❤ for Mental Health Awareness</p>
      </div>
    </footer>
  );
};

export default Footer;
