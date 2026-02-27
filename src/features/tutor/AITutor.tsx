import React, { useState } from 'react';
import { MessageSquare, Send, Loader2, Sparkles } from 'lucide-react';
import Markdown from 'react-markdown';
import { getAI, MODELS } from '../../core/api';
import { cn } from '../../lib/utils';

export function AITutor({ context }: { context?: string }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: MODELS.FLASH,
        contents: [
          {
            role: 'user',
            parts: [{ text: `You are a medical machine learning expert tutor. The user is currently learning about: ${context || 'General Machine Learning in Medicine'}. Answer their question clearly, using medical analogies where possible. Question: ${userMessage}` }]
          }
        ],
      });

      setMessages(prev => [...prev, { role: 'ai', content: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: "Error connecting to the AI tutor. Please check your API key." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] bg-[#111827] rounded-2xl border border-[#1e3a5f] shadow-xl overflow-hidden">
      <div className="p-4 border-b border-[#1e3a5f] bg-[#1a2535] flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-[#00d4ff]" />
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#e2e8f0]">Clinical AI Assistant</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.length === 0 && (
          <div className="text-center py-10 text-[#64748b]">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-10" />
            <p className="text-sm">Ask me anything about machine learning in medicine!</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={cn(
              "max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed",
              m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-[#1a2535] text-[#e2e8f0] border border-[#1e3a5f] rounded-tl-none'
            )}>
              <div className="markdown-body prose prose-invert prose-sm max-w-none">
                <Markdown>{m.content}</Markdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[#1a2535] border border-[#1e3a5f] p-3 rounded-2xl rounded-tl-none">
              <Loader2 className="w-4 h-4 animate-spin text-[#00d4ff]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-[#1e3a5f] bg-[#0d1726] flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask a question..."
          className="flex-1 bg-[#1a2535] px-4 py-2 rounded-xl border border-[#1e3a5f] text-sm text-[#e2e8f0] focus:outline-none focus:border-[#00d4ff] transition-all"
        />
        <button
          onClick={handleSend}
          disabled={isLoading}
          className="p-2 bg-[#00d4ff] text-[#000] rounded-xl hover:opacity-90 disabled:opacity-50 transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
