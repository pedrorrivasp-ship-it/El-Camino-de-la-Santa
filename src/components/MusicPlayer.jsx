import React, { useEffect, useRef, useState } from 'react';
import './MusicPlayer.css';

function MusicPlayer({ src = '/music/La Pucelle.mp3', title = 'La Pucelle' }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Attempt autoplay on first user interaction anywhere on the page
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        setHasInteracted(true);
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => console.log('Autoplay preventer:', err));
      }
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [hasInteracted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error('Audio play error:', err));
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="music-player-widget">
      <audio
        ref={audioRef}
        src={encodeURI(src)}
        loop
        preload="auto"
      />

      <div className="music-controls">
        <button
          type="button"
          className={`music-btn ${isPlaying ? 'is-playing' : ''}`}
          onClick={togglePlay}
          title={isPlaying ? 'Pausar música (La Pucelle)' : 'Reproducir música (La Pucelle)'}
        >
          {isPlaying ? (
            <span className="music-icon">🎵</span>
          ) : (
            <span className="music-icon muted-icon">🔇</span>
          )}
          <span className="music-label">{isPlaying ? 'La Pucelle' : 'Música'}</span>

          {isPlaying && (
            <span className="equalizer-bars">
              <span className="bar b1"></span>
              <span className="bar b2"></span>
              <span className="bar b3"></span>
            </span>
          )}
        </button>

        <button
          type="button"
          className="volume-toggle-btn"
          onClick={() => setShowVolume(!showVolume)}
          title="Ajustar volumen"
        >
          {isMuted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
        </button>

        {showVolume && (
          <div className="volume-popover">
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
            <button type="button" className="mute-btn" onClick={toggleMute}>
              {isMuted ? 'Dessilenciar' : 'Silenciar'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MusicPlayer;
