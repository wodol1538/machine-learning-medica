import React from 'react';
import { MODULES } from '../../core/constants';
import { ModuleCard } from '../../shared/components/ModuleCard';

interface DashboardProps {
  completedModules: string[];
  onModuleSelect: (id: string) => void;
}

export function Dashboard({ completedModules, onModuleSelect }: DashboardProps) {
  const getProgress = (moduleId: string) => {
    return completedModules.includes(moduleId) ? 100 : 0; // Simplified for now
  };

  return (
    <div className="space-y-12">
      <section className="relative bg-gradient-to-br from-[#00d4ff]/5 to-[#7c3aed]/5 border border-[#1e3a5f] rounded-3xl p-12 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] bg-radial-gradient from-[#00d4ff]/10 to-transparent rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-serif text-5xl font-black leading-[1.1] mb-6">
            Master <span className="text-[#00d4ff] italic">Machine Learning</span> for Medicine
          </h2>
          <p className="text-lg text-[#64748b] leading-relaxed mb-8">
            A structured, visual curriculum taking you from linear algebra and probability through deep learning — with every concept grounded in real medical applications.
          </p>
          
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-1.5 rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff] text-xs font-bold uppercase tracking-widest">🔬 Medical Context</span>
            <span className="px-4 py-1.5 rounded-full border border-[#7c3aed]/30 bg-[#7c3aed]/10 text-[#a78bfa] text-xs font-bold uppercase tracking-widest">📈 Interactive Visuals</span>
            <span className="px-4 py-1.5 rounded-full border border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981] text-xs font-bold uppercase tracking-widest">🧪 Practice Exercises</span>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-serif text-2xl font-bold mb-8 text-[#e2e8f0]">Your Learning Path</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MODULES.map((module) => (
            <ModuleCard
              key={module.id}
              icon={module.icon === 'Grid3X3' ? '📐' : module.icon === 'BarChart2' ? '📊' : module.icon === 'Brain' ? '🤖' : '🩺'}
              tag={`Module ${MODULES.indexOf(module) + 1}`}
              title={module.title}
              description={module.description}
              lessons={module.quiz?.length || 5}
              progress={getProgress(module.id)}
              onClick={() => onModuleSelect(module.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
