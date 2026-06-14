import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Musica from './pages/Musica';
import Saxofon from './pages/Saxofon';
import Clases from './pages/Clases';
import Contacto from './pages/Contacto';
import Management from './pages/Management';
import SecretAlbum from './pages/SecretAlbum';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/musica" element={<Musica />} />
          <Route path="/saxofon" element={<Saxofon />} />
          <Route path="/clases" element={<Clases />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/management" element={<Management />} />
          <Route path="/blacksignal8472" element={<SecretAlbum />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
