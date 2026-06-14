export default function VideoSection() {
  const featuredVideo = { id: "JqakQmeBCfQ", title: "Leo Jaramillo - Sesiones" };
  const videos = [
    { id: "I7oiZuRoTT4", title: "La Kumba Sonica" },
    { id: "RzL0sYF5Jj0", title: "Teusaca Groove" },
    { id: "8gnpTofZZT4", title: "Beat One" }
  ];

  return (
    <div className="video-section container" style={{ margin: '6rem auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '3rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', margin: 0 }}>
          Videos Destacados
        </h2>
        <div style={{ width: '80px', height: '4px', background: 'var(--accent-gold)', margin: '1rem auto' }}></div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          Sesiones en vivo, producciones y más.
        </p>
      </div>

      {/* Featured Video */}
      <div className="glass-panel video-card-hover" style={{ 
        padding: '1rem', 
        borderRadius: '24px',
        background: 'rgba(15, 15, 15, 0.6)',
        border: '1px solid rgba(255, 215, 0, 0.2)',
        marginBottom: '3rem',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
      }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', aspectRatio: '21/9' }}>
          <iframe 
            src={`https://www.youtube.com/embed/${featuredVideo.id}?rel=0`}
            title={featuredVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            style={{ 
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%', 
              height: '100%',
              border: 'none',
              background: '#000'
            }}
          ></iframe>
        </div>
      </div>

      {/* Other Videos Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem'
      }}>
        {videos.map((video) => (
          <div 
            key={video.id} 
            className="glass-panel video-card-hover" 
            style={{ 
              padding: '0.8rem', 
              borderRadius: '16px',
              background: 'rgba(25, 25, 25, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.05)'
            }}
          >
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', aspectRatio: '16/9' }}>
              <iframe 
                src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                style={{ 
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%', 
                  height: '100%',
                  border: 'none',
                  background: '#000'
                }}
              ></iframe>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
