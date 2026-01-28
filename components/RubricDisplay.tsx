
import React from 'react';
import { RUBRIC } from '../constants';

const RubricDisplay: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="font-bold text-slate-700 uppercase tracking-wider text-xs">Standardized Reference Rubric</h3>
      </div>
      
      <div className="divide-y divide-slate-100">
        {RUBRIC.map((cat, idx) => (
          <div key={idx} className="p-6">
            <div className="mb-4">
              <h4 className="text-lg font-bold text-slate-900">{cat.title}</h4>
              <p className="text-sm text-slate-500">{cat.description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((level) => (
                <div key={level} className="bg-slate-50 p-4 rounded-lg border border-slate-100 hover:border-indigo-200 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white ${
                      level === 4 ? 'bg-emerald-500' :
                      level === 3 ? 'bg-blue-500' :
                      level === 2 ? 'bg-amber-500' :
                      'bg-slate-400'
                    }`}>
                      {level}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Level {level}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">
                    {cat.levels[level]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RubricDisplay;
