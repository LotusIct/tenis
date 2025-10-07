import React from 'react';
import './Header.css';
import { FaHome, FaShoppingCart, FaInstagram, FaFacebook } from 'react-icons/fa';
import logo from '../assets/logo.png'; 
function Header() {
  return (
    <header className="main-header">
      <div className="logo">
        <img src={logo} alt="SneakerStore Logo" />
      </div>
      <nav>
        <ul>
          <li>
            <a href="/" title="Home" aria-label="Home">
              <FaHome size={20} />
            </a>
          </li>
          <li>
            <a href="/cart" title="Carrinho" aria-label="Carrinho">
              <FaShoppingCart size={20} />
            </a>
          </li>
          <li>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" title="Instagram" aria-label="Instagram">
              <FaInstagram size={20} />
            </a>
          </li>
          <li>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook" aria-label="Facebook">
              <FaFacebook size={20} />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
