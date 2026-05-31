import React, { useState } from 'react';
import { NAV_LINKS } from '../constants/siteData';
import { useScroll, useScrollSpy } from '../hooks/useScroll';
import '../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useScroll(50);
  const activeSection = useScrollSpy(NAV_LINKS.map(link => link.id));

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`header ${isScrolled ? 'scroll-header' : ''}`} id="header">
      <nav className="nav container">
        <a href="#hero" className="nav__logo">
          Nex<span>Gen</span>
        </a>

        <div className={`nav__menu ${isMenuOpen ? 'show-menu' : ''}`} id="nav-menu">
          <ul className="nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="nav__item">
                <a
                  href={`#${link.id}`}
                  className={`nav__link ${activeSection === link.id ? 'active-link' : ''}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__close" id="nav-close" onClick={toggleMenu}>
            <i className="close-icon">&times;</i>
          </div>
        </div>

        <div className="nav__toggle" id="nav-toggle" onClick={toggleMenu}>
          <i className="menu-icon">&#9776;</i>
        </div>
      </nav>
    </header>
  );
};

export default Header;
