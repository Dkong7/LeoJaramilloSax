import { Link } from 'react-router-dom';
import { UilMicrophone, UilRecordAudio, UilUsersAlt, UilHeadphones, UilEnvelope } from '@iconscout/react-unicons';

export default function Management() {
  return (
    <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--accent-gold)' }}>Management & Booking</h1>
      <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 4rem', color: 'var(--text-secondary)' }}>
        Lleva la elegancia y la energía del saxofón a tu próximo evento. Disponible para festivales, bodas premium, eventos corporativos y grabaciones de estudio de alta gama.
      </p>
      
      <div className="hero-grid" style={{ gap: '2rem', marginBottom: '4rem', textAlign: 'left' }}>
        <div className="glass-panel" style={{ padding: '3rem 2rem', borderTop: '4px solid var(--accent-gold)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--accent-gold)', padding: '10px', borderRadius: '50%', color: '#000', display: 'flex' }}>
              <UilMicrophone size="30" />
            </div>
            <h2 style={{ margin: 0 }}>Shows en Vivo</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Experiencias musicales inolvidables adaptadas a tu evento.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.5' }}>
            <li><UilUsersAlt size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong>Solista:</strong> Saxofón con pistas HQ</li>
            <li><UilUsersAlt size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong>Dúo/Trío:</strong> Formato íntimo acústico</li>
            <li><UilUsersAlt size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong>Cuarteto:</strong> Jazz clásico y contemporáneo</li>
            <li><UilHeadphones size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong>Live Sax:</strong> Acompañamiento explosivo para DJs</li>
          </ul>
        </div>

        <div className="glass-panel" style={{ padding: '3rem 2rem', borderTop: '4px solid var(--accent-gold)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--accent-gold)', padding: '10px', borderRadius: '50%', color: '#000', display: 'flex' }}>
              <UilRecordAudio size="30" />
            </div>
            <h2 style={{ margin: 0 }}>Servicios de Estudio</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Grabación profesional de saxofón para artistas, productores y agencias.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.5' }}>
            <li><UilRecordAudio size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong>Grabación Remota:</strong> Tracks entregados en HQ</li>
            <li><UilRecordAudio size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong>Arreglos de Vientos:</strong> Composición de brass</li>
            <li><UilRecordAudio size="20" color="var(--accent-gold)" style={{ verticalAlign: 'middle', marginRight: '10px' }} /> <strong>Mezcla:</strong> Stems listos para integrar</li>
          </ul>
        </div>
      </div>

      <div className="neu-card" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', border: '1px solid var(--accent-gold)' }}>
        <UilEnvelope size="50" color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>¿Listo para agendar?</h2>
        <p style={{ marginBottom: '2.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
          Contáctanos para revisar disponibilidad, requerimientos técnicos y presupuestos personalizados para tu proyecto o evento.
        </p>
        <Link to="/contacto">
          <button className="neu-button" style={{ fontSize: '1.2rem', padding: '16px 40px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <UilEnvelope /> Solicitar Presupuesto
          </button>
        </Link>
      </div>
    </div>
  );
}
