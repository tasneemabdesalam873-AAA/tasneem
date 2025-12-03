import React from 'react';

interface StartPageProps {
  onStart: () => void;
}

export const StartPage: React.FC<StartPageProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-12 animate-fade-in-up">
      <h1 className="text-4xl md:text-6xl font-handwriting font-bold text-pink-600 text-center drop-shadow-sm">
        To my pretty girl, Julia
      </h1>
      
      <button
        onClick={onStart}
        className="group relative px-8 py-4 bg-pink-400 hover:bg-pink-500 text-white font-semibold rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none ring-4 ring-pink-200"
      >
        <span className="relative z-10 text-xl">Click me</span>
        <div className="absolute inset-0 h-full w-full rounded-full bg-pink-300 opacity-0 group-hover:animate-ping"></div>
      </button>
    </div>
  );
};