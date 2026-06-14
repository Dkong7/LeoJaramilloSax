import { useState, useRef, useEffect } from 'react';

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState("00:00");
  const [currentTime, setCurrentTime] = useState("00:00");
  const audioRef = useRef<HTMLAudioElement>(null);

  const tracks = [
    { title: "Freedom Frequencies", src: "/freedom_frequencies.mp3" },
    { title: "Trend Sour", src: "/trend_sour.mp3" }
  ];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playTrack = (index: number) => {
    setCurrentTrack(index);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.src = tracks[index].src;
      audioRef.current.play();
    }
  };

  const stopPlay = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(formatTime(audioRef.current.currentTime));
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(formatTime(audioRef.current.duration));
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '4rem auto', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        background: '#292c37', 
        border: '3px outset #5a5a6a', 
        padding: '5px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
        width: '100%',
        maxWidth: '500px',
        gap: '5px',
        alignItems: 'stretch'
      }}>
        
        {/* Top Bar */}
        <div style={{ 
          background: 'linear-gradient(90deg, #182046 0%, #303b78 100%)', 
          height: '24px', 
          border: '2px outset #5a5a6a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 10px',
          color: '#fff',
          fontSize: '12px',
          fontWeight: 'bold',
          letterSpacing: '1px'
        }}>
          <span>WINAMP</span>
          <div style={{ display: 'flex', gap: '2px' }}>
            <span style={{ cursor: 'pointer' }}>_</span>
            <span style={{ cursor: 'pointer' }}>X</span>
          </div>
        </div>

        {/* Album Cover Top Priority */}
        <div style={{ 
          width: '100%', 
          aspectRatio: '1/1',
          border: '2px inset #5a5a6a', 
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <img src="/cover_album.png" alt="Album Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          
          {/* Subtle overlay when playing */}
          {isPlaying && (
            <div style={{ 
              position: 'absolute', 
              bottom: '10px', right: '10px', 
              color: '#0f0', 
              textShadow: '0 0 5px #0f0',
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: '1.2rem',
              animation: 'blink 1s infinite'
            }}>
              ▶
            </div>
          )}
        </div>

        {/* Winamp Controls Bottom */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          
          {/* Main Display Area */}
          <div style={{ 
            display: 'flex', 
            background: '#000', 
            border: '2px inset #5a5a6a',
            padding: '10px',
            height: '85px',
            gap: '15px'
          }}>
            {/* Time */}
            <div style={{ width: '90px', color: '#0f0', fontFamily: "'Courier New', Courier, monospace", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <div style={{ fontSize: '2.2rem', lineHeight: '1', textShadow: '0 0 5px #0f0' }}>
                {currentTime}
              </div>
            </div>
            
            {/* Track Info */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden' }}>
              <div style={{ color: '#0f0', fontFamily: "'Courier New', Courier, monospace", fontSize: '0.9rem', whiteSpace: 'nowrap', textShadow: '0 0 3px #0f0' }}>
                {currentTrack + 1}. {tracks[currentTrack].title} ({duration})
              </div>
              <div style={{ display: 'flex', gap: '15px', color: '#0f0', fontFamily: "'Courier New', Courier, monospace", fontSize: '0.8rem' }}>
                <span>192 kbps</span>
                <span>44 kHz</span>
                <span style={{ color: '#0f0', fontWeight: 'bold' }}>STEREO</span>
              </div>
            </div>
          </div>

          <audio 
            ref={audioRef} 
            src={tracks[currentTrack].src} 
            onEnded={() => playTrack((currentTrack + 1) % tracks.length)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
          />

          {/* Buttons Row */}
          <div style={{ display: 'flex', gap: '5px', background: '#383b45', padding: '5px', border: '2px inset #5a5a6a' }}>
            <button 
              onClick={() => playTrack((currentTrack - 1 + tracks.length) % tracks.length)}
              style={{ flex: 1, background: '#d1d1d1', border: '2px outset #fff', padding: '5px 0', cursor: 'pointer', fontWeight: 'bold', color: '#000' }}
            >
              |◄
            </button>
            <button 
              onClick={togglePlay}
              style={{ flex: 2, background: '#d1d1d1', border: '2px outset #fff', padding: '5px 0', cursor: 'pointer', fontWeight: 'bold', color: '#000' }}
            >
              {isPlaying ? '||' : '►'}
            </button>
            <button 
              onClick={stopPlay}
              style={{ flex: 1, background: '#d1d1d1', border: '2px outset #fff', padding: '5px 0', cursor: 'pointer', fontWeight: 'bold', color: '#000' }}
            >
              ■
            </button>
            <button 
              onClick={() => playTrack((currentTrack + 1) % tracks.length)}
              style={{ flex: 1, background: '#d1d1d1', border: '2px outset #fff', padding: '5px 0', cursor: 'pointer', fontWeight: 'bold', color: '#000' }}
            >
              ►|
            </button>
            <button 
              style={{ flex: 1, background: '#d1d1d1', border: '2px outset #fff', padding: '5px 0', cursor: 'pointer', fontWeight: 'bold', color: '#000' }}
            >
              ⏏
            </button>
          </div>

          {/* Playlist */}
          <div style={{ border: '2px inset #5a5a6a', background: '#111', height: '80px', overflowY: 'auto' }}>
            {tracks.map((track, idx) => (
              <div 
                key={idx} 
                onClick={() => playTrack(idx)}
                style={{ 
                  fontFamily: "'Courier New', Courier, monospace",
                  fontSize: '0.9rem',
                  padding: '6px 10px', 
                  cursor: 'pointer', 
                  background: currentTrack === idx ? '#000080' : 'transparent',
                  color: currentTrack === idx ? '#fff' : '#0f0',
                  userSelect: 'none',
                  borderBottom: '1px solid #222'
                }}
              >
                {idx + 1}. {track.title}
              </div>
            ))}
          </div>

        </div>
      </div>
      <style>{`
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
