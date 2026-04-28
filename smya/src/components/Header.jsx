import React from 'react';
import styles from './Header.module.css';
import logo from '../assets/logo.png';

const Header = () => (
  <header className={styles.header}>
    <img src={logo} alt="Hotel Logo" className={styles.logo} />
    <nav>
      <ul className={styles.navList}>
        <li><a href="#accueil">Accueil</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#chambres">Chambres</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
);

export default Header;
