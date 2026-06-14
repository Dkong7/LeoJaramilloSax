import MusicPlayer from '../components/MusicPlayer';

export default function SecretAlbum() {
  return (
    <div style={{
      background: "radial-gradient(circle at center, #2a1b12 0%, #0a0604 100%)",
      color: "#d4af37", // Gold tone
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "30px",
      fontFamily: "'Courier New', Courier, monospace"
    }}>

      <h1 style={{ 
        fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
        color: '#d4af37',
        textShadow: '0 0 20px rgba(212, 175, 55, 0.5)', 
        marginBottom: '10px',
        letterSpacing: '2px'
      }}>
        &lt;blacksignal&gt;
      </h1>

      <p style={{ 
        maxWidth: '600px', 
        fontSize: '1.2rem', 
        marginBottom: '40px', 
        color: '#aa8c5a',
        lineHeight: '1.6'
      }}>
        /* from my soul */<br/>
        This frequency is unlisted.<br/>
        You have tuned in.
      </p>

      {/* Integrate the Winamp style MusicPlayer */}
      <MusicPlayer />

      <div style={{ marginTop: "40px", display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
        <a href="https://drive.google.com/drive/folders/15nAiiVmwlpXo1Tl1d-JbD2RIJAFEXcFV?usp=sharing"
           target="_blank"
           rel="noreferrer"
           style={{
             background: "linear-gradient(to bottom, #d4af37, #b8860b)",
             color: "#0a0604",
             padding: "15px 30px",
             textDecoration: "none",
             fontWeight: "bold",
             borderRadius: "5px",
             textTransform: "uppercase",
             letterSpacing: "1px",
             boxShadow: '0 10px 20px rgba(0,0,0,0.8)',
             display: 'inline-block',
             border: '1px solid #ffdf00'
           }}>
           DOWNLOAD FREQUENCIES
        </a>
      </div>
    </div>
  );
}
