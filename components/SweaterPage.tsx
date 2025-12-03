import React from 'react';

interface SweaterPageProps {
  onNext: () => void;
}

export const SweaterPage: React.FC<SweaterPageProps> = ({ onNext }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 animate-fade-in text-center perspective-1000">
      
      {/* Heading above the sweater */}
      <h2 className="text-4xl md:text-6xl font-handwriting font-bold text-pink-600 drop-shadow-md mb-2 animate-bounce-slow">
        Happy 3rd of December
      </h2>

      {/* 3D Sweater Presentation */}
      <div className="relative group perspective-1000 p-6">
        <div 
          className="relative transform transition-transform duration-700 preserve-3d group-hover:rotate-x-2 group-hover:rotate-y-2"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* 
            Container with deep shadow to create floating 3D effect.
            Using an image of a textured pink sweater.
          */}
          <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(236,72,153,0.4)] border-4 border-white/50 bg-pink-100">
            <img 
              src="https://images.unsplash.com/photo-1620799140411-ed93427530c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Real Pink Sweater"
              className="w-72 md:w-[28rem] h-auto object-cover transform scale-105"
            />
            {/* Gloss shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none mix-blend-overlay"></div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <p className="text-pink-600 text-xl md:text-2xl italic font-handwriting font-semibold drop-shadow-sm max-w-lg mx-auto leading-relaxed">
          "i still remember the third of december me in your sweater"
        </p>
        
        <button
          onClick={onNext}
          className="inline-block px-8 py-3 bg-white/80 hover:bg-white text-pink-500 hover:text-pink-600 font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm border border-pink-200"
        >
          Read my note for you &rarr;
        </button>
      </div>
    </div>
  );
};