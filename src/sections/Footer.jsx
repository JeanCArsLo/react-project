import React from 'react';
import '../styles/sections.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <p className="footer__copy">
          &#169; {new Date().getFullYear()} NexGen. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
