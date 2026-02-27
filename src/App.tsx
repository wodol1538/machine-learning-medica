import React, { useState } from 'react';
import { 
  BookOpen, 
  Brain, 
  BarChart2, 
  Grid3X3, 
  Stethoscope, 
  ChevronRight, 
  GraduationCap,
  PlayCircle,
  CheckCircle2,
  LayoutDashboard,
  Sparkles,
  HelpCircle,
  Check,
  X,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { MODULES } from './constants';
import { AITutor } from './components/AITutor';
import { NormalDistributionPlot, MatrixVisualization } from './components/Visualizations';
import { LinearAlgebraLab } from './components/LinearAlgebraLab';
import { cn } from './lib/utils';
import { QuizQuestion } from './types';

const iconMap: Record<string, any> = {
  Grid3X3,
  BarChart2,
  Brain,
  Stethoscope
};

function Quiz({ questions, onComplete }: { questions: QuizQuestion[], onComplete: (score: number) => void }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
      onComplete(score + (selectedOption === currentQuestion.correctAnswer ? 1 : 0));
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <GraduationCap className="w-8 h-8 text-indigo-600" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Quiz Complete!</h3>
        <p className="text-slate-500 mb-6">You scored {score} out of {questions.length}</p>
        <button 
          onClick={resetQuiz}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all mx-auto"
        >
          <RotateCcw className="w-4 h-4" /> Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question {currentQuestionIndex + 1} of {questions.length}</span>
        <div className="h-1.5 w-32 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 transition-all" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}></div>
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-800 mb-4">{currentQuestion.question}</h3>

      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
          let variant = "default";
          if (isAnswered) {
            if (index === currentQuestion.correctAnswer) variant = "correct";
            else if (index === selectedOption) variant = "incorrect";
          } else if (index === selectedOption) {
            variant = "selected";
          }

          return (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              disabled={isAnswered}
              className={cn(
                "w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between group",
                variant === "default" && "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30",
                variant === "selected" && "border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500",
                variant === "correct" && "border-emerald-500 bg-emerald-50 text-emerald-700",
                variant === "incorrect" && "border-rose-500 bg-rose-50 text-rose-700"
              )}
            >
              <span className="text-sm font-medium">{option}</span>
              {variant === "correct" && <Check className="w-4 h-4" />}
              {variant === "incorrect" && <X className="w-4 h-4" />}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {isAnswered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-4 rounded-xl text-sm",
              selectedOption === currentQuestion.correctAnswer ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
            )}
          >
            <p className="font-bold mb-1">{selectedOption === currentQuestion.correctAnswer ? "Correct!" : "Not quite."}</p>
            <p className="opacity-80">{currentQuestion.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-4">
        {!isAnswered ? (
          <button
            onClick={handleCheckAnswer}
            disabled={selectedOption === null}
            className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 transition-all"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            {currentQuestionIndex === questions.length - 1 ? "See Results" : "Next Question"} <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [showQuiz, setShowQuiz] = useState(false);

  const activeModule = MODULES.find(m => m.id === activeModuleId);

  const toggleComplete = (id: string) => {
    setCompletedModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleQuizComplete = (score: number) => {
    if (score === activeModule?.quiz?.length) {
      if (activeModuleId) toggleComplete(activeModuleId);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveModuleId(null); setShowQuiz(false); }}>
            <div className="bg-indigo-600 p-2 rounded-xl">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">MedML <span className="text-indigo-600">Academy</span></h1>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <button className="hover:text-indigo-600 transition-colors">Curriculum</button>
            <button className="hover:text-indigo-600 transition-colors">Research Tools</button>
            <div className="h-4 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                <span className="text-xs font-bold text-slate-500">DR</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar / Curriculum */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <LayoutDashboard className="w-4 h-4 text-slate-400" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Learning Path</h2>
            </div>
            
            <div className="space-y-2">
              {MODULES.map((module) => {
                const Icon = iconMap[module.icon] || BookOpen;
                const isActive = activeModuleId === module.id;
                const isCompleted = completedModules.includes(module.id);

                return (
                  <button
                    key={module.id}
                    onClick={() => { setActiveModuleId(module.id); setShowQuiz(false); }}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left group relative overflow-hidden",
                      isActive 
                        ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200" 
                        : isCompleted
                          ? "bg-emerald-50/50 text-emerald-800 hover:bg-emerald-50"
                          : "hover:bg-slate-50 text-slate-600"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg transition-colors",
                      isActive 
                        ? "bg-indigo-600 text-white" 
                        : isCompleted
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                    )}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{module.title}</p>
                      <p className={cn(
                        "text-[10px] uppercase tracking-tighter",
                        isCompleted ? "text-emerald-600 font-bold" : "opacity-60"
                      )}>
                        {isCompleted ? "Completed" : module.category}
                      </p>
                    </div>
                    {isCompleted && (
                      <div className="bg-emerald-100 p-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-xl shadow-indigo-200 overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="font-bold mb-2">Your Progress</h3>
              <div className="flex items-end gap-2 mb-4">
                <span className="text-4xl font-black">{Math.round((completedModules.length / MODULES.length) * 100)}%</span>
                <span className="text-xs opacity-80 mb-1">Complete</span>
              </div>
              <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-white"
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedModules.length / MODULES.length) * 100}%` }}
                />
              </div>
            </div>
            <Sparkles className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 rotate-12" />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            {!activeModuleId ? (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm text-center">
                  <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <Brain className="w-10 h-10 text-indigo-600" />
                  </div>
                  <h2 className="text-4xl font-serif font-bold mb-4">Master Machine Learning for Medicine</h2>
                  <p className="text-lg text-slate-500 max-w-lg mx-auto mb-8">
                    Bridge the gap between clinical practice and advanced data science. Start your journey with the foundations.
                  </p>
                  <button 
                    onClick={() => setActiveModuleId(MODULES[0].id)}
                    className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2 mx-auto"
                  >
                    Start Curriculum <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <Stethoscope className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h3 className="font-bold">Clinical Focus</h3>
                    </div>
                    <p className="text-sm text-slate-500">Every lesson is designed with medical research and practice in mind.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <PlayCircle className="w-5 h-5 text-amber-600" />
                      </div>
                      <h3 className="font-bold">Interactive Labs</h3>
                    </div>
                    <p className="text-sm text-slate-500">Visualize complex math through interactive diagrams and real data.</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={activeModuleId + (showQuiz ? '-quiz' : '-content')}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[600px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-1 rounded mb-2 inline-block">
                      {activeModule?.category}
                    </span>
                    <h2 className="text-3xl font-bold text-slate-900">{activeModule?.title}</h2>
                  </div>
                  <div className="flex gap-2">
                    {activeModule?.quiz && (
                      <button 
                        onClick={() => setShowQuiz(!showQuiz)}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                          showQuiz 
                            ? "bg-slate-900 text-white" 
                            : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                        )}
                      >
                        <HelpCircle className="w-4 h-4" /> {showQuiz ? "Back to Lesson" : "Take Quiz"}
                      </button>
                    )}
                    <button 
                      onClick={() => toggleComplete(activeModuleId)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                        completedModules.includes(activeModuleId)
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                    >
                      {completedModules.includes(activeModuleId) ? (
                        <><CheckCircle2 className="w-4 h-4" /> Completed</>
                      ) : (
                        "Mark as Complete"
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex-1">
                  {showQuiz && activeModule?.quiz ? (
                    <Quiz questions={activeModule.quiz} onComplete={handleQuizComplete} />
                  ) : (
                    <div className="prose prose-slate max-w-none">
                      <div className="markdown-body">
                        <Markdown>{activeModule?.content}</Markdown>
                      </div>
                      {activeModuleId === 'linear-algebra' && <LinearAlgebraLab />}
                    </div>
                  )}
                </div>

                {!showQuiz && (
                  <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center">
                    <button 
                      onClick={() => {
                        const idx = MODULES.findIndex(m => m.id === activeModuleId);
                        if (idx > 0) setActiveModuleId(MODULES[idx-1].id);
                      }}
                      disabled={MODULES.findIndex(m => m.id === activeModuleId) === 0}
                      className="text-sm font-bold text-slate-400 hover:text-slate-600 disabled:opacity-0 transition-all"
                    >
                      ← Previous Lesson
                    </button>
                    <button 
                      onClick={() => {
                        const idx = MODULES.findIndex(m => m.id === activeModuleId);
                        if (idx < MODULES.length - 1) setActiveModuleId(MODULES[idx+1].id);
                        else setActiveModuleId(null);
                      }}
                      className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2"
                    >
                      {MODULES.findIndex(m => m.id === activeModuleId) === MODULES.length - 1 ? "Finish Curriculum" : "Next Lesson"} <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Sidebar / Tools */}
        <div className="lg:col-span-3 space-y-6">
          <AITutor context={activeModule?.title} />
          
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 px-2">Visual Lab</h3>
            {activeModuleId === 'linear-algebra' && <MatrixVisualization />}
            {activeModuleId === 'statistics-basics' && <NormalDistributionPlot />}
            {!activeModuleId && (
              <div className="bg-slate-100 p-6 rounded-2xl border border-dashed border-slate-300 text-center">
                <p className="text-xs text-slate-400">Select a module to see interactive visualizations</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">© 2026 MedML Academy. Designed for medical researchers.</p>
          <div className="flex gap-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <a href="#" className="hover:text-indigo-600">Terms</a>
            <a href="#" className="hover:text-indigo-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
