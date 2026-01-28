
import React, { useState } from 'react';
import { GradingMode, GradingResult } from './types';
import CameraCapture from './components/CameraCapture';
import RubricDisplay from './components/RubricDisplay';
import AnalysisResult from './components/AnalysisResult';
import { analyzeStudentWork } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<GradingMode | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [pastedText, setPastedText] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<GradingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setMode(null);
    setCapturedImage(null);
    setPastedText('');
    setResult(null);
    setError(null);
    setIsAnalyzing(false);
  };

  const handleAnalyze = async (input: string, isImage: boolean) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const grading = await analyzeStudentWork(input, isImage);
      setResult(grading);
    } catch (err: any) {
      setError(err.message || "An error occurred during standard calibration.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Professional Navbar */}
      <nav className="glass-nav sticky top-0 z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-slate-900 rounded flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-xl">W</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-none">WriteMark <span className="text-indigo-600">Pro</span></h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Educational Assessment Studio</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {mode && !result && !isAnalyzing && (
            <button onClick={reset} className="text-slate-500 hover:text-slate-800 font-medium text-sm px-4 py-2 hover:bg-slate-100 rounded-lg transition-colors">
              Reset Session
            </button>
          )}
          <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center overflow-hidden">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500" viewBox="0 0 20 20" fill="currentColor">
               <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
             </svg>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-8 py-12">
        {!mode && !result && (
          <div className="space-y-16 animate-in fade-in duration-1000">
            <div className="max-w-3xl">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-6">
                Objective Grading, <br/>
                <span className="text-indigo-600">Simplified.</span>
              </h2>
              <p className="text-xl text-slate-500 font-medium leading-relaxed mb-10">
                A professional-grade toolkit for teachers to mark student writing. 
                Using the Standardized Rubric, we provide instant, evidence-based feedback for every submission.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <button 
                  onClick={() => setMode(GradingMode.CAMERA)}
                  className="flex items-center justify-center gap-4 px-10 py-5 bg-slate-900 text-white rounded-xl font-bold shadow-2xl hover:bg-slate-800 transition-all group active:scale-[0.98]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  </svg>
                  Scan Student Work
                </button>
                <button 
                  onClick={() => setMode(GradingMode.PASTE)}
                  className="flex items-center justify-center gap-4 px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold shadow-sm hover:border-slate-400 transition-all group active:scale-[0.98]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Paste Transcript
                </button>
              </div>
            </div>

            <div className="pt-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] flex-grow bg-slate-200"></div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Evaluation Standards</span>
                <div className="h-[1px] flex-grow bg-slate-200"></div>
              </div>
              <RubricDisplay />
            </div>
          </div>
        )}

        {mode === GradingMode.CAMERA && !capturedImage && !isAnalyzing && (
          <div className="max-w-2xl mx-auto py-8">
            <CameraCapture 
              onCapture={(img) => {
                setCapturedImage(img);
                handleAnalyze(img, true);
              }} 
              onCancel={reset} 
            />
          </div>
        )}

        {mode === GradingMode.PASTE && !result && !isAnalyzing && (
          <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-2">
            <div className="bg-white rounded-xl p-10 border border-slate-200 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Work Transcript</h3>
              <div className="relative">
                <textarea 
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste student text here for deep linguistic analysis..."
                  className="w-full h-80 p-8 bg-slate-50 border border-slate-200 rounded-xl focus:ring-0 focus:border-indigo-500 transition-all outline-none text-slate-800 text-lg serif-text resize-none"
                />
                <div className="absolute bottom-4 right-4 text-xs font-bold text-slate-400">
                  {pastedText.length} characters
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <button 
                  disabled={!pastedText.trim()}
                  onClick={() => handleAnalyze(pastedText, false)}
                  className="flex-grow py-4 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 disabled:opacity-30 transition-all shadow-lg active:scale-[0.99]"
                >
                  Generate Professional Assessment
                </button>
              </div>
            </div>
            <RubricDisplay />
          </div>
        )}

        {isAnalyzing && (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-10">
            <div className="relative flex items-center justify-center">
              <div className="w-32 h-32 border-[12px] border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <div className="absolute flex items-center justify-center">
                <span className="text-indigo-600 font-black text-2xl">AI</span>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">AI Calibration in Progress</h3>
              <p className="text-slate-500 font-medium max-w-sm mx-auto">
                Comparing submission against Tier 2/3 vocabulary thresholds and syntactic variety benchmarks.
              </p>
              <div className="flex justify-center gap-1 pt-4">
                <div className="w-2 h-2 rounded-full bg-indigo-200 animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-300 animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce"></div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="max-w-2xl mx-auto bg-white border-l-4 border-rose-500 p-8 rounded-xl shadow-lg mb-8 flex items-start gap-6 animate-in slide-in-from-left-4">
            <div className="h-12 w-12 bg-rose-50 rounded-full flex items-center justify-center flex-shrink-0">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
               </svg>
            </div>
            <div>
              <p className="font-bold text-slate-900 text-lg">Analysis Interrupted</p>
              <p className="text-slate-500 mt-1">{error}</p>
              <button 
                onClick={reset}
                className="mt-6 px-6 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors shadow-md"
              >
                Restart Session
              </button>
            </div>
          </div>
        )}

        {result && !isAnalyzing && (
          <div className="space-y-16 pb-20">
            {capturedImage && (
              <div className="max-w-lg mx-auto">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xl relative">
                  <div className="absolute -top-3 -right-3 bg-indigo-600 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-wider">Source Analysis</div>
                  <img src={capturedImage} alt="Captured Document" className="w-full rounded-lg" />
                </div>
              </div>
            )}
            <AnalysisResult result={result} onReset={reset} />
            <div className="pt-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] flex-grow bg-slate-200"></div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Criteria Applied</span>
                <div className="h-[1px] flex-grow bg-slate-200"></div>
              </div>
              <RubricDisplay />
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-8 py-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-400 text-xs font-medium">© 2025 WriteMark AI. Educational Toolkit for Licensed Practitioners.</p>
        <div className="flex gap-8">
          <a href="#" className="text-slate-400 hover:text-indigo-600 text-xs font-bold uppercase tracking-widest">Documentation</a>
          <a href="#" className="text-slate-400 hover:text-indigo-600 text-xs font-bold uppercase tracking-widest">Standards</a>
          <a href="#" className="text-slate-400 hover:text-indigo-600 text-xs font-bold uppercase tracking-widest">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
