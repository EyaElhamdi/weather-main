import React from 'react';
import { Link } from 'react-router-dom';
import '../style/NavBar.css';

export default function NavBar() {
  return (
    <nav className="navbar">
      <ul>
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/weather">Météo</Link></li>
        <li><Link to="/about">A propos</Link></li>
        <li><Link to="/login">S'authentifier</Link></li>
      </ul>
    </nav>
  );
}
