import React, { useState, useRef, useEffect, useMemo } from 'react';
import { cn } from '../../lib/utils';

interface NormalDistributionProps {
  mu?: number;
  sigma?: number;
  interactive?: boolean;
}

export function NormalDistribution({ mu: initialMu = 0, sigma: initialSigma = 1, interactive = true }: NormalDistributionProps) {
  const [mu, setMu] = useState(initialMu);
  const [sigma, setSigma] = useState(initialSigma);
  const [shading, setShading] = useState(true);
  const [hoverX, setHoverX] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // PDF formula
  const pdf = (x: number, m: number, s: number) => {
    return (1 / (s * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * ((x - m) / s) ** 2);
  };

  // CDF via error function approximation
  const erf = (x: number) => {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1=0.254829592,a2=-0.284496736,a3=1.421413741,a4=-1.453152027,a5=1.061405429,p=0.3275911;
    const t = 1.0/(1.0+p*x);
    const y = 1.0-(((((a5*t+a4)*t)+a3)*t+a2)*t+a1)*t*Math.exp(-x*x);
    return sign*y;
  };

  const cdf = (x: number, m: number, s: number) => {
    return 0.5 * (1 + erf((x - m) / (s * Math.sqrt(2))));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const PAD_L = 60, PAD_R = 30, PAD_T = 40, PAD_B = 52;
    const plotW = W - PAD_L - PAD_R;
    const plotH = H - PAD_T - PAD_B;

    const xMin = Math.min(mu - 4.2 * sigma, -4.5);
    const xMax = Math.max(mu + 4.2 * sigma, 4.5);
    const yMax = pdf(mu, mu, sigma) * 1.18;

    const toCanvasX = (x: number) => PAD_L + (x - xMin) / (xMax - xMin) * plotW;
    const toCanvasY = (y: number) => PAD_T + plotH - (y / yMax) * plotH;
    const fromCanvasX = (cx: number) => xMin + (cx - PAD_L) / plotW * (xMax - xMin);

    // Shading
    if (shading) {
      const regions = [
        { sigmas: 3, color: 'rgba(16,185,129,0.13)' },
        { sigmas: 2, color: 'rgba(0,212,255,0.18)' },
        { sigmas: 1, color: 'rgba(124,58,237,0.28)' },
      ];
      regions.forEach(({ sigmas, color }) => {
        const x0 = mu - sigmas * sigma;
        const x1 = mu + sigmas * sigma;
        ctx.beginPath();
        ctx.moveTo(toCanvasX(x0), toCanvasY(0));
        const steps = 100;
        for (let i = 0; i <= steps; i++) {
          const xv = x0 + (x1 - x0) * i / steps;
          ctx.lineTo(toCanvasX(xv), toCanvasY(pdf(xv, mu, sigma)));
        }
        ctx.lineTo(toCanvasX(x1), toCanvasY(0));
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      });
    }

    // Grid
    ctx.strokeStyle = '#1a2d47'; ctx.lineWidth = 0.8;
    for (let i = 1; i <= 5; i++) {
      const y = (yMax * i / 5);
      const cy = toCanvasY(y);
      ctx.beginPath(); ctx.moveTo(PAD_L, cy); ctx.lineTo(W - PAD_R, cy); ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = '#2a4a6f'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(PAD_L, PAD_T); ctx.lineTo(PAD_L, PAD_T + plotH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(PAD_L, PAD_T + plotH); ctx.lineTo(W - PAD_R, PAD_T + plotH); ctx.stroke();

    // Ticks
    ctx.fillStyle = '#64748b'; ctx.font = '10px DM Sans'; ctx.textAlign = 'center';
    [-3, -2, -1, 0, 1, 2, 3].forEach(k => {
      const xv = mu + k * sigma;
      if (xv < xMin || xv > xMax) return;
      const cx2 = toCanvasX(xv);
      ctx.fillText(k === 0 ? 'μ' : `μ${k > 0 ? '+' : ''}${k}σ`, cx2, PAD_T + plotH + 16);
      ctx.fillText(xv.toFixed(1), cx2, PAD_T + plotH + 30);
    });

    // Curve
    ctx.beginPath();
    const gradient = ctx.createLinearGradient(PAD_L, 0, W - PAD_R, 0);
    gradient.addColorStop(0, '#7c3aed');
    gradient.addColorStop(0.5, '#00d4ff');
    gradient.addColorStop(1, '#7c3aed');
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3;
    const curveSteps = 200;
    for (let i = 0; i <= curveSteps; i++) {
      const xv = xMin + (xMax - xMin) * i / curveSteps;
      const yv = pdf(xv, mu, sigma);
      const cx2 = toCanvasX(xv), cy = toCanvasY(yv);
      i === 0 ? ctx.moveTo(cx2, cy) : ctx.lineTo(cx2, cy);
    }
    ctx.stroke();

    // Hover
    if (hoverX !== null && hoverX >= PAD_L && hoverX <= W - PAD_R) {
      const hx = fromCanvasX(hoverX);
      const hy = pdf(hx, mu, sigma);
      const hcy = toCanvasY(hy);

      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(hoverX, PAD_T); ctx.lineTo(hoverX, PAD_T + plotH); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(PAD_L, hcy); ctx.lineTo(W - PAD_R, hcy); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(hoverX, hcy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#00d4ff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(hoverX, hcy, 9, 0, Math.PI * 2); ctx.stroke();
    }
  }, [mu, sigma, shading, hoverX]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    setHoverX((e.clientX - rect.left) * scaleX);
  };

  const stats = useMemo(() => {
    const peak = pdf(mu, mu, sigma);
    const p1 = (cdf(mu + sigma, mu, sigma) - cdf(mu - sigma, mu, sigma)) * 100;
    const p2 = (cdf(mu + 2 * sigma, mu, sigma) - cdf(mu - 2 * sigma, mu, sigma)) * 100;
    return { peak, p1, p2 };
  }, [mu, sigma]);

  return (
    <div className="bg-[#111827] border border-[#1e3a5f] rounded-2xl p-6 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-sm font-bold text-[#00d4ff] flex items-center gap-2">
          <div className="w-2 h-2 bg-[#00d4ff] rounded-full" />
          Normal Distribution Lab
        </h4>
        <div className="flex gap-2">
          <button 
            onClick={() => setShading(!shading)}
            className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-[#1a2535] border border-[#1e3a5f] rounded-lg hover:border-[#00d4ff] transition-colors"
          >
            {shading ? 'Hide Shading' : 'Show Shading'}
          </button>
        </div>
      </div>

      <div className="relative group" ref={containerRef}>
        <canvas 
          ref={canvasRef}
          width={600}
          height={300}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverX(null)}
          className="w-full bg-[#0d1726] rounded-xl cursor-crosshair"
        />
        
        {hoverX !== null && (
          <div 
            className="absolute pointer-events-none z-50 bg-[#0a0f1e]/95 border border-[#00d4ff] rounded-xl p-3 shadow-2xl text-[10px] font-mono min-w-[180px]"
            style={{ 
              left: Math.min(hoverX / 2 + 20, 400), 
              top: 20 
            }}
          >
            <div className="text-[#64748b] mb-1">x = {(initialMu + (hoverX - 300) / 50).toFixed(3)}</div>
            <div className="text-[#00d4ff] text-xs font-bold mb-1">PDF = {pdf(initialMu + (hoverX - 300) / 50, mu, sigma).toFixed(5)}</div>
            <div className="text-[#a78bfa]">Percentile = {(cdf(initialMu + (hoverX - 300) / 50, mu, sigma) * 100).toFixed(1)}%</div>
          </div>
        )}
      </div>

      {interactive && (
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#64748b]">
              <span>Mean (μ)</span>
              <span>{mu.toFixed(1)}</span>
            </div>
            <input 
              type="range" min="-3" max="3" step="0.1" value={mu} 
              onChange={(e) => setMu(parseFloat(e.target.value))}
              className="w-full accent-[#00d4ff]"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#64748b]">
              <span>Std Dev (σ)</span>
              <span>{sigma.toFixed(1)}</span>
            </div>
            <input 
              type="range" min="0.3" max="2.5" step="0.1" value={sigma} 
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full accent-[#00d4ff]"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 mt-6">
        {[
          { label: 'Peak f(μ)', val: stats.peak.toFixed(3), col: 'text-[#00d4ff]' },
          { label: '±1σ Coverage', val: stats.p1.toFixed(1) + '%', col: 'text-[#a78bfa]' },
          { label: '±2σ Coverage', val: stats.p2.toFixed(1) + '%', col: 'text-[#10b981]' },
        ].map((s, i) => (
          <div key={i} className="bg-[#1a2535] border border-[#1e3a5f] rounded-xl p-3 text-center">
            <div className="text-[8px] font-bold uppercase text-[#64748b] mb-1">{s.label}</div>
            <div className={cn("text-sm font-mono font-bold", s.col)}>{s.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
