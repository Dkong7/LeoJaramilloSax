import { useState } from 'react';

export default function Contacto() {
  const [formData, setFormData] = useState({
    motivo: 'contratacion',
    nombre: '',
    email: '',
    mensaje: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Enviando...');
    
    try {
      // Simulación de envío a PocketBase
      // const record = await pb.collection('contacts').create(formData);
      setTimeout(() => {
        setStatus('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
        setFormData({ motivo: 'contratacion', nombre: '', email: '', mensaje: '' });
      }, 1000);
    } catch (error) {
      console.error(error);
      setStatus('Error al enviar el mensaje. Intenta nuevamente.');
    }
  };

  return (
    <section style={{ 
      backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.8), rgba(15, 17, 21, 0.8)), url(/contactoBack.png)', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 0'
    }}>
      <div className="container" style={{ width: '100%' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Ponte en Contacto</h1>
        
        <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="motivo">Motivo del Contacto</label>
            <select 
              id="motivo" 
              name="motivo" 
              className="neu-input" 
              value={formData.motivo} 
              onChange={handleChange}
            >
              <option value="contratacion">Contratación (Shows / Eventos)</option>
              <option value="clases">Clases Privadas</option>
              <option value="colaboracion">Colaboración Musical</option>
              <option value="prensa">Prensa / Medios</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="nombre">Tu Nombre</label>
            <input 
              type="text" 
              id="nombre" 
              name="nombre" 
              className="neu-input" 
              placeholder="Ej. Juan Pérez"
              value={formData.nombre}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              className="neu-input" 
              placeholder="tu@correo.com"
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea 
              id="mensaje" 
              name="mensaje" 
              className="neu-input" 
              placeholder="Escribe tu mensaje aquí..."
              value={formData.mensaje}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button type="submit" className="neu-button" style={{ width: '100%' }}>
              Enviar Mensaje
            </button>
          </div>
          
          {status && <p style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--accent-gold)' }}>{status}</p>}
        </form>
      </div>
      </div>
    </section>
  );
}
