import React from 'react';
import { cn } from '../../lib/utils';

interface ModuleCardProps {
  icon: string;
  tag: string;
  title: string;
  description: string;
  lessons: number;
  progress: number;
  onClick: () => void;
}

export function ModuleCard({ icon, tag, title, description, lessons, progress, onClick }: ModuleCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group relative bg-[#111827] border border-[#1e3a5f] rounded-2xl p-6 cursor-pointer transition-all hover:border-[#00d4ff] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,212,255,0.1)] overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="text-3xl mb-4">{icon}</div>
      <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748b] mb-2">{tag}</div>
      <h3 className="font-serif text-xl font-bold mb-3 text-[#e2e8f0]">{title}</h3>
      <p className="text-sm text-[#64748b] leading-relaxed mb-6 line-clamp-2">{description}</p>
      
      <div className="flex items-center justify-between gap-4 mt-auto">
        <span className="text-xs font-medium text-[#64748b] whitespace-nowrap">{lessons} lessons</span>
        <div className="h-1 flex-1 bg-[#1a2535] rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] transition-all duration-500" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-bold text-[#00d4ff]">{progress}%</span>
      </div>
    </div>
  );
}
