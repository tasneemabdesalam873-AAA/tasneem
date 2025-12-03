import React, { useState, useRef, useEffect } from 'react';
import { SweaterPage } from './components/SweaterPage';
import { LetterPage } from './components/LetterPage';
import { StartPage } from './components/StartPage';
import { AudioPlayer } from './components/AudioPlayer';

const BackgroundHearts = () => {
  // Increased to 80 hearts for "alot of small babypink hearts"
  const hearts = useRef(Array.from({ length: 80 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    opacity: 0.3 + Math.random() * 0.4,
    size: 8 + Math.random() * 12, // Slightly varying small sizes
  }))).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-200 animate-pulse"
          style={{
            left: heart.left,
            top: heart.top,
            fontSize: `${heart.size}px`,
            animationDelay: heart.animationDelay,
            opacity: heart.opacity,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  
  // This ref helps us manage the transition and audio start
  const handleStart = () => {
    setIsPlaying(true);
    setCurrentPage(2);
  };

  const handleNext = () => {
    setCurrentPage(3);
  };

  const handleRestart = () => {
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-pink-50 via-pink-100 to-pink-200">
      
      {/* Decorative Background Elements */}
      <BackgroundHearts />
      
      {/* Large subtle decorative hearts */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-10 left-10 text-pink-300 text-6xl opacity-20 animate-float">♥</div>
        <div className="absolute bottom-20 right-20 text-pink-300 text-8xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>♥</div>
        <div className="absolute top-1/2 right-10 text-pink-300 text-4xl opacity-20 animate-float" style={{ animationDelay: '2s' }}>♥</div>
      </div>

      <div className="z-10 w-full max-w-4xl px-4 relative">
        {currentPage === 1 && (
          <StartPage onStart={handleStart} />
        )}

        {currentPage === 2 && (
          <SweaterPage onNext={handleNext} />
        )}

        {currentPage === 3 && (
          <LetterPage onRestart={handleRestart} />
        )}
      </div>

      <AudioPlayer shouldPlay={isPlaying} />
    </div>
  );
}