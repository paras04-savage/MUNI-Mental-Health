import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon"></span>
          <span className="logo-text">MUNI</span>
        </Link>

        {/* Navigation */}
        <ul className="navbar-links">
          <li>
            <Link className={isActive('/dashboard') ? 'active-link' : ''} to="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link className={isActive('/games') ? 'active-link' : ''} to="/games">Games</Link>
          </li>
          <li>
            <Link className={isActive('/consultation') ? 'active-link' : ''} to="/consultation">Consultation</Link>
          </li>
        </ul>

        {/* Buttons */}
        <div className="navbar-auth">
          <Link to="/login" className="signin-btn">Sign In</Link>
          <Link to="/register" className="signup-btn">Get Started</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;


// // src/components/Navbar.jsx
// import React from "react";
// import { Link } from "react-router-dom";
// import "./Navbar.css";

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       <div className="navbar-inner">
//         {/* Logo */}
//         <Link to="/" className="navbar-logo">
//           <div className="logo_mark"></div>
//           <span className="logo-text">MUNI</span>
//         </Link>

//         {/* Links */}
//         <ul className="navbar-links">
//           <li>
//             <a href="#hero">Home</a>
//           </li>
//           <li>
//             <a href="#about">About</a>
//           </li>
//           <li>
//             <a href="#reviews">Reviews</a>
//           </li>
//           <li>
//             <a href="#contact">Contact us</a>
//           </li>
//         </ul>

//         {/* CTA */}
//         <div className="navbar-cta">
//           <Link to="/register" className="btn-get-started">
//             Get Started
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;