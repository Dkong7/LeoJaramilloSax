import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">
          <img src="/fondo.png" alt="Logo Fondo" className="logo-fondo" />
          <img src="/letra.png" alt="Logo Letra" className="logo-letra" />
        </Link>
        <ul className="nav-links">
          <li><Link to="/musica" className={isActive('/musica')}>Música</Link></li>
          <li><Link to="/saxofon" className={isActive('/saxofon')}>Saxofón</Link></li>
          <li><Link to="/clases" className={isActive('/clases')}>Clases</Link></li>
          <li><Link to="/management" className={isActive('/management')}>Management</Link></li>
          <li><Link to="/contacto" className={isActive('/contacto')}>Contacto</Link></li>
        </ul>
      </div>
    </nav>
  );
}
