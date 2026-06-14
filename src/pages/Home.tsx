import { Link } from 'react-router-dom';
import MusicPlayer from '../components/MusicPlayer';
import VideoSection from '../components/VideoSection';

export default function Home() {
  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-grid container">
          <div className="hero-text animate-fade-in">
            <div className="hero-logo">
              <img src="/fondo.png" alt="Logo Fondo" className="logo-fondo" />
              <img src="/letra.png" alt="Logo Letra" className="logo-letra" />
            </div>
            
            <div className="glass-panel" style={{ padding: '2rem', display: 'inline-block', background: 'rgba(15, 17, 21, 0.65)', width: '100%', maxWidth: '900px' }}>
              <span className="hero-subtitle">Saxofonista • Compositor • Productor</span>
              <p style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '2.5rem', lineHeight: '1.1', fontWeight: 700, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                Sonido con alma, <br />
                <span style={{ color: 'var(--text-primary)' }}>raíces que inspiran.</span>
              </p>
              
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/contacto">
                  <button className="neu-button">Contratar Ahora</button>
                </Link>
                <Link to="/musica">
                  <button className="neu-button" style={{ background: 'transparent', boxShadow: 'var(--neu-shadow-inset)' }}>
                    Escuchar Música
                  </button>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Columna derecha vacía porque Leo está en el background image */}
          <div></div>
        </div>
      </section>

      <div className="container">
        {/* Music Player Section */}
      <MusicPlayer />

      {/* Videos Section */}
      <VideoSection />

      {/* Clases Privadas Resumen */}
      <section className="container" style={{ margin: '6rem auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>Clases de Saxofón</h2>
        <div style={{ width: '80px', height: '4px', background: 'var(--accent-gold)', margin: '0 auto 2rem' }}></div>
        <p style={{ maxWidth: '700px', margin: '0 auto 4rem', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
          Eleva tu nivel. Aprende los secretos del instrumento, técnicas avanzadas de respiración, improvisación y teoría musical adaptada a tus objetivos.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'stretch' }}>
          
          <div className="glass-panel hover-card" style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Clase Individual</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', minHeight: '60px' }}>Sesión única de 60 minutos enfocada en tus dudas específicas.</p>
            <h2 style={{ color: 'var(--accent-gold)', fontSize: '2.5rem', margin: 'auto 0 2rem' }}>$160.000 <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>COP</span></h2>
          </div>

          <div className="glass-panel hover-card" style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', border: '2px solid var(--accent-gold)', transform: 'scale(1.05)', position: 'relative', zIndex: 2, background: 'rgba(25, 25, 25, 0.8)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-gold)', color: '#000', padding: '5px 20px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.9rem' }}>MÁS POPULAR</div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--accent-gold)' }}>Paquete Mensual</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', minHeight: '60px' }}>Plan de 4 sesiones de 60 minutos para un progreso continuo y sólido.</p>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '3rem', margin: 'auto 0 2rem' }}>$560.000 <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>COP</span></h2>
          </div>

          <div className="glass-panel hover-card" style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Masterclass</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', minHeight: '60px' }}>Sesión avanzada de 90 minutos sobre improvisación y armonía moderna.</p>
            <h2 style={{ color: 'var(--accent-gold)', fontSize: '2.5rem', margin: 'auto 0 2rem' }}>$300.000 <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>COP</span></h2>
          </div>

        </div>
        
        <div style={{ marginTop: '4rem' }}>
          <Link to="/clases">
            <button className="neu-button" style={{ fontSize: '1.2rem', padding: '15px 40px' }}>Inscribirse Ahora (Ir a Tienda)</button>
          </Link>
        </div>
      </section>
      </div>
    </div>
  );
}
