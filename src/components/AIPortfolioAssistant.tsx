import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bot, Send, Sparkles, User, Copy, Check, RefreshCw, MessageSquare } from 'lucide-react';
import { ChatMessage } from '../types';
import { soundFx } from '../utils/sound';

export const AIPortfolioAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'assistant',
      text: "Greetings! I am Cyber-Alex AI, the digital twin of Alex Vance. I am trained on Alex's architectural principles, WebGL projects, tech stack, and contract availability. How can I assist you today?",
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "What is Alex's tech stack and 3D WebGL experience?",
    "Tell me about Alex's award-winning AURA project",
    "Is Alex available for principal engineering or consulting?",
    "How does Alex ensure sunlight contrast and 60fps performance?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = textToSend || input;
    if (!messageText.trim() || loading) return;

    soundFx.playClick();

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const historyForApi = messages.map((m) => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText, history: historyForApi })
      });

      const data = await res.json();

      soundFx.playWarp();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: data.response || "Cyber-Alex AI report: Alex Vance specializes in 3D WebGL architectures, React 19, and spatial AI applications.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: "I am Cyber-Alex AI. Alex Vance is a Principal 3D Web Architect specializing in Three.js, React 19, custom GLSL shaders, and high-performance applications.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    soundFx.playClick();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="ai-assistant" className="py-28 px-4 sm:px-8 bg-white relative">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-100/50 via-purple-100/30 to-indigo-100/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm">
            <Bot className="w-3.5 h-3.5 animate-bounce" />
            <span>GEMINI AI TWIN ASSISTANT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
            TALK TO CYBER-ALEX AI
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Ask my digital AI twin anything about my technical stack, project architectures, or hiring availability.
          </p>
        </div>

        {/* Chat Terminal Glass Container */}
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_15px_50px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col h-[520px]">
          
          {/* Chat Top Header */}
          <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-900">Cyber-Alex AI Twin</div>
                <div className="text-[11px] font-mono text-cyan-600 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  POWERED BY GEMINI 2.5 FLASH
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                soundFx.playClick();
                setMessages([
                  {
                    id: 'm1',
                    role: 'assistant',
                    text: "Chat session reset. I am Cyber-Alex AI. How can I help you explore Alex Vance's work?",
                    timestamp: 'Just now'
                  }
                ]);
              }}
              className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors shadow-sm"
              title="Reset Conversation"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-gradient-to-b from-slate-50/30 to-white">
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-cyan-400 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[82%] p-4 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed relative group shadow-sm ${
                    isAssistant
                      ? 'bg-white border border-slate-200 text-slate-800'
                      : 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    
                    <div className="flex items-center justify-between gap-4 mt-2 text-[10px] font-mono opacity-60">
                      <span>{msg.timestamp}</span>
                      {isAssistant && (
                        <button
                          onClick={() => handleCopyMessage(msg.id, msg.text)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-cyan-600 cursor-pointer"
                        >
                          {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        </button>
                      )}
                    </div>
                  </div>

                  {!isAssistant && (
                    <div className="w-8 h-8 rounded-full bg-cyan-500 text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </motion.div>
              );
            })}

            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-cyan-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs font-mono text-cyan-600 flex items-center gap-2 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
                  THINKING & REASONING...
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Prompt Chips */}
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 overflow-x-auto flex gap-2 no-scrollbar">
            {suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                onMouseEnter={() => soundFx.playHover()}
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 hover:border-cyan-400 hover:text-cyan-600 whitespace-nowrap transition-colors shrink-0 cursor-pointer shadow-sm"
              >
                + {prompt}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Cyber-Alex AI a question..."
              className="flex-1 px-4 py-3 rounded-full bg-slate-100 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-3 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-600 text-white disabled:opacity-40 shadow-md hover:scale-105 transition-transform cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
};
