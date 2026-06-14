import { UilStar, UilMusic, UilMicrophone, UilCompactDisc, UilTagAlt } from '@iconscout/react-unicons';

export default function Saxofon() {
  return (
    <div style={{ 
      position: 'relative', 
      minHeight: '100vh',
      backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(10,10,12,0.8) 50%, rgba(10,10,12,0.95) 100%), url("/los3.png")',
      backgroundSize: 'cover',
      backgroundPosition: 'left center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      padding: '4rem 2rem'
    }}>
      
      <div style={{ 
        maxWidth: '700px', 
        width: '100%', 
        position: 'relative', 
        zIndex: 2,
        marginRight: '2%', // Margin for larger screens
        animation: 'fadeInRight 1s ease-out'
      }}>
        
        <h1 style={{ 
          textAlign: 'right', 
          marginBottom: '2rem', 
          fontSize: 'clamp(3rem, 5vw, 4.5rem)', 
          color: 'var(--accent-gold)',
          textTransform: 'uppercase',
          letterSpacing: '3px',
          textShadow: '0 10px 20px rgba(0,0,0,0.8)'
        }}>
          Equipamiento
        </h1>
        
        <div className="glass-panel" style={{ 
          padding: '3rem', 
          background: 'rgba(20, 22, 28, 0.6)', 
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,215,0,0.1)',
          borderRight: '4px solid var(--accent-gold)',
          boxShadow: '-10px 10px 30px rgba(0,0,0,0.5)'
        }}>
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.8rem' }}>
            <UilStar color="var(--accent-gold)" size="30" /> 
            Mi Sonido
          </h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd' }}>
            Cada saxofón tiene su propia voz y personalidad. Estos son los instrumentos que me acompañan para crear mi sonido y explorar nuevas frecuencias, desde el brillo del jazz contemporáneo hasta la profundidad de los sonidos urbanos.
          </p>
          
          <h3 style={{ marginTop: '2rem', marginBottom: '1.5rem', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.4rem' }}>
            <UilMusic size="25" /> Setup Principal
          </h3>
          <ul style={{ lineHeight: '2.8', listStyle: 'none', padding: 0, fontSize: '1.05rem' }}>
            <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><UilMusic size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong style={{ color: '#fff' }}>Saxo Alto:</strong> Conn 6m Ladyface — <em style={{ color: '#aaa' }}>Boquilla:</em> Rico Metalite 7</li>
            <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><UilMusic size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong style={{ color: '#fff' }}>Saxo Soprano:</strong> Yamaha 62 — <em style={{ color: '#aaa' }}>Boquilla:</em> Meyer</li>
            <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><UilMusic size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong style={{ color: '#fff' }}>Saxo Tenor:</strong> Julius Keilwerth — <em style={{ color: '#aaa' }}>Boquilla:</em> Lawton 9</li>
            <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><UilCompactDisc size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong style={{ color: '#fff' }}>Cañas:</strong> Plasticover, Vandoren ZZ</li>
            <li style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><UilMicrophone size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong style={{ color: '#fff' }}>Micrófono en vivo:</strong> AMT Wi5IIC</li>
          </ul>

          <div className="neu-card" style={{ marginTop: '3rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--accent-gold)', padding: '2rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.3rem', color: '#fff' }}>
              <UilTagAlt color="var(--accent-gold)" /> Asesoría de Setup y Compra
            </h4>
            <p style={{ marginTop: '1rem', marginBottom: '1.5rem', color: '#aaa', lineHeight: '1.6' }}>
              ¿Buscas mejorar tu sonido o comprar tu primer saxofón? Te ofrezco asesoría personalizada para encontrar la boquilla, caña o instrumento ideal.
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ color: 'var(--accent-gold)', fontSize: '2.2rem', margin: 0 }}>$150.000 <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>COP</span></h2>
              <button className="neu-button" style={{ padding: '10px 25px' }}>Reservar Asesoría</button>
            </div>
          </div>
        </div>

      </div>
      
      <style>{`
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        /* Media query para móviles: El texto pasa al centro/abajo si la pantalla es muy pequeña */
        @media (max-width: 900px) {
          div[style*="justify-content: flex-end"] {
            justify-content: center !important;
            background-image: linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(10,10,12,0.9) 60%, rgba(10,10,12,1) 100%), url("/los3.png") !important;
            background-position: top center !important;
            padding-top: 250px !important;
          }
          div[style*="margin-right: 2%"] {
            margin-right: 0 !important;
          }
          h1[style*="text-align: right"] {
            text-align: center !important;
          }
        }
      `}</style>
    </div>
  );
}
