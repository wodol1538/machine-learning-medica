import React, { useState, useEffect } from 'react';
import { Layout } from './shared/components/Layout';
import { Dashboard } from './features/curriculum/Dashboard';
import { LessonView } from './features/curriculum/LessonView';
import { AITutor } from './features/tutor/AITutor';
import { MODULES } from './core/constants';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('medml_progress');
    if (saved) {
      setCompletedModules(JSON.parse(saved));
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('medml_progress', JSON.stringify(completedModules));
  }, [completedModules]);

  const handleModuleSelect = (id: string) => {
    setActiveModuleId(id);
    setActivePage('lesson');
  };

  const toggleComplete = (id: string) => {
    setCompletedModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const progress = Math.round((completedModules.length / MODULES.length) * 100);

  return (
    <Layout 
      activePage={activePage === 'lesson' ? 'math' : activePage} 
      onPageChange={(page) => {
        setActivePage(page);
        setActiveModuleId(null);
      }}
      progress={progress}
    >
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8">
        <div className="min-w-0">
          {activePage === 'dashboard' && (
            <Dashboard 
              completedModules={completedModules} 
              onModuleSelect={handleModuleSelect} 
            />
          )}
          
          {activePage === 'lesson' && activeModuleId && (
            <LessonView 
              moduleId={activeModuleId}
              completedModules={completedModules}
              onToggleComplete={toggleComplete}
              onBack={() => setActivePage('dashboard')}
            />
          )}

          {(activePage === 'math' || activePage === 'stats' || activePage === 'ml' || activePage === 'practice') && (
            <div className="py-20 text-center">
              <h2 className="text-2xl font-serif font-bold mb-4">Under Construction</h2>
              <p className="text-[#64748b]">This section is coming soon. Please explore the Dashboard for available modules.</p>
              <button 
                onClick={() => setActivePage('dashboard')}
                className="mt-8 px-6 py-2 bg-[#1a2535] border border-[#1e3a5f] rounded-xl text-sm font-bold hover:border-[#00d4ff] transition-colors"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </div>

        <aside className="hidden xl:block">
          <div className="sticky top-24 space-y-6">
            <AITutor context={activeModuleId ? MODULES.find(m => m.id === activeModuleId)?.title : 'General Medical Machine Learning'} />
            
            <div className="bg-[#111827] border border-[#1e3a5f] rounded-2xl p-6">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#64748b] mb-4">Quick Stats</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#94a3b8]">Modules Done</span>
                  <span className="text-sm font-mono font-bold text-[#10b981]">{completedModules.length} / {MODULES.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#94a3b8]">Learning Streak</span>
                  <span className="text-sm font-mono font-bold text-[#f59e0b]">2 Days</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </Layout>
  );
}
