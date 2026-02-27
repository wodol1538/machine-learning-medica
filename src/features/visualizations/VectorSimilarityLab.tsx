import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export function VectorSimilarityLab() {
  const [v1, setV1] = useState({ x: 120, y: 80 });
  const [v2, setV2] = useState({ x: 150, y: 100 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2 - 80, cy = H / 2;
    const scale = 0.5;
    const norm = (v: number) => (v - 130) * scale;

    const v1x = norm(v1.x), v1y = -norm(v1.y);
    const v2x = norm(v2.x), v2y = -norm(v2.y);

    // Grid
    ctx.strokeStyle = '#1e3a5f'; ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // Axes
    ctx.strokeStyle = '#2a4a6f'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W * 0.65, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();

    const drawArrow = (x: number, y: number, col: string, label: string) => {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + x, cy + y); ctx.stroke();
      const angle = Math.atan2(y, x);
      ctx.beginPath();
      ctx.moveTo(cx + x, cy + y);
      ctx.lineTo(cx + x - 10 * Math.cos(angle - 0.4), cy + y - 10 * Math.sin(angle - 0.4));
      ctx.lineTo(cx + x - 10 * Math.cos(angle + 0.4), cy + y - 10 * Math.sin(angle + 0.4));
      ctx.closePath(); ctx.fill();
      ctx.font = '600 10px DM Sans'; ctx.textAlign = 'center';
      ctx.fillText(label, cx + x + 15 * Math.cos(angle), cy + y + 15 * Math.sin(angle));
    };

    drawArrow(v1x, v1y, '#00d4ff', 'Patient A');
    drawArrow(v2x, v2y, '#7c3aed', 'Patient B');

    // Similarity
    const dot = v1.x * v2.x + v1.y * v2.y;
    const mag1 = Math.sqrt(v1.x ** 2 + v1.y ** 2);
    const mag2 = Math.sqrt(v2.x ** 2 + v2.y ** 2);
    const cosine = dot / (mag1 * mag2);

    ctx.font = '11px DM Mono'; ctx.textAlign = 'left';
    ctx.fillStyle = '#64748b'; ctx.fillText(`A: [${v1.x}, ${v1.y}]`, W * 0.67, 40);
    ctx.fillStyle = '#a78bfa'; ctx.fillText(`B: [${v2.x}, ${v2.y}]`, W * 0.67, 65);
    ctx.fillStyle = '#10b981'; ctx.fillText(`Similarity: ${cosine.toFixed(3)}`, W * 0.67, 100);
  };

  useEffect(() => {
    draw();
  }, [v1, v2]);

  return (
    <div className="bg-[#111827] border border-[#1e3a5f] rounded-2xl p-6">
      <h4 className="text-sm font-bold text-[#00d4ff] flex items-center gap-2 mb-6">
        <div className="w-2 h-2 bg-[#00d4ff] rounded-full" />
        Vector Similarity Lab
      </h4>
      
      <canvas ref={canvasRef} width={600} height={200} className="w-full bg-[#0d1726] rounded-xl mb-6" />

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-[8px] font-bold uppercase text-[#64748b]"><span>A: Glucose</span><span>{v1.x}</span></div>
            <input type="range" min="70" max="200" value={v1.x} onChange={(e) => setV1({ ...v1, x: parseInt(e.target.value) })} className="w-full accent-[#00d4ff]" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[8px] font-bold uppercase text-[#64748b]"><span>A: BP</span><span>{v1.y}</span></div>
            <input type="range" min="60" max="180" value={v1.y} onChange={(e) => setV1({ ...v1, y: parseInt(e.target.value) })} className="w-full accent-[#00d4ff]" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-[8px] font-bold uppercase text-[#64748b]"><span>B: Glucose</span><span>{v2.x}</span></div>
            <input type="range" min="70" max="200" value={v2.x} onChange={(e) => setV2({ ...v2, x: parseInt(e.target.value) })} className="w-full accent-[#7c3aed]" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[8px] font-bold uppercase text-[#64748b]"><span>B: BP</span><span>{v2.y}</span></div>
            <input type="range" min="60" max="180" value={v2.y} onChange={(e) => setV2({ ...v2, y: parseInt(e.target.value) })} className="w-full accent-[#7c3aed]" />
          </div>
        </div>
      </div>
    </div>
  );
}
