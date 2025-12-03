import React from 'react';

interface LetterPageProps {
  onRestart: () => void;
}

export const LetterPage: React.FC<LetterPageProps> = ({ onRestart }) => {
  return (
    <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border-2 border-pink-100 transform transition-all duration-700 hover:scale-[1.01] animate-fade-in-up">
      <div className="space-y-6 text-center md:text-left">
        <h2 className="text-3xl font-handwriting text-pink-600 mb-4 font-bold">
          To Julia,
        </h2>
        
        <p className="text-pink-800 text-lg md:text-xl leading-relaxed font-medium font-handwriting">
          I wish you a Happy 3rd of December.
        </p>
        
        <p className="text-pink-700 leading-relaxed text-lg">
          I'm really sorry that I could not give you a real sweater in the perfect way I wanted, but I hope you like it. 
          <br className="my-2"/>
          comforting hug from my heart to yours. <span className="text-pink-500 text-2xl">♥</span>
        </p>
        
        <div className="pt-8 flex flex-col items-center md:items-end gap-6">
          <p className="text-pink-600 font-handwriting text-3xl font-bold transform -rotate-2">
            Love, Tasneem
          </p>
          
          <button
            onClick={onRestart}
            className="group relative px-6 py-3 bg-pink-400 hover:bg-pink-500 text-white font-bold rounded-full shadow-lg transition-all duration-300 hover:shadow-pink-300/50 hover:-translate-y-1 active:translate-y-0"
          >
             <span className="flex items-center gap-2">
               (back to the first page)
             </span>
          </button>
        </div>
      </div>
    </div>
  );
};