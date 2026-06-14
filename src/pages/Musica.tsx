import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { UilKeySkeleton, UilUnlockAlt } from '@iconscout/react-unicons';

export default function Musica() {
  const [keyInput, setKeyInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [downloadUrl, setDownloadUrl] = useState('');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulación de verificación
    setTimeout(() => {
      if (keyInput === 'LEOSAX2026') {
        setStatus('success');
        setDownloadUrl('https://example.com/download/album_leojaramillo.zip'); // URL simulada
      } else {
        setStatus('error');
      }
    }, 1000);
  };

  return (
    <div className="container" style={{ padding: '6rem 0' }}>
      <div className="glass-panel" style={{ 
        display: 'flex', 
        flexWrap: 'wrap',
        overflow: 'hidden',
        border: '1px solid var(--accent-gold)',
        maxWidth: '1000px',
        margin: '0 auto',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
      }}>
        
        {/* Left Column: Album Cover */}
        <div style={{ 
          flex: '1 1 400px', 
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem'
        }}>
          <img 
            src="/cover_album.png" 
            alt="Album Cover" 
            style={{ 
              width: '100%', 
              maxWidth: '300px', 
              aspectRatio: '1/1',
              objectFit: 'cover', 
              borderRadius: '8px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.8)'
            }} 
          />
          <h2 style={{ color: 'var(--accent-gold)', marginTop: '2rem', fontSize: '1.8rem', textAlign: 'center' }}>
            Último Lanzamiento
          </h2>
        </div>

        {/* Right Column: Download Form */}
        <div style={{ 
          flex: '1 1 400px', 
          padding: '4rem 3rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Descarga Exclusiva</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Si adquiriste el álbum físico o digital, ingresa tu código secreto (Key) para desbloquear la descarga de tu copia en alta calidad.
          </p>

          {status !== 'success' ? (
            <form onSubmit={handleVerify} style={{ position: 'relative' }}>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="key" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  <UilKeySkeleton size="20" color="var(--accent-gold)" /> Código Secreto:
                </label>
                <input 
                  type="text" 
                  id="key" 
                  className="neu-input" 
                  placeholder="Ej. XXXX-YYYY-ZZZZ" 
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  required
                  style={{ textTransform: 'uppercase', letterSpacing: '2px', padding: '15px' }}
                />
              </div>
              <button type="submit" className="neu-button" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '15px' }}>
                {status === 'loading' ? 'Verificando...' : <><UilUnlockAlt /> Desbloquear</>}
              </button>
              {status === 'error' && (
                <p style={{ color: '#ff4d4d', marginTop: '1rem', textAlign: 'center', fontWeight: 'bold' }}>
                  Código inválido o ya utilizado. Verifica e intenta nuevamente.
                </p>
              )}
            </form>
          ) : (
            <div className="animate-fade-in" style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-block', background: 'rgba(255, 215, 0, 0.1)', padding: '1rem 2rem', borderRadius: '12px', border: '1px solid var(--accent-gold)', marginBottom: '2rem' }}>
                <h2 style={{ color: 'var(--accent-gold)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <UilUnlockAlt /> ¡Acceso Concedido!
                </h2>
              </div>
              
              <div style={{ background: 'white', padding: '1rem', display: 'inline-block', borderRadius: '16px', marginBottom: '2rem' }}>
                <QRCodeSVG value={downloadUrl} size={180} />
              </div>
              <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                Escanea el código QR con tu móvil o haz clic en el botón inferior para iniciar la descarga.
              </p>
              <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
                <button className="neu-button" style={{ width: '100%', padding: '15px' }}>
                  Descargar Álbum (ZIP)
                </button>
              </a>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
