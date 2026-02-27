import React, { useState, useMemo } from 'react';
import { cn } from '../../lib/utils';

export function BayesCalculator() {
  const [prev, setPrev] = useState(5);
  const [sens, setSens] = useState(90);
  const [spec, setSpec] = useState(95);

  const stats = useMemo(() => {
    const p = prev / 100;
    const se = sens / 100;
    const sp = spec / 100;
    
    const TP = p * se;
    const FN = p * (1 - se);
    const TN = (1 - p) * sp;
    const FP = (1 - p) * (1 - sp);
    
    const PPV = TP / (TP + FP);
    const NPV = TN / (TN + FN);
    
    return { TP, FN, TN, FP, PPV, NPV };
  }, [prev, sens, spec]);

  return (
    <div className="bg-[#111827] border border-[#1e3a5f] rounded-2xl p-6">
      <h4 className="text-sm font-bold text-[#a78bfa] flex items-center gap-2 mb-6">
        <div className="w-2 h-2 bg-[#a78bfa] rounded-full" />
        Bayesian Screening Calculator
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#64748b]">
              <span>Prevalence</span>
              <span>{prev}%</span>
            </div>
            <input type="range" min="1" max="50" value={prev} onChange={(e) => setPrev(parseInt(e.target.value))} className="w-full accent-[#a78bfa]" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#64748b]">
              <span>Sensitivity</span>
              <span>{sens}%</span>
            </div>
            <input type="range" min="50" max="99" value={sens} onChange={(e) => setSens(parseInt(e.target.value))} className="w-full accent-[#a78bfa]" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#64748b]">
              <span>Specificity</span>
              <span>{spec}%</span>
            </div>
            <input type="range" min="50" max="99" value={spec} onChange={(e) => setSpec(parseInt(e.target.value))} className="w-full accent-[#a78bfa]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#1a2535] border border-[#1e3a5f] rounded-xl p-4 flex flex-col justify-center">
            <div className="text-[9px] font-bold uppercase text-[#a78bfa] mb-1">PPV</div>
            <div className="text-2xl font-mono font-bold text-[#a78bfa]">{(stats.PPV * 100).toFixed(1)}%</div>
            <div className="text-[8px] text-[#64748b] mt-1 italic">Prob. of disease if Test+</div>
          </div>
          <div className="bg-[#1a2535] border border-[#1e3a5f] rounded-xl p-4 flex flex-col justify-center">
            <div className="text-[9px] font-bold uppercase text-[#00d4ff] mb-1">NPV</div>
            <div className="text-2xl font-mono font-bold text-[#00d4ff]">{(stats.NPV * 100).toFixed(1)}%</div>
            <div className="text-[8px] text-[#64748b] mt-1 italic">Prob. healthy if Test-</div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-2">
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center">
          <div className="text-[8px] font-bold uppercase text-emerald-500 mb-1">True Positives</div>
          <div className="text-xs font-mono font-bold text-emerald-400">{(stats.TP * 1000).toFixed(0)} / 1000</div>
        </div>
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-center">
          <div className="text-[8px] font-bold uppercase text-rose-500 mb-1">False Positives</div>
          <div className="text-xs font-mono font-bold text-rose-400">{(stats.FP * 1000).toFixed(0)} / 1000</div>
        </div>
      </div>
    </div>
  );
}
