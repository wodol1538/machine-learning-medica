import React, { useState } from 'react';
import { Plus, X, ArrowRight, Activity, Calculator } from 'lucide-react';
import { cn } from '../lib/utils';

export function LinearAlgebraLab() {
  const [vectorA, setVectorA] = useState<number[]>([72, 120, 80]);
  const [vectorB, setVectorB] = useState<number[]>([5, 10, 5]);
  const [scalar, setScalar] = useState<number>(1.1);
  const [operation, setOperation] = useState<'addition' | 'scalar'>('scalar');

  const updateVectorA = (index: number, value: string) => {
    const newVector = [...vectorA];
    newVector[index] = parseFloat(value) || 0;
    setVectorA(newVector);
  };

  const updateVectorB = (index: number, value: string) => {
    const newVector = [...vectorB];
    newVector[index] = parseFloat(value) || 0;
    setVectorB(newVector);
  };

  const resultAddition = vectorA.map((v, i) => v + vectorB[i]);
  const resultScalar = vectorA.map(v => Math.round(v * scalar * 10) / 10);

  const labels = ['HR', 'SBP', 'DBP'];

  return (
    <div className="mt-12 p-6 bg-slate-50 rounded-3xl border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-600 rounded-xl text-white">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Interactive Clinical Algebra Lab</h3>
          <p className="text-xs text-slate-500">Practice basic operations on patient vital signs</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <button 
          onClick={() => setOperation('scalar')}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-bold transition-all",
            operation === 'scalar' ? "bg-indigo-600 text-white" : "bg-white text-slate-600 border border-slate-200"
          )}
        >
          Scalar Multiplication
        </button>
        <button 
          onClick={() => setOperation('addition')}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-bold transition-all",
            operation === 'addition' ? "bg-indigo-600 text-white" : "bg-white text-slate-600 border border-slate-200"
          )}
        >
          Vector Addition
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        {operation === 'scalar' ? (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              {/* Scalar Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-slate-400">Scalar (k)</label>
                <input 
                  type="number" 
                  value={scalar} 
                  onChange={(e) => setScalar(parseFloat(e.target.value) || 0)}
                  className="w-20 p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-center focus:ring-2 focus:ring-indigo-500/20 outline-none"
                />
              </div>

              <X className="w-4 h-4 text-slate-300 mt-6" />

              {/* Vector Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-slate-400">Patient Vector (V)</label>
                <div className="flex gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  {vectorA.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span className="text-[8px] font-bold text-slate-400">{labels[i]}</span>
                      <input 
                        type="number" 
                        value={val} 
                        onChange={(e) => updateVectorA(i, e.target.value)}
                        className="w-16 p-2 bg-white border border-slate-100 rounded-lg font-mono text-center text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <ArrowRight className="w-4 h-4 text-slate-300 mt-6" />

              {/* Result */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-indigo-400">Result (k · V)</label>
                <div className="flex gap-2 p-2 bg-indigo-50 border border-indigo-100 rounded-xl">
                  {resultScalar.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span className="text-[8px] font-bold text-indigo-400">{labels[i]}</span>
                      <div className="w-16 p-2 bg-white border border-indigo-100 rounded-lg font-mono text-center text-sm text-indigo-700 font-bold">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 italic">
              Use case: Scaling vitals to simulate systemic changes (e.g., 1.1x increase in all metrics).
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              {/* Vector A */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-slate-400">Baseline (V₁)</label>
                <div className="flex gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  {vectorA.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span className="text-[8px] font-bold text-slate-400">{labels[i]}</span>
                      <input 
                        type="number" 
                        value={val} 
                        onChange={(e) => updateVectorA(i, e.target.value)}
                        className="w-16 p-2 bg-white border border-slate-100 rounded-lg font-mono text-center text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Plus className="w-4 h-4 text-slate-300 mt-6" />

              {/* Vector B */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-slate-400">Change (V₂)</label>
                <div className="flex gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  {vectorB.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span className="text-[8px] font-bold text-slate-400">{labels[i]}</span>
                      <input 
                        type="number" 
                        value={val} 
                        onChange={(e) => updateVectorB(i, e.target.value)}
                        className="w-16 p-2 bg-white border border-slate-100 rounded-lg font-mono text-center text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <ArrowRight className="w-4 h-4 text-slate-300 mt-6" />

              {/* Result */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-indigo-400">New State (V₁ + V₂)</label>
                <div className="flex gap-2 p-2 bg-indigo-50 border border-indigo-100 rounded-xl">
                  {resultAddition.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span className="text-[8px] font-bold text-indigo-400">{labels[i]}</span>
                      <div className="w-16 p-2 bg-white border border-indigo-100 rounded-lg font-mono text-center text-sm text-indigo-700 font-bold">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 italic">
              Use case: Adding a "delta" vector to baseline vitals to track patient progression.
            </p>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-slate-200 flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">HR: Heart Rate (bpm)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">SBP: Systolic BP (mmHg)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">DBP: Diastolic BP (mmHg)</span>
        </div>
      </div>
    </div>
  );
}
