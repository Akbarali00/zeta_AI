
import React from 'react';
import { ExplanationData } from '../types';

interface ExplanationDisplayProps {
  data: ExplanationData;
}

const ExplanationDisplay: React.FC<ExplanationDisplayProps> = ({ data }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Summary Section */}
      <section className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">📌 Bu kod nima qiladi</span>
        </div>
        <p className="text-xl font-medium text-slate-800 leading-relaxed">
          {data.summary}
        </p>
        {data.detectedLanguage && (
          <p className="mt-4 text-sm text-slate-400">
            Aniqlangan til: <span className="font-semibold text-blue-500">{data.detectedLanguage}</span>
          </p>
        )}
      </section>

      {/* Step by Step */}
      <section>
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <div className="h-8 w-1 bg-blue-500 rounded-full"></div>
          🔎 Qadam-baqadam tushuntirish
        </h3>
        <div className="space-y-4">
          {data.steps.map((step) => (
            <div key={step.stepNumber} className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors group">
              <div className="flex-shrink-0 w-10 h-10 bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 rounded-full flex items-center justify-center font-bold transition-colors">
                {step.stepNumber}
              </div>
              <p className="text-slate-700 leading-relaxed pt-2">
                {step.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Analogy Section */}
      <section className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
        <div className="flex items-start gap-4">
          <div className="bg-white p-3 rounded-2xl shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 className="text-blue-900 font-bold text-xl mb-2">🧠 Hayotiy misol bilan solishtirish: {data.analogy.title}</h3>
            <p className="text-blue-800 leading-relaxed text-lg">
              {data.analogy.description}
            </p>
          </div>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Scenario */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100">
          <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            🎯 Oddiy misol
          </h4>
          <p className="text-slate-600 leading-relaxed italic">
            "{data.exampleScenario}"
          </p>
        </div>

        {/* Visual Imagination */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100">
          <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            🎨 Kodni tasavvur qiling
          </h4>
          <p className="text-slate-600 leading-relaxed">
            {data.visualImagination}
          </p>
        </div>
      </div>

      {/* Concepts to Remember */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
        <h4 className="font-bold mb-4 text-slate-300 uppercase tracking-widest text-xs">📚 Bu koddan nimani o‘rgandik</h4>
        <div className="flex flex-wrap gap-3">
          {data.importantConcepts.map((concept, idx) => (
            <span key={idx} className="bg-slate-800 text-blue-300 border border-slate-700 px-4 py-2 rounded-full text-sm font-medium">
              {concept}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ExplanationDisplay;
