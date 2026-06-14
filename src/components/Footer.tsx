import { Link } from 'react-router-dom';
import { UilFacebook, UilInstagram, UilYoutube } from '@iconscout/react-unicons';

export default function Footer() {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-content">
        <div>
          <h3>Leo Jaramillo Sax</h3>
          <p>Sonido con alma, raíces que inspiran.</p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <a href="#"><UilFacebook /></a>
            <a href="#"><UilInstagram /></a>
            <a href="#"><UilYoutube /></a>
          </div>
        </div>
        
        <div>
          <h4>Navegación</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link to="/musica">Música</Link></li>
            <li><Link to="/saxofon">Saxofón</Link></li>
            <li><Link to="/clases">Clases</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-quote">
          <img src="https://media.newyorker.com/photos/6a15f617223cab649c4da322/master/w_2560%2Cc_limit/BRODY-SONNY-ROLLINS-POSTSCRIPT-GettyImages-1405607811.jpg" alt="Sonny Rollins" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '50%' }} />
          <p>"La música es mi propio santuario." <br/><small>- Sonny Rollins</small></p>
        </div>
      </div>
      <div className="container" style={{ textAlign: 'left', marginTop: '2rem', fontSize: '0.75rem', opacity: 0.5 }}>
        <a href="https://www.willowtree.com" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', transition: 'opacity 0.2s' }} onMouseOver={(e) => e.currentTarget.style.opacity = '1'} onMouseOut={(e) => e.currentTarget.style.opacity = '0.5'}>
          Desarrollado por 4 de willow tree media
        </a>
      </div>
    </footer>
  );
}
