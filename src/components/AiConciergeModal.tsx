import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, Coffee } from 'lucide-react';

interface AiConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReservation: () => void;
}

export const AiConciergeModal: React.FC<AiConciergeModalProps> = ({
  isOpen,
  onClose,
  onOpenReservation
}) => {
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your Cafe AI Concierge at THE CAFE & ROOFTOP, Bhandara. Looking for recommendations on our artisan coffee, wood-fired pizzas, or want to book a candlelight rooftop table?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userIdea: userMsg, selectedServices: ['Cafe Concierge'] })
      });
      const data = await res.json();
      const aiResponse = data.strategy || 'Our rooftop is open daily from 4 PM with breathtaking Bhandara sunset views! Try our Signature Cappuccino and Wood-Fired Margherita Royale.';
      
      setMessages((prev) => [...prev, { sender: 'ai', text: aiResponse }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'I recommend trying our Signature Rooftop Cappuccino paired with our New York Baked Cheesecake! Would you like to reserve a table?'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden relative flex flex-col h-[600px]">
        
        {/* Header */}
        <div className="p-5 border-b border-neutral-200 flex items-center justify-between bg-neutral-900 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base">Cafe AI Concierge</h3>
              <p className="text-[10px] text-amber-400 uppercase tracking-widest">Powered by Gemini AI</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-800 transition-colors">
            <X className="w-5 h-5 text-neutral-300" />
          </button>
        </div>

        {/* Messages Stream */}
        <div className="flex-grow overflow-y-auto p-5 space-y-4 bg-[#fbfbf9]">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                m.sender === 'user' ? 'bg-neutral-900 text-white' : 'bg-amber-600 text-white'
              }`}>
                {m.sender === 'user' ? <User className="w-4 h-4" /> : <Coffee className="w-4 h-4" />}
              </div>
              <div className={`max-w-[75%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                m.sender === 'user' 
                  ? 'bg-neutral-900 text-white rounded-tr-none' 
                  : 'bg-white text-neutral-800 border border-neutral-200 rounded-tl-none shadow-xs'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white p-4 rounded-2xl border border-neutral-200 text-xs text-neutral-500 animate-pulse">
                Thinking of recommendations...
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="px-5 py-2 bg-white border-t border-neutral-200 flex gap-2 overflow-x-auto shrink-0">
          {[
            'Best Coffee',
            'Rooftop Candlelight',
            'Wood-Fired Pizza',
            'Birthday Party'
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => setInput(prompt)}
              className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-amber-50 text-[11px] font-medium text-neutral-700 whitespace-nowrap transition-colors border border-neutral-200"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-neutral-200 flex items-center gap-2 shrink-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about coffee, food, or table booking..."
            className="flex-grow px-4 py-3 rounded-xl border border-neutral-200 text-xs sm:text-sm focus:outline-none focus:border-amber-600 bg-neutral-50"
          />
          <button
            type="submit"
            disabled={loading}
            className="p-3 rounded-xl bg-neutral-900 text-white hover:bg-amber-600 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
