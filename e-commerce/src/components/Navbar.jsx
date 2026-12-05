
import React from "react";
import { Link } from "react-router-dom";
// import "./Navbar.css";

const Navbar = ({loggedUser, setloggedUser}) => {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid px-4">

        {/* Logo */}
        <Link className="navbar-brand logo" to="/">
          <span className="logo-icon"></span>
          Shoping<span className="logo-highlight">Zone</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Items */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <div className="navbar-actions ms-auto">

            <span className="username">
              <i className="bi bi-person-circle"></i>
              {loggedUser?.name}
            </span>

            <Link to="/cart" className="cart-btn">
              <i className="bi bi-cart3"></i>
              Cart
              <span className="cart-badge">0</span>
            </Link>

            <button className="theme-btn">
              <i className="bi bi-moon-stars"></i>
              Theme
            </button>

            <button className="logout-btn"  onClick={()=>setloggedUser('')}>
              <i className="bi bi-box-arrow-right"></i>
              Logout
            </button>

          </div>
        </div>
      </div>  
    </nav>
  );
};

export default Navbar;
