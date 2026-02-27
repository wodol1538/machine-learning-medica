import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { ChevronRight, HelpCircle, CheckCircle2, BookOpen, GraduationCap } from 'lucide-react';
import { MODULES } from '../../core/constants';
import { cn } from '../../lib/utils';
import { VectorSimilarityLab } from '../visualizations/VectorSimilarityLab';
import { BayesCalculator } from '../visualizations/BayesCalculator';
import { NormalDistribution } from '../visualizations/NormalDistribution';
import { RegressionLab } from '../visualizations/RegressionLab';
import { MedicalVisualizer } from '../visualizations/MedicalVisualizer';
import { Quiz } from './Quiz';

interface LessonViewProps {
  moduleId: string;
  completedModules: string[];
  onToggleComplete: (id: string) => void;
  onBack: () => void;
}

export function LessonView({ moduleId, completedModules, onToggleComplete, onBack }: LessonViewProps) {
  const [showQuiz, setShowQuiz] = useState(false);
  const module = MODULES.find(m => m.id === moduleId);
  const isCompleted = completedModules.includes(moduleId);

  if (!module) return null;

  const handleQuizComplete = (score: number) => {
    if (score === module.quiz?.length) {
      onToggleComplete(moduleId);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
      <aside className="bg-[#111827] border border-[#1e3a5f] rounded-2xl p-6 sticky top-24">
        <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748b] mb-6">Curriculum</div>
        <div className="space-y-1">
          {MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => onBack()}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all text-left",
                m.id === moduleId 
                  ? "bg-[#00d4ff]/10 text-[#00d4ff]" 
                  : "text-[#64748b] hover:bg-[#1a2535] hover:text-[#e2e8f0]"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-full border flex items-center justify-center text-[10px]",
                completedModules.includes(m.id) ? "bg-[#10b981] border-[#10b981] text-[#000]" : "border-[#1e3a5f]"
              )}>
                {completedModules.includes(m.id) ? '✓' : ''}
              </div>
              {m.title}
            </button>
          ))}
        </div>
      </aside>

      <div className="space-y-6">
        <div className="flex gap-2">
          <button 
            onClick={() => setShowQuiz(false)}
            className={cn(
              "px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border",
              !showQuiz ? "bg-[#00d4ff] text-[#000] border-[#00d4ff]" : "bg-[#1a2535] text-[#64748b] border-[#1e3a5f]"
            )}
          >
            <BookOpen className="w-4 h-4 inline-block mr-2" />
            Lesson Content
          </button>
          {module.quiz && (
            <button 
              onClick={() => setShowQuiz(true)}
              className={cn(
                "px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border",
                showQuiz ? "bg-[#00d4ff] text-[#000] border-[#00d4ff]" : "bg-[#1a2535] text-[#64748b] border-[#1e3a5f]"
              )}
            >
              <GraduationCap className="w-4 h-4 inline-block mr-2" />
              Take Quiz
            </button>
          )}
        </div>

        {showQuiz && module.quiz ? (
          <Quiz questions={module.quiz} onComplete={handleQuizComplete} />
        ) : (
          <article className="bg-[#111827] border border-[#1e3a5f] rounded-3xl p-8 md:p-12">
            <header className="mb-12">
              <div className="text-xs font-bold uppercase tracking-widest text-[#00d4ff] mb-4">
                Module {MODULES.indexOf(module) + 1} · {module.category}
              </div>
              <h2 className="font-serif text-4xl font-bold mb-6 text-[#e2e8f0]">{module.title}</h2>
              <p className="text-[#64748b] text-lg leading-relaxed">{module.description}</p>
            </header>

            <div className="prose prose-invert prose-slate max-w-none">
              <Markdown
                components={{
                  code(props: any) {
                    const { children, className, node, ...rest } = props;
                    const match = /language-(\w+)/.exec(className || '');
                    if (match && match[1] === 'visual-explanation') {
                      try {
                        const config = JSON.parse(String(children).replace(/\n/g, ''));
                        return <MedicalVisualizer prompt={config.prompt} title={config.title} />;
                      } catch (e) {
                        return <code className={className} {...rest}>{children}</code>;
                      }
                    }
                    return <code className={className} {...rest}>{children}</code>;
                  },
                  h2: ({ children }) => <h2 className="font-serif text-2xl font-bold mt-12 mb-6 text-[#e2e8f0] border-b border-[#1e3a5f] pb-4">{children}</h2>,
                  p: ({ children }) => <p className="text-[#94a3b8] leading-relaxed mb-6">{children}</p>,
                  li: ({ children }) => <li className="text-[#94a3b8] mb-2">{children}</li>,
                }}
              >
                {module.content}
              </Markdown>
            </div>

            {/* Dynamic Interactive Labs based on Module */}
            {moduleId === 'linear-algebra' && (
              <div className="mt-12 space-y-8">
                <VectorSimilarityLab />
              </div>
            )}
            {moduleId === 'statistics-basics' && (
              <div className="mt-12 space-y-8">
                <NormalDistribution />
                <BayesCalculator />
              </div>
            )}
            {moduleId === 'supervised-learning' && (
              <div className="mt-12 space-y-8">
                <RegressionLab />
              </div>
            )}

            <footer className="mt-16 pt-8 border-t border-[#1e3a5f] flex justify-between items-center">
              <button 
                onClick={onBack}
                className="text-sm font-bold text-[#64748b] hover:text-[#e2e8f0] transition-colors"
              >
                ← Back to Dashboard
              </button>
              <button 
                onClick={() => onToggleComplete(moduleId)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all",
                  isCompleted 
                    ? "bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30" 
                    : "bg-[#00d4ff] text-[#000] hover:opacity-90"
                )}
              >
                {isCompleted ? <><CheckCircle2 className="w-4 h-4" /> Completed</> : "Mark as Complete"}
              </button>
            </footer>
          </article>
        )}
      </div>
    </div>
  );
}
