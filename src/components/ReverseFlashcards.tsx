import React, { useState, useEffect } from 'react';
import { VerbData } from '../types';

interface ReverseFlashcardsProps {
  verbs: VerbData[];
}

const PRONOUNS = ['jo', 'tu', 'ell', 'nosaltres', 'vosaltres', 'ells'] as const;

export function ReverseFlashcards({ verbs }: ReverseFlashcardsProps) {
  const [shuffledVerbs, setShuffledVerbs] = useState<VerbData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [pronounSequence, setPronounSequence] = useState<string[]>([]);

  useEffect(() => {
    const shuffled = [...verbs].sort(() => Math.random() - 0.5);
    setShuffledVerbs(shuffled);
    setPronounSequence(shuffled.map(() => PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)]));
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [verbs]);

  // Wait until sequence is ready
  if (!shuffledVerbs.length || !pronounSequence.length) return null;

  const currentVerb = shuffledVerbs[currentIndex];
  // Fallback if index out of bounds during render cycle
  const currentPronoun = pronounSequence[currentIndex] || 'jo';

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % shuffledVerbs.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + shuffledVerbs.length) % shuffledVerbs.length);
  };

  // Parse word and phonetics
  const rawForm = currentVerb[currentPronoun as keyof VerbData] as string;
  const parts = rawForm.split('[');
  const formWord = parts[0].trim();
  const phonetics = parts[1] ? `[${parts[1]}` : '';

  const pronounDisplay = currentPronoun.charAt(0).toUpperCase() + currentPronoun.slice(1);

  return (
    <div className="flex flex-col items-center justify-center sm:p-4">
      <div className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 mb-8 md:mb-12">
        Зворотна картка {currentIndex + 1} / {shuffledVerbs.length}
      </div>
      
      <div 
        className="relative w-full max-w-lg h-72 md:h-96 perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div key={currentIndex} className={`w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front (Conjugated Form) */}
          <div className="absolute w-full h-full backface-hidden bg-[#F9F6F1] border border-[#2D2926]/10 flex flex-col items-center justify-center p-6 md:p-12 text-center group-hover:bg-[#FDFCF7] transition-colors">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 mb-4 md:mb-8 border-b-2 border-[#E63946] pb-1">Forma Conjugada</span>
            
            <h2 className="text-4xl md:text-6xl font-serif italic text-[#2D2926] leading-tight px-2">{formWord}</h2>
            {phonetics && (
              <p className="mt-4 md:mt-6 text-lg md:text-xl font-sans text-[#2D2926] opacity-60 font-light tracking-wide">{phonetics}</p>
            )}
            
            <div className="absolute bottom-6 md:bottom-8 mt-12 text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-40 transition-opacity">
              Click to flip
            </div>
          </div>

          {/* Back (Pronoun + Infinitive & Translation) */}
          <div className="absolute w-full h-full backface-hidden bg-[#2D2926] text-[#FDFCF7] flex flex-col items-center justify-center p-6 md:p-12 text-center rotate-y-180">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 mb-4 md:mb-8 border-b-2 border-[#E63946] pb-1">Infinitiu</span>
            
            <h2 className="text-3xl md:text-6xl font-serif mb-4 md:mb-6 text-[#FDFCF7] leading-tight flex flex-col sm:flex-row items-center sm:items-baseline gap-2 md:gap-4 w-full px-2 break-words justify-center">
              <span className="opacity-60 font-sans text-xl md:text-4xl">{pronounDisplay}</span>
              <span className="text-center">{currentVerb.infinitive}</span>
            </h2>
            
            <div className="mt-2 md:mt-4 opacity-80 border-t border-[#FDFCF7]/20 pt-4 md:pt-6 w-full px-4">
              <span className="font-sans font-semibold sm:font-medium text-xs sm:text-lg tracking-wide uppercase opacity-70 block text-center leading-relaxed break-words">{currentVerb.ukr}</span>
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
