import React, { useEffect, useRef } from 'react';

interface AudioPlayerProps {
  shouldPlay: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ shouldPlay }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (shouldPlay && audioRef.current) {
      // Set volume to a comfortable level
      audioRef.current.volume = 0.6;
      
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("Audio playing successfully");
          })
          .catch(error => {
            console.warn("Audio playback prevented by browser policy:", error);
          });
      }
    }
  }, [shouldPlay]);

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
      autoPlay={shouldPlay}
      className="hidden"
      // Direct link to Conan Gray - Heather
      src="https://ia800403.us.archive.org/24/items/conan-gray-heather-audio/Conan%20Gray%20-%20Heather%20%28Audio%29.mp3"
    >
      Your browser does not support the audio element.
    </audio>
  );
};