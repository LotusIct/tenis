import React from 'react';
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faFacebookF, faTiktok } from '@fortawesome/free-brands-svg-icons';

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div>
          <h4>Informações de contato</h4>
          <p>Endereço: Rua dos Sneakers, 123</p>
          <p>Email: contato@sneakerstore.com</p>
          <p>Horário: Seg-Sex das 9h às 18h</p>
        </div>

        <div>
          <h4>Inscreva-se</h4>
          <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Seu email" />
            <button type="submit">Inscrever</button>
          </form>

          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={faTiktok} />
            </a>
          </div>
        </div>
      </div>

      <p className="copyright">
        &copy; {new Date().getFullYear()} Solea. Todos os direitos reservados.
      </p>
    </footer>
  );
}

export default Footer;
