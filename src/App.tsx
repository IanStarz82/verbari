import React, { useEffect, useState, useCallback } from 'react';
import Papa from 'papaparse';
import { VerbData } from './types';
import { Flashcards } from './components/Flashcards';
import { ReverseFlashcards } from './components/ReverseFlashcards';
import { Quiz } from './components/Quiz';
import { BookOpen, Grip, Dumbbell, Loader2, RefreshCw } from 'lucide-react';

const SPREADSHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/1j3aUee21TEDP6kdIxMftVKe2dTKiP9H5LP9QCk2egEM/export?format=csv';

type Tab = 'flashcards' | 'reverse' | 'quiz';

export default function App() {
  const [verbs, setVerbs] = useState<VerbData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('flashcards');

  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);
    Papa.parse(SPREADSHEET_CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const parsedVerbs: VerbData[] = results.data.map((row: any) => {
            const progStr = String(row['Progress'] || '').trim().toUpperCase();
            return {
              progress: progStr === 'TRUE' || progStr === 'YES',
              ukr: row['UKR'] || '',
              infinitive: row['Presente Indicativo'] || '',
              jo: row['Jo'] || '',
              tu: row['Tu'] || '',
              ell: row['Ell'] || '',
              nosaltres: row['Nosaltres'] || '',
              vosaltres: row['Vosaltres'] || '',
              ells: row['Ells'] || '',
            };
          }).filter(v => v.ukr && v.infinitive && v.progress); // Filter out empty or unchecked rows
          
          setVerbs(parsedVerbs);
          setLoading(false);
        } catch (err) {
          setError('Failed to process spreadsheet data.');
          setLoading(false);
        }
      },
      error: (error) => {
        setError(error.message);
        setLoading(false);
      }
    });
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-[#2D2926] font-sans flex flex-col pt-6 md:pt-12 select-none">
      <header className="mb-8 md:mb-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-[#2D2926]/10 pb-6 md:pb-8 gap-6 sm:gap-0">
          <div>
            <h1 className="text-4xl md:text-6xl font-serif italic tracking-tight mb-2">Verbari</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Catalan Verbs Learner</p>
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold flex w-full sm:w-auto items-center justify-between sm:justify-start gap-4">
            <button
              onClick={fetchData}
              disabled={loading}
              className="p-2 opacity-30 hover:opacity-100 transition-opacity focus:outline-none"
              title="Refresh Data"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <span className="opacity-40">Total Verbs</span>
            <div className="w-12 h-12 rounded-full border border-[#2D2926] flex items-center justify-center text-sm font-sans font-normal">
              {loading ? '...' : verbs.length}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 w-full flex-1">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <Loader2 className="w-8 h-8 text-[#E63946] animate-spin" />
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 animate-pulse">Завантаження...</p>
          </div>
        ) : error ? (
          <div className="p-6 md:p-8 border border-[#E63946]/30 text-[#E63946] bg-[#F9F6F1] font-serif italic">
            Помилка завантаження даних: {error}
          </div>
        ) : (
          <div className="space-y-8 md:space-y-12">
            <nav className="flex overflow-x-auto hide-scrollbar gap-8 md:gap-12 border-b border-[#2D2926]/10 pb-0 mb-8 md:mb-16">
              <button
                onClick={() => setActiveTab('flashcards')}
                className={`pb-4 border-b-2 transition-all ${
                  activeTab === 'flashcards' ? 'border-[#E63946] opacity-100' : 'border-transparent opacity-40 hover:opacity-100'
                } text-[10px] uppercase tracking-[0.2em] font-bold -mb-[1px]`}
              >
                Флеш-картки
              </button>
              <button
                onClick={() => setActiveTab('reverse')}
                className={`pb-4 border-b-2 transition-all ${
                  activeTab === 'reverse' ? 'border-[#E63946] opacity-100' : 'border-transparent opacity-40 hover:opacity-100'
                } text-[10px] uppercase tracking-[0.2em] font-bold -mb-[1px]`}
              >
                Зворот
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`pb-4 border-b-2 transition-all ${
                  activeTab === 'quiz' ? 'border-[#E63946] opacity-100' : 'border-transparent opacity-40 hover:opacity-100'
                } text-[10px] uppercase tracking-[0.2em] font-bold -mb-[1px]`}
              >
                Тренажер
              </button>
            </nav>

            <div className="min-h-[500px]">
              {activeTab === 'flashcards' && <Flashcards verbs={verbs} />}
              {activeTab === 'reverse' && <ReverseFlashcards verbs={verbs} />}
              {activeTab === 'quiz' && <Quiz verbs={verbs} />}
            </div>
          </div>
        )}
      </main>
      
      <div className="border-t border-[#2D2926]/10 mt-8 md:mt-16 p-6 md:p-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 max-w-6xl mx-auto w-full text-center sm:text-left">
        <span>Google Sheets + React</span>
        <span>L'estudiant · 2026</span>
      </div>
    </div>
  );
}
