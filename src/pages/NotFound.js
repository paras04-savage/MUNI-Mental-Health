import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import "../styles/NotFound.css";

const NotFound = () => {
  return (
<div className="notfound-container">
      <div className="notfound-box">
        <h1 className="notfound-title">404</h1>
        <h2 className="notfound-subtitle">Page Not Found</h2>
        <p className="notfound-text">यह पेज मौजूद नहीं है</p>

        <div className="notfound-actions">
          <Link to="/" className="notfound-link">
            <Home size={18}/>
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="notfound-button"
          >
            <ArrowLeft size={18}/>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;