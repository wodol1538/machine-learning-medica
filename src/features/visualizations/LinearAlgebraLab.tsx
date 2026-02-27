import React, { useState } from 'react';
import { Plus, X, ArrowRight, Calculator } from 'lucide-react';
import { cn } from '../../lib/utils';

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
    <div className="mt-12 p-8 bg-[#111827] rounded-3xl border border-[#1e3a5f] shadow-xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-[#00d4ff]/10 rounded-2xl text-[#00d4ff] border border-[#00d4ff]/20">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-serif font-bold text-[#e2e8f0]">Clinical Algebra Lab</h3>
          <p className="text-xs text-[#64748b] uppercase tracking-widest font-bold">Interactive Vector Operations</p>
        </div>
      </div>

      <div className="flex gap-2 mb-8">
        {[
          { id: 'scalar', label: 'Scalar Multiplication' },
          { id: 'addition', label: 'Vector Addition' }
        ].map((op) => (
          <button 
            key={op.id}
            onClick={() => setOperation(op.id as any)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border",
              operation === op.id 
                ? "bg-[#00d4ff] text-[#000] border-[#00d4ff]" 
                : "bg-[#1a2535] text-[#64748b] border-[#1e3a5f] hover:border-[#00d4ff] hover:text-[#e2e8f0]"
            )}
          >
            {op.label}
          </button>
        ))}
      </div>

      <div className="bg-[#0d1726] p-8 rounded-2xl border border-[#1e3a5f]">
        {operation === 'scalar' ? (
          <div className="space-y-10">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b]">Scalar (k)</label>
                <input 
                  type="number" 
                  value={scalar} 
                  onChange={(e) => setScalar(parseFloat(e.target.value) || 0)}
                  className="w-24 p-4 bg-[#1a2535] border border-[#1e3a5f] rounded-xl font-mono text-center text-[#00d4ff] focus:border-[#00d4ff] outline-none transition-all"
                />
              </div>

              <X className="w-4 h-4 text-[#1e3a5f] mt-8" />

              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b]">Patient Vector (V)</label>
                <div className="flex gap-3 p-3 bg-[#1a2535] border border-[#1e3a5f] rounded-2xl">
                  {vectorA.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <span className="text-[8px] font-bold text-[#64748b]">{labels[i]}</span>
                      <input 
                        type="number" 
                        value={val} 
                        onChange={(e) => updateVectorA(i, e.target.value)}
                        className="w-16 p-2 bg-[#0d1726] border border-[#1e3a5f] rounded-lg font-mono text-center text-sm text-[#e2e8f0] focus:border-[#00d4ff] outline-none transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <ArrowRight className="w-4 h-4 text-[#1e3a5f] mt-8" />

              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#00d4ff]">Result (k · V)</label>
                <div className="flex gap-3 p-3 bg-[#00d4ff]/5 border border-[#00d4ff]/20 rounded-2xl">
                  {resultScalar.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <span className="text-[8px] font-bold text-[#00d4ff] opacity-60">{labels[i]}</span>
                      <div className="w-16 p-2 bg-[#1a2535] border border-[#00d4ff]/30 rounded-lg font-mono text-center text-sm text-[#00d4ff] font-bold">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b]">Baseline (V₁)</label>
                <div className="flex gap-3 p-3 bg-[#1a2535] border border-[#1e3a5f] rounded-2xl">
                  {vectorA.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <span className="text-[8px] font-bold text-[#64748b]">{labels[i]}</span>
                      <input 
                        type="number" 
                        value={val} 
                        onChange={(e) => updateVectorA(i, e.target.value)}
                        className="w-16 p-2 bg-[#0d1726] border border-[#1e3a5f] rounded-lg font-mono text-center text-sm text-[#e2e8f0] focus:border-[#00d4ff] outline-none transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Plus className="w-4 h-4 text-[#1e3a5f] mt-8" />

              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b]">Change (V₂)</label>
                <div className="flex gap-3 p-3 bg-[#1a2535] border border-[#1e3a5f] rounded-2xl">
                  {vectorB.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <span className="text-[8px] font-bold text-[#64748b]">{labels[i]}</span>
                      <input 
                        type="number" 
                        value={val} 
                        onChange={(e) => updateVectorB(i, e.target.value)}
                        className="w-16 p-2 bg-[#0d1726] border border-[#1e3a5f] rounded-lg font-mono text-center text-sm text-[#e2e8f0] focus:border-[#00d4ff] outline-none transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <ArrowRight className="w-4 h-4 text-[#1e3a5f] mt-8" />

              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#00d4ff]">New State (V₁ + V₂)</label>
                <div className="flex gap-3 p-3 bg-[#00d4ff]/5 border border-[#00d4ff]/20 rounded-2xl">
                  {resultAddition.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <span className="text-[8px] font-bold text-[#00d4ff] opacity-60">{labels[i]}</span>
                      <div className="w-16 p-2 bg-[#1a2535] border border-[#00d4ff]/30 rounded-lg font-mono text-center text-sm text-[#00d4ff] font-bold">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-[#1e3a5f] flex flex-wrap gap-8">
        {[
          { label: 'HR', desc: 'Heart Rate (bpm)' },
          { label: 'SBP', desc: 'Systolic BP (mmHg)' },
          { label: 'DBP', desc: 'Diastolic BP (mmHg)' }
        ].map((l, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-[#00d4ff] rounded-full shadow-[0_0_8px_rgba(0,212,255,0.5)]" />
            <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest">
              <span className="text-[#e2e8f0]">{l.label}:</span> {l.desc}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
