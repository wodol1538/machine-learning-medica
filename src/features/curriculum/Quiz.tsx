import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { QuizQuestion } from '../../core/types';
import { cn } from '../../lib/utils';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

export function Quiz({ questions, onComplete }: QuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = questions[currentIdx];

  const handleSelect = (idx: number) => {
    if (showFeedback) return;
    setSelectedIdx(idx);
  };

  const handleCheck = () => {
    if (selectedIdx === null) return;
    if (selectedIdx === currentQ.correctAnswer) {
      setScore(prev => prev + 1);
    }
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedIdx(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
      onComplete(score + (selectedIdx === currentQ.correctAnswer ? 1 : 0));
    }
  };

  if (isFinished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-[#111827] border border-[#1e3a5f] rounded-3xl p-12 text-center">
        <div className="w-20 h-20 bg-[#10b981]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-[#10b981]" />
        </div>
        <h3 className="font-serif text-3xl font-bold mb-4 text-[#e2e8f0]">Quiz Complete!</h3>
        <div className="text-5xl font-mono font-black text-[#00d4ff] mb-4">{pct}%</div>
        <p className="text-[#64748b] mb-8">You got {score} out of {questions.length} questions correct.</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-[#00d4ff] text-[#000] rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2 mx-auto"
        >
          <RotateCcw className="w-4 h-4" /> Retake Course
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#111827] border border-[#1e3a5f] rounded-3xl p-8 md:p-12">
      <div className="flex justify-between items-center mb-8">
        <div className="text-xs font-bold uppercase tracking-widest text-[#64748b]">
          Question {currentIdx + 1} of {questions.length}
        </div>
        <div className="h-1.5 w-32 bg-[#1a2535] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#00d4ff] transition-all duration-500" 
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <h3 className="text-xl font-bold mb-8 text-[#e2e8f0] leading-relaxed">
        {currentQ.question}
      </h3>

      <div className="space-y-3 mb-10">
        {currentQ.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={showFeedback}
            className={cn(
              "w-full p-4 rounded-xl border text-left text-sm transition-all flex items-center justify-between",
              selectedIdx === i 
                ? "border-[#00d4ff] bg-[#00d4ff]/5 text-[#00d4ff]" 
                : "border-[#1e3a5f] bg-[#1a2535] text-[#94a3b8] hover:border-[#00d4ff]/50",
              showFeedback && i === currentQ.correctAnswer && "border-[#10b981] bg-[#10b981]/10 text-[#10b981]",
              showFeedback && selectedIdx === i && i !== currentQ.correctAnswer && "border-rose-500 bg-rose-500/10 text-rose-500"
            )}
          >
            {opt}
            {showFeedback && i === currentQ.correctAnswer && <CheckCircle2 className="w-4 h-4" />}
            {showFeedback && selectedIdx === i && i !== currentQ.correctAnswer && <XCircle className="w-4 h-4" />}
          </button>
        ))}
      </div>

      {showFeedback && (
        <div className={cn(
          "p-4 rounded-xl mb-8 text-sm leading-relaxed border",
          selectedIdx === currentQ.correctAnswer 
            ? "bg-[#10b981]/5 border-[#10b981]/20 text-[#10b981]" 
            : "bg-rose-500/5 border-rose-500/20 text-rose-500"
        )}>
          <div className="font-bold uppercase text-[10px] tracking-widest mb-1">
            {selectedIdx === currentQ.correctAnswer ? 'Correct' : 'Incorrect'}
          </div>
          {currentQ.explanation}
        </div>
      )}

      <div className="flex justify-end">
        {!showFeedback ? (
          <button
            onClick={handleCheck}
            disabled={selectedIdx === null}
            className="px-8 py-3 bg-[#00d4ff] text-[#000] rounded-xl font-bold hover:opacity-90 disabled:opacity-50 transition-all"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-[#1a2535] border border-[#1e3a5f] text-[#e2e8f0] rounded-xl font-bold hover:border-[#00d4ff] transition-all flex items-center gap-2"
          >
            {currentIdx < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
