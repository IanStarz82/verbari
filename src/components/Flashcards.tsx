import React, { useState, useEffect } from 'react';
import { VerbData } from '../types';
import { ChevronLeft, ChevronRight, Check, X, RotateCcw } from 'lucide-react';

interface FlashcardsProps {
  verbs: VerbData[];
}

export function Flashcards({ verbs }: FlashcardsProps) {
  const [shuffledVerbs, setShuffledVerbs] = useState<VerbData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setShuffledVerbs([...verbs].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [verbs]);

  if (!shuffledVerbs.length) return <div>Немає доступних слів.</div>;

  const currentVerb = shuffledVerbs[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % shuffledVerbs.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + shuffledVerbs.length) % shuffledVerbs.length);
  };

  return (
    <div className="flex flex-col items-center justify-center sm:p-4">
      <div className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 mb-8 md:mb-12">
        Картка 0{currentIndex + 1} // 0{shuffledVerbs.length}
      </div>
      
      <div 
        className="relative w-full max-w-lg h-72 md:h-96 perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div key={currentIndex} className={`w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front (UKR) */}
          <div className="absolute w-full h-full backface-hidden bg-[#F9F6F1] border border-[#2D2926]/10 flex flex-col items-center justify-center p-6 md:p-12 text-center group-hover:bg-[#FDFCF7] transition-colors">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 mb-4 md:mb-8 border-b-2 border-[#E63946] pb-1">Ucraïnès</span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-[#2D2926] leading-tight px-4">{currentVerb.ukr}</h2>
            
            <div className="absolute bottom-6 md:bottom-8 mt-12 text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-40 transition-opacity">
              Click to flip
            </div>
          </div>

          {/* Back (Catalan) */}
          <div className="absolute w-full h-full backface-hidden bg-[#2D2926] text-[#FDFCF7] flex flex-col items-center justify-center p-6 md:p-12 text-center rotate-y-180">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 mb-4 md:mb-8 border-b-2 border-[#E63946] pb-1">Català</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif mb-6 md:mb-8 text-[#FDFCF7] w-full px-2 leading-tight break-words">{currentVerb.infinitive}</h2>
            
            <div className="opacity-80 flex flex-col sm:flex-row items-center gap-2 sm:gap-0">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-50 sm:mr-4">JO</span>
              <span className="font-serif italic text-xl md:text-2xl">{currentVerb.jo}</span>
            </div>
          </div>

        </div>
      </div>

      <div className="flex flex-row items-center justify-between sm:justify-center w-full max-w-lg gap-4 mt-12 md:mt-16">
        <button 
          onClick={handlePrev}
          className="flex-1 sm:flex-none sm:px-8 py-4 border border-[#2D2926]/20 bg-transparent text-[#2D2926] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#F9F6F1] transition-colors touch-manipulation text-center"
        >
          Anterior
        </button>
        <button 
          onClick={handleNext}
          className="flex-1 sm:flex-none sm:px-8 py-4 bg-[#2D2926] text-[#FDFCF7] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black transition-colors touch-manipulation text-center"
        >
          Següent
        </button>
      </div>
    </div>
  );
}
