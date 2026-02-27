import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

interface Point {
  x: number;
  y: number;
  cx: number;
  cy: number;
}

export function RegressionLab() {
  const [points, setPoints] = useState<Point[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = '#1e3a5f'; ctx.lineWidth = 0.8;
    for (let x = 60; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H - 30); ctx.stroke(); }
    for (let y = 0; y < H - 30; y += 50) { ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(W, y); ctx.stroke(); }
    
    // Axes
    ctx.strokeStyle = '#2a4a6f'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(50, 10); ctx.lineTo(50, H - 30); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(50, H - 30); ctx.lineTo(W - 10, H - 30); ctx.stroke();

    // Points
    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.cx, p.cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,212,255,0.8)'; ctx.fill();
    });

    // Regression
    if (points.length >= 2) {
      const n = points.length;
      const xs = points.map(p => p.x), ys = points.map(p => p.y);
      const mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
      const num = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0);
      const den = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
      const b1 = den !== 0 ? num / den : 0, b0 = my - b1 * mx;

      const X_to_canvasX = (x: number) => 50 + (x - 0.5) * (W - 60) / (3.5 - 0.5);
      const Y_to_canvasY = (y: number) => (H - 30) - (y) * (H - 50) / 125;

      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 3]);
      ctx.beginPath();
      ctx.moveTo(X_to_canvasX(0.5), Y_to_canvasY(b0 + b1 * 0.5));
      ctx.lineTo(X_to_canvasX(3.5), Y_to_canvasY(b0 + b1 * 3.5));
      ctx.stroke();
      ctx.setLineDash([]);
    }
  };

  useEffect(() => {
    draw();
  }, [points]);

  const handleCanvasClick = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;
    const H = canvas.height;
    if (cx < 50 || cx > canvas.width - 10 || cy > H - 30) return;

    const x = (cx - 50) * (3.5 - 0.5) / (canvas.width - 60) + 0.5;
    const y = (H - 30 - cy) * 125 / (H - 50);
    setPoints([...points, { cx, cy, x, y }]);
  };

  return (
    <div className="bg-[#111827] border border-[#1e3a5f] rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-sm font-bold text-[#10b981] flex items-center gap-2">
          <div className="w-2 h-2 bg-[#10b981] rounded-full" />
          Linear Regression Lab
        </h4>
        <button 
          onClick={() => setPoints([])}
          className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-[#1a2535] border border-[#1e3a5f] rounded-lg hover:border-rose-500 transition-colors"
        >
          Clear Points
        </button>
      </div>
      
      <canvas 
        ref={canvasRef}
        width={600}
        height={300}
        onClick={handleCanvasClick}
        className="w-full bg-[#0d1726] rounded-xl cursor-crosshair"
      />
      
      <p className="mt-4 text-[10px] text-[#64748b] italic text-center">
        Click on the plot to add patient data points (Creatinine vs eGFR).
      </p>
    </div>
  );
}
