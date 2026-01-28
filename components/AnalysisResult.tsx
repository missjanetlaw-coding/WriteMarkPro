
import React, { useState } from 'react';
import { GradingResult } from '../types';

interface AnalysisResultProps {
  result: GradingResult;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, onReset }) => {
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [copiedFull, setCopiedFull] = useState(false);

  const handleCopySnippet = () => {
    navigator.clipboard.writeText(result.reportCardSnippet);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const handleCopyFullReport = () => {
    const fullText = `Overall Score: ${result.overallScore}/4 - ${result.overallLabel}
📝 Word Choice: ${result.wordChoice.score}/4
${result.wordChoice.analysis}

✨ Creative Expression: ${result.creativeExpression.score}/4
${result.creativeExpression.analysis}

🎯 Summary
${result.summary}`;
    
    navigator.clipboard.writeText(fullText);
    setCopiedFull(true);
    setTimeout(() => setCopiedFull(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
      {/* Header Info */}
      <div className="flex justify-between items-end pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">Marking Assessment</h2>
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter">
            Overall Score: {result.overallScore}/4 — <span className="text-indigo-600">{result.overallLabel}</span>
          </h3>
        </div>
        <button 
          onClick={onReset}
          className="px-5 py-2 text-slate-500 font-bold hover:text-slate-900 transition-colors flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          New Analysis
        </button>
      </div>

      {/* Main Feedback Sections */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 space-y-10">
          
          {/* Word Choice Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <span className="text-3xl">📝</span> Word Choice: <span className="text-slate-500 font-medium">{result.wordChoice.score}/4</span>
              </h4>
            </div>
            <p className="serif-text text-xl text-slate-700 leading-relaxed pl-12 border-l-2 border-slate-100 italic">
              {result.wordChoice.analysis}
            </p>
          </section>

          {/* Creative Expression Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <span className="text-3xl">✨</span> Creative Expression: <span className="text-slate-500 font-medium">{result.creativeExpression.score}/4</span>
              </h4>
            </div>
            <p className="serif-text text-xl text-slate-700 leading-relaxed pl-12 border-l-2 border-slate-100 italic">
              {result.creativeExpression.analysis}
            </p>
          </section>

          {/* Summary Section */}
          <section className="space-y-4 bg-slate-50 p-8 rounded-xl border border-slate-100">
            <h4 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <span className="text-3xl">🎯</span> Summary
            </h4>
            <p className="serif-text text-xl text-slate-800 leading-relaxed font-medium">
              {result.summary}
            </p>
          </section>

          <div className="pt-4 flex justify-end">
            <button 
              onClick={handleCopyFullReport}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                copiedFull ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {copiedFull ? 'Full Report Copied!' : 'Copy Detailed Report'}
            </button>
          </div>
        </div>
      </div>

      {/* Report Card Copy Section */}
      <div className="bg-indigo-50 rounded-2xl p-10 border-2 border-indigo-100 relative group transition-all hover:shadow-xl">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h4 className="text-2xl font-black text-indigo-900 mb-1">Official Report Card Snippet</h4>
            <p className="text-indigo-600/70 font-medium">Professional 3rd-person commentary for student files.</p>
          </div>
          <button 
            onClick={handleCopySnippet}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md ${
              copiedSnippet ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {copiedSnippet ? 'Copied to Clipboard' : 'Copy Snippet'}
          </button>
        </div>
        
        <div className="bg-white rounded-xl p-8 border border-indigo-200 shadow-inner">
          <p className="serif-text text-2xl text-slate-800 leading-relaxed italic">
            "{result.reportCardSnippet}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
