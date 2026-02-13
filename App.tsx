
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ExplanationDisplay from './components/ExplanationDisplay';
import { ProgrammingLanguage, Difficulty, CodeTeacherState } from './types';
import { getCodeExplanation } from './services/geminiService';

const LANGUAGES: ProgrammingLanguage[] = [
  'Auto-Detect', 'JavaScript', 'Python', 'Java', 'C++', 'C#', 
  'Ruby', 'TypeScript', 'Go', 'Swift', 'HTML/CSS', 'React', 'SQL'
];

const DIFFICULTIES: { label: string; value: Difficulty }[] = [
  { label: "Boshlang'ich", value: 'Beginner' },
  { label: "O'rta", value: 'Intermediate' },
  { label: "Yuqori", value: 'Advanced' }
];

const App: React.FC = () => {
  const [state, setState] = useState<CodeTeacherState>({
    code: '',
    language: 'Auto-Detect',
    difficulty: 'Beginner',
    isAnalyzing: false,
    explanation: null,
    error: null,
  });

  const handleAnalyze = async () => {
    if (!state.code.trim()) {
      setState(prev => ({ ...prev, error: "Iltimos, avval kodni kiriting!" }));
      return;
    }

    setState(prev => ({ ...prev, isAnalyzing: true, error: null, explanation: null }));

    try {
      const result = await getCodeExplanation(state.code, state.language, state.difficulty);
      setState(prev => ({
        ...prev,
        explanation: result,
        isAnalyzing: false
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isAnalyzing: false,
        error: err.message || "Tushuntirishda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring."
      }));
    }
  };

  const loadingMessages = [
    "Kodingizni diqqat bilan o'qiyapman...",
    "Eng yaxshi hayotiy misolni qidiryapman...",
    "Murakkab so'zlarni soddalashtiryapman...",
    "Siz uchun dars tayyorlayapman...",
    "Deyarli tayyor! Tushuntirishni sayqallayapman..."
  ];
  
  const [currentMsgIdx, setCurrentMsgIdx] = useState(0);

  useEffect(() => {
    let interval: any;
    if (state.isAnalyzing) {
      interval = setInterval(() => {
        setCurrentMsgIdx(prev => (prev + 1) % loadingMessages.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [state.isAnalyzing]);

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Area */}
          <div className="lg:col-span-5 space-y-6 sticky top-8">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-600">Kodingizni kiriting</span>
                <button 
                  onClick={() => setState(prev => ({ ...prev, code: '' }))}
                  className="text-xs text-slate-400 hover:text-red-500 transition-colors uppercase font-bold"
                >
                  Tozalash
                </button>
              </div>
              
              <div className="relative">
                <textarea
                  className="w-full h-[400px] p-6 font-mono text-sm text-slate-800 bg-white focus:outline-none resize-none"
                  placeholder="Kodni shu yerga joylashtiring (masalan: print('Salom Dunyo'))"
                  value={state.code}
                  onChange={(e) => setState(prev => ({ ...prev, code: e.target.value }))}
                />
                {!state.code && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-20">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    <p className="text-sm">JS, Python, React va boshqalar...</p>
                  </div>
                )}
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dasturlash tili</label>
                    <select 
                      value={state.language}
                      onChange={(e) => setState(prev => ({ ...prev, language: e.target.value as ProgrammingLanguage }))}
                      className="w-full bg-white border border-slate-300 text-slate-700 text-sm rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    >
                      {LANGUAGES.map(lang => (
                        <option key={lang} value={lang}>{lang === 'Auto-Detect' ? 'Avtomatik aniqlash' : lang}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Qiyinchilik</label>
                    <select 
                      value={state.difficulty}
                      onChange={(e) => setState(prev => ({ ...prev, difficulty: e.target.value as Difficulty }))}
                      className="w-full bg-white border border-slate-300 text-slate-700 text-sm rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    >
                      {DIFFICULTIES.map(diff => (
                        <option key={diff.value} value={diff.value}>{diff.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleAnalyze}
                  disabled={state.isAnalyzing}
                  className={`w-full py-4 rounded-2xl text-white font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-2 ${
                    state.isAnalyzing 
                    ? 'bg-slate-400 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-blue-200 hover:shadow-blue-300'
                  }`}
                >
                  {state.isAnalyzing ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      O'rgatyapman...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                      </svg>
                      Kodni tushuntirish
                    </>
                  )}
                </button>

                {state.error && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {state.error}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 text-center">
              <h5 className="font-bold text-blue-900 mb-1">💡 Foydali maslahat</h5>
              <p className="text-sm text-blue-700">Qiyinchilik darajasini o'zgartirib ko'ring! Boshlang'ich rejimda ko'proq hikoyalar ishlatiladi.</p>
            </div>
          </div>

          {/* Output Area */}
          <div className="lg:col-span-7">
            {state.isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <div className="relative mb-8">
                   <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-20 animate-pulse"></div>
                   <div className="relative bg-white p-6 rounded-3xl shadow-xl border border-blue-100">
                     <svg className="animate-spin h-12 w-12 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                     </svg>
                   </div>
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">{loadingMessages[currentMsgIdx]}</h2>
                <p className="text-slate-500 max-w-sm">Biz kod sehrini siz uchun tushunarli qilyapmiz.</p>
              </div>
            ) : state.explanation ? (
              <ExplanationDisplay data={state.explanation} />
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-20 px-8 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-600 mb-2">Tushuntirish shu yerda paydo bo'ladi</h3>
                <p className="text-slate-400 text-center max-w-sm">Chap tomonga kodni kiriting va shaxsiy darsingizni boshlash uchun "Kodni tushuntirish" tugmasini bosing.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600"></div>
    </div>
  );
};

export default App;
