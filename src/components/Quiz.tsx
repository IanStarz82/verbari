import React, { useState, useEffect } from 'react';
import { VerbData } from '../types';

interface QuizProps {
  verbs: VerbData[];
}

const PRONOUNS = ['jo', 'tu', 'ell', 'nosaltres', 'vosaltres', 'ells'] as const;
type Pronoun = typeof PRONOUNS[number];

export function Quiz({ verbs }: QuizProps) {
  const [currentVerb, setCurrentVerb] = useState<VerbData | null>(null);
  const [currentPronoun, setCurrentPronoun] = useState<Pronoun>('jo');
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [score, setScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    if (verbs.length > 0 && !currentVerb) {
      nextQuestion();
    }
  }, [verbs]);

  const nextQuestion = () => {
    const randomVerb = verbs[Math.floor(Math.random() * verbs.length)];
    const randomPronoun = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
    setCurrentVerb(randomVerb);
    setCurrentPronoun(randomPronoun);
    setInputValue('');
    setFeedback('idle');
  };

  const getCorrectAnswer = () => {
    if (!currentVerb) return '';
    // Strip phonetic transcription for checking (e.g., "faig [fatʃ]" -> "faig")
    const raw = currentVerb[currentPronoun];
    return raw.split('[')[0].trim().toLowerCase();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback !== 'idle') {
      nextQuestion();
      return;
    }

    const correct = getCorrectAnswer();
    const isCorrect = inputValue.trim().toLowerCase() === correct;
    
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setScore(s => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      total: s.total + 1
    }));
  };

  if (!currentVerb) return null;

  return (
    <div className="w-full max-w-xl mx-auto bg-[#F9F6F1] border border-[#2D2926]/10 p-6 sm:p-10 md:p-16 relative flex flex-col">
      <div className="absolute top-6 md:top-16 right-6 md:right-16 flex flex-col items-end sm:flex-row sm:items-center gap-1 sm:gap-4">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#2D2926]/20 flex items-center justify-center text-xs md:text-sm font-sans order-1 sm:order-2 bg-white/40">
          {score.correct}
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 order-2 sm:order-1 mt-1 sm:mt-0">Progrés</p>
      </div>

      <div className="mb-8 md:mb-12 mt-12 sm:mt-0">
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-serif tracking-tighter mb-2 md:mb-4 text-[#2D2926] leading-tight break-words">{currentVerb.ukr}</h2>
        <p className="text-xl md:text-2xl italic opacity-60 text-[#2D2926] font-serif break-words">({currentVerb.infinitive})</p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col pt-4 md:pt-8 min-h-[200px]">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 mb-2 md:mb-4">
            Forma per a: <span className="text-[#E63946] border-b border-[#E63946]/30 pb-1 ml-2">{currentPronoun}</span>
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={feedback !== 'idle'}
            autoFocus
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck="false"
            className={`w-full bg-transparent border-0 border-b-2 py-2 md:py-3 text-3xl md:text-5xl font-serif focus:ring-0 transition-colors rounded-none ${
              feedback === 'correct' 
                ? 'border-green-800 text-green-900'
                : feedback === 'incorrect'
                ? 'border-[#E63946] text-[#E63946]'
                : 'border-[#2D2926]/20 focus:border-[#2D2926] text-[#2D2926]'
            } outline-none`}
            placeholder="..."
          />
        </div>

        <div className="h-14">
          {feedback === 'incorrect' && (
            <div className="pt-2 animate-in fade-in">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#E63946] block mb-1">Incorrecte</span>
              <span className="text-base md:text-lg font-serif italic opacity-80 break-words">La resposta correcta és: {getCorrectAnswer()}</span>
            </div>
          )}

          {feedback === 'correct' && (
            <div className="pt-2 animate-in fade-in">
               <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-green-800 block">Excel·lent! Tot correcte.</span>
            </div>
          )}
        </div>

        <div className="mt-4">
          <button
            type="submit"
            className="w-full px-6 py-4 md:px-8 bg-[#2D2926] text-[#FDFCF7] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black transition-colors touch-manipulation text-center"
          >
            {feedback === 'idle' ? 'Comprovar' : 'Següent Verb'}
          </button>
        </div>
      </form>
    </div>
  );
}
