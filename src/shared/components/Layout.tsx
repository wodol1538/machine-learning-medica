import React from 'react';
import { GraduationCap, LayoutDashboard } from 'lucide-react';
import { cn } from '../../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onPageChange: (page: string) => void;
  progress: number;
}

export function Layout({ children, activePage, onPageChange, progress }: LayoutProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'math', label: 'Math Foundations', icon: '📐' },
    { id: 'stats', label: 'Statistics', icon: '📊' },
    { id: 'ml', label: 'ML Models', icon: '🤖' },
    { id: 'practice', label: 'Medical Practice', icon: '🩺' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-[#e2e8f0] font-sans selection:bg-indigo-500/30">
      <header className="sticky top-0 z-50 bg-[#060d1f]/80 backdrop-blur-xl border-b border-[#1e3a5f] px-6">
        <div className="max-w-[1400px] mx-auto h-16 flex items-center gap-8">
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => onPageChange('dashboard')}
          >
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-black tracking-tight font-serif">
              MedML <span className="text-indigo-400 font-normal opacity-70">Academy</span>
            </h1>
          </div>

          <nav className="flex items-center gap-1 flex-1 overflow-x-auto no-scrollbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                  activePage === item.id 
                    ? "text-[#00d4ff] bg-[#00d4ff]/10" 
                    : "text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#1a2535]"
                )}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 bg-[#1a2535] border border-[#1e3a5f] rounded-full px-4 py-1.5 text-xs font-bold text-[#10b981]">
            <div className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse" />
            {progress}% COMPLETED
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto p-6 md:p-8">
        {children}
      </main>

      <footer className="border-t border-[#1e3a5f] py-12 px-6 mt-20 bg-[#060d1f]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-[#64748b]">© 2026 MedML Academy. Advanced curriculum for medical researchers.</p>
          <div className="flex gap-8 text-xs font-bold text-[#64748b] uppercase tracking-widest">
            <a href="#" className="hover:text-[#00d4ff] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#00d4ff] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#00d4ff] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
