import React, { useEffect, useRef, useState } from "react";
import forestMp3 from "../../assets/sounds/EuropeanPrimevalForest.mp3";
import "./style.css";

const AmbientAudio = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userMutedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(forestMp3);
    audio.loop = true;
    audio.volume = 0.32;
    audio.preload = "auto";
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    const tryAutoplay = () => {
      if (userMutedRef.current || !audioRef.current) return;
      audioRef.current
        .play()
        .then(() => {
          removeUnlockListeners();
        })
        .catch(() => {
          // Browser blocked unmuted autoplay until first user gesture
        });
    };

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", tryAutoplay);
      window.removeEventListener("keydown", tryAutoplay);
      window.removeEventListener("touchstart", tryAutoplay);
    };

    window.addEventListener("pointerdown", tryAutoplay, { passive: true });
    window.addEventListener("keydown", tryAutoplay, { passive: true });
    window.addEventListener("touchstart", tryAutoplay, { passive: true });

    // Attempt immediate playback on load
    tryAutoplay();

    return () => {
      removeUnlockListeners();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleAmbient = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userMutedRef.current = true;
      audio.pause();
    } else {
      userMutedRef.current = false;
      audio.play().catch(() => {});
    }
  };

  return (
    <button
      type="button"
      className={`nav_ac ambient_toggle ${isPlaying ? "is_playing" : ""}`}
      onClick={toggleAmbient}
      title={isPlaying ? "Mute Forest Ambience" : "Play Forest Ambience"}
      aria-label={isPlaying ? "Mute Forest Ambience" : "Play Forest Ambience"}
    >
      <span className="ambient_bars" aria-hidden="true">
        <span className="bar b1" />
        <span className="bar b2" />
        <span className="bar b3" />
      </span>
      <span className="ambient_label d-none d-sm-inline">
        {isPlaying ? "AMBIENT ON" : "AMBIENT OFF"}
      </span>
    </button>
  );
};

export default AmbientAudio;
