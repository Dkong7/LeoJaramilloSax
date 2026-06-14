import { useState } from 'react';
import { UilShoppingCart, UilCreditCard, UilMoneyBill, UilTrashAlt } from '@iconscout/react-unicons';

interface ClassItem {
  id: string;
  name: string;
  price: number;
  description: string;
  popular?: boolean;
}

const AVAILABLE_CLASSES: ClassItem[] = [
  { id: 'c1', name: 'Clase Individual (60 min)', price: 160000, description: 'Sesión única enfocada en tus dudas específicas de técnica o teoría.' },
  { id: 'c2', name: 'Paquete Mensual (4 Clases)', price: 560000, description: 'Plan de 4 sesiones de 60 minutos para un progreso continuo y sólido.', popular: true },
  { id: 'c3', name: 'Masterclass: Improvisación', price: 300000, description: 'Sesión avanzada de 90 minutos sobre armonía moderna y recursos de improvisación.' }
];

export default function Clases() {
  const [cart, setCart] = useState<ClassItem[]>([]);

  const addToCart = (item: ClassItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="container" style={{ padding: '6rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>Tienda de Clases</h1>
        <div style={{ width: '80px', height: '4px', background: 'var(--accent-gold)', margin: '0 auto 2rem' }}></div>
        <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
          Añade tus clases al carrito y procede al pago seguro mediante Stripe o MercadoPago.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'flex-start' }}>
        {/* Catálogo */}
        <div>
          <h2 style={{ marginBottom: '2rem', fontSize: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Selecciona tu plan</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {AVAILABLE_CLASSES.map(cls => (
              <div key={cls.id} className="glass-panel" style={{ 
                padding: '2rem', 
                border: cls.popular ? '2px solid var(--accent-gold)' : '1px solid rgba(255,255,255,0.05)',
                position: 'relative'
              }}>
                {cls.popular && (
                  <div style={{ position: 'absolute', top: '-12px', right: '20px', background: 'var(--accent-gold)', color: '#000', padding: '3px 15px', borderRadius: '15px', fontWeight: 'bold', fontSize: '0.8rem' }}>MÁS POPULAR</div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', color: cls.popular ? 'var(--accent-gold)' : 'inherit' }}>{cls.name}</h3>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5' }}>{cls.description}</p>
                    <h4 style={{ color: 'var(--text-primary)', fontSize: '1.5rem' }}>{formatPrice(cls.price)}</h4>
                  </div>
                  <button className="neu-button" onClick={() => addToCart(cls)} style={{ padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Añadir al carrito">
                    <UilShoppingCart />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carrito */}
        <div className="glass-panel" style={{ padding: '3rem 2rem', position: 'sticky', top: '100px', background: 'rgba(15, 17, 21, 0.8)', borderTop: '4px solid var(--accent-gold)' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UilShoppingCart size="30" color="var(--accent-gold)" /> Tu Carrito
          </h2>
          
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
              <UilShoppingCart size="50" style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>El carrito está vacío.</p>
            </div>
          ) : (
            <>
              <ul style={{ listStyle: 'none', margin: '2rem 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {cart.map((item, index) => (
                  <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
                    <div style={{ flex: 1, paddingRight: '1rem' }}>
                      <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.3rem' }}>{item.name}</strong>
                      <span style={{ color: 'var(--accent-gold)' }}>{formatPrice(item.price)}</span>
                    </div>
                    <button onClick={() => removeFromCart(index)} style={{ background: 'transparent', color: '#ff4d4d', border: 'none', cursor: 'pointer', padding: '5px' }} title="Eliminar">
                      <UilTrashAlt />
                    </button>
                  </li>
                ))}
              </ul>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', margin: '2rem 0', borderTop: '2px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
                <span>Total:</span>
                <span style={{ color: 'var(--accent-gold)' }}>{formatPrice(total)}</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button 
                  className="neu-button" 
                  onClick={async () => {
                    try {
                      const res = await fetch('http://209.126.77.41:3001/api/create-mercadopago-preference', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ items: cart })
                      });
                      const data = await res.json();
                      if (data.init_point) window.location.href = data.init_point;
                    } catch (error) {
                      console.error("Error MercadoPago:", error);
                      alert("Error conectando con MercadoPago");
                    }
                  }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', background: '#009ee3', color: 'white', padding: '15px', border: 'none' }}>
                  <UilMoneyBill /> Pagar con MercadoPago
                </button>
                <button 
                  className="neu-button" 
                  onClick={async () => {
                    try {
                      const res = await fetch('http://209.126.77.41:3001/api/create-stripe-checkout', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ items: cart })
                      });
                      const data = await res.json();
                      if (data.url) window.location.href = data.url;
                    } catch (error) {
                      console.error("Error Stripe:", error);
                      alert("Error conectando con Stripe");
                    }
                  }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', background: '#635bff', color: 'white', padding: '15px', border: 'none' }}>
                  <UilCreditCard /> Pagar con Stripe
                </button>
              </div>
              <p style={{ fontSize: '0.8rem', textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)' }}>
                *Pagos seguros procesados externamente. No almacenamos los datos de tu tarjeta.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
