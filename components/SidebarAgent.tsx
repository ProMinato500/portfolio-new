'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Sparkles, AlertTriangle, Trash2 } from 'lucide-react';

interface Message {
  sender: 'user' | 'agent';
  text: string;
  isOutOfSyllabus?: boolean;
}

const COMMON_QUESTIONS = [
  "What are your core technical skills?",
  "Tell me about the AiDE SRE Agents project.",
  "What certifications do you hold?",
  "Are you open to relocation or remote work?"
];

export default function SidebarAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'agent',
      text: "Hello! I am Pradipta's SRE & AI portfolio assistant. Ask me anything about his work experience, programming skills, or featured projects!"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>(COMMON_QUESTIONS);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize unique Session ID
  useEffect(() => {
    let sid = localStorage.getItem('aide_agent_sid');
    if (!sid) {
      sid = 'session_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem('aide_agent_sid', sid);
    }
    setSessionId(sid);
  }, []);

  // Scroll to bottom whenever messages list grows
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(1), // Exclude initial welcome message
          sessionId: sessionId
        })
      });

      const data = await res.json();
      if (data.success) {
        setMessages(prev => [...prev, {
          sender: 'agent',
          text: data.reply,
          isOutOfSyllabus: data.isOutOfSyllabus
        }]);
        if (data.suggestedQuestions && data.suggestedQuestions.length > 0) {
          setSuggestedQuestions(data.suggestedQuestions);
        }
      } else {
        setMessages(prev => [...prev, {
          sender: 'agent',
          text: data.error || "Sorry, I had trouble answering that question. Please try again."
        }]);
      }
    } catch {
      setMessages(prev => [...prev, {
        sender: 'agent',
        text: "Could not connect to the assistant server. Please check your internet connection."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const clearChat = () => {
    if (confirm("Reset conversation? This will clear your chat logs for this session.")) {
      setMessages([
        {
          sender: 'agent',
          text: "Hello! I am Pradipta's SRE & AI portfolio assistant. Ask me anything about his work experience, programming skills, or featured projects!"
        }
      ]);
      setSuggestedQuestions(COMMON_QUESTIONS);
    }
  };

  return (
    <>
      {/* Floating Action Button Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-neon-purple to-neon-blue flex items-center justify-center text-black font-semibold shadow-[0_0_20px_rgba(189,113,255,0.4)] cursor-pointer hover:shadow-[0_0_30px_rgba(189,113,255,0.7)] transition-all duration-300 relative group"
        >
          <MessageSquare className="w-6 h-6 text-black transition-transform group-hover:rotate-6" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-neon-cyan border border-black rounded-full animate-pulse" />
        </motion.button>
      </div>

      {/* Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop click-to-close overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Sliding chat panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-[#030308]/95 border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 flex flex-col backdrop-blur-xl"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-neon-purple/10 border border-neon-purple/20 text-neon-purple">
                    <Bot className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm sm:text-base flex items-center gap-1.5 leading-none">
                      AiDE Assistant <Sparkles className="w-3.5 h-3.5 text-neon-cyan" />
                    </h3>
                    <span className="text-[10px] font-mono text-neon-blue font-semibold uppercase tracking-wider">
                      Powered by LangGraph & Gemini
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={clearChat}
                    title="Clear Chat History"
                    className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-white/5 rounded transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 text-gray-500 hover:text-white hover:bg-white/5 rounded transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Message Panel Scroll area */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin">
                {messages.map((msg, index) => (
                  <div key={index} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    
                    {/* Header meta */}
                    <span className="text-[9px] font-mono text-gray-500 mb-1">
                      {msg.sender === 'user' ? 'You' : 'AiDE Agent'}
                    </span>

                    {/* Chat Bubble */}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm shadow-md font-light leading-relaxed whitespace-pre-wrap border ${
                        msg.sender === 'user'
                          ? 'bg-neon-blue/10 border-neon-blue/30 text-white rounded-tr-none'
                          : 'bg-white/3 border-white/10 text-gray-300 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Guardrail flag banner */}
                    {msg.isOutOfSyllabus && (
                      <span className="flex items-center gap-1 text-[10px] text-amber-400 font-mono mt-1 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                        <AlertTriangle className="w-3 h-3" /> Off-topic query filtered
                      </span>
                    )}

                  </div>
                ))}

                {/* Loading typing bubble */}
                {isLoading && (
                  <div className="flex flex-col items-start">
                    <span className="text-[9px] font-mono text-gray-500 mb-1">AiDE Agent</span>
                    <div className="bg-white/3 border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 flex gap-1.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-neon-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Suggested common question pills */}
              <div className="px-4 py-2 border-t border-white/5 flex flex-col gap-1.5 bg-white/1">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Suggested Queries</span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pb-1">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      disabled={isLoading}
                      className="px-2.5 py-1 bg-white/5 border border-white/10 hover:border-neon-cyan/30 text-[10px] sm:text-xs text-gray-400 hover:text-white rounded-full font-light transition-all duration-300 cursor-pointer disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Text Input Form */}
              <form onSubmit={handleFormSubmit} className="p-4 border-t border-white/10 bg-white/2 flex gap-2.5">
                <input
                  type="text"
                  placeholder="Ask me about Pradipta Nandi..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/3 border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-neon-purple font-light disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="w-10 h-10 rounded-xl bg-gradient-to-tr from-neon-purple to-neon-blue flex items-center justify-center text-black shrink-0 hover:shadow-[0_0_15px_rgba(189,113,255,0.4)] disabled:opacity-40 disabled:hover:shadow-none transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-black" />
                </button>
              </form>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
