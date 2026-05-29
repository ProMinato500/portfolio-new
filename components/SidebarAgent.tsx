'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  sender: 'user' | 'agent';
  text: string;
  isOutOfSyllabus?: boolean;
}

const COMMON_QUESTIONS = [
  "What are your core technical skills?",
  "Tell me about the AiDE SRE Agents project.",
  "What certifications do you hold?"
];

/* ── Inline SVG Icons (themed for portfolio) ── */

const NexusLogo = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Antenna */}
    <line x1="12" y1="2" x2="12" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="2" r="1" fill="currentColor" />
    {/* Head */}
    <rect x="4" y="5" width="16" height="13" rx="4" stroke="currentColor" strokeWidth="1.5" />
    {/* Eyes */}
    <circle cx="9" cy="11" r="1.5" fill="currentColor" />
    <circle cx="15" cy="11" r="1.5" fill="currentColor" />
    {/* Mouth */}
    <path d="M9.5 15.5c1 1 4 1 5 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    {/* Ear accents */}
    <line x1="2" y1="10" x2="4" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="20" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const SendIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ClearIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m2 0v14a2 2 0 01-2 2H8a2 2 0 01-2-2V6h12z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const WarningIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChatBubbleIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function SidebarAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'agent',
      text: "Hey there! 👋 I'm **Nexus** — Pradipta's Personal Portfolio Intelligence. Ask me anything about his career journey, tech stack, certifications, or projects and I'll pull it straight from the source."
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>(COMMON_QUESTIONS);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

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
          history: messages.slice(1),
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
    setShowClearConfirm(true);
  };

  const confirmClearChat = () => {
    setMessages([
      {
        sender: 'agent',
        text: "Hey there! 👋 I'm **Nexus** — Pradipta's Personal Portfolio Intelligence. Ask me anything about his career journey, tech stack, certifications, or projects and I'll pull it straight from the source."
      }
    ]);
    setSuggestedQuestions(COMMON_QUESTIONS);
    setShowClearConfirm(false);
  };

  return (
    <>
      {/* Scoped scrollbar styles for chat area */}
      <style jsx global>{`
        .nexus-chat-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .nexus-chat-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .nexus-chat-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #00a3ff44, #8a2be244);
          border-radius: 2px;
        }
        .nexus-chat-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #00ffd1, #00a3ff);
        }
        .nexus-chat-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 163, 255, 0.25) transparent;
        }
        @keyframes nexus-wave {
          0%, 100% { transform: scaleY(0.4); opacity: 0.4; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        @keyframes nexus-ring-pulse {
          0% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.5); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }
        @keyframes nexus-glow {
          0%, 100% { box-shadow: 0 0 12px rgba(0, 163, 255, 0.3), 0 0 4px rgba(0, 255, 209, 0.15); }
          50% { box-shadow: 0 0 20px rgba(0, 163, 255, 0.5), 0 0 8px rgba(0, 255, 209, 0.3); }
        }
      `}</style>

      {/* ─── Floating Action Button ─── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            className="fixed bottom-6 right-6 z-50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          >
            <button
              onClick={() => setIsOpen(true)}
              className="relative w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer group"
              style={{
                background: 'linear-gradient(135deg, rgba(0,163,255,0.15), rgba(0,255,209,0.08))',
                border: '1px solid rgba(0,163,255,0.3)',
                animation: 'nexus-glow 3s ease-in-out infinite',
              }}
            >
              {/* Pulsing ring */}
              <span
                className="absolute inset-0 rounded-2xl border border-neon-blue/40"
                style={{ animation: 'nexus-ring-pulse 2.5s ease-out infinite' }}
              />
              <NexusLogo className="w-5 h-5 text-neon-blue group-hover:text-neon-cyan transition-colors duration-300" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Sidebar Drawer ─── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%', opacity: 0.5 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.5 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] z-50 flex flex-col overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, #060610 0%, #030308 50%, #050510 100%)',
                borderLeft: '1px solid rgba(0, 163, 255, 0.1)',
                boxShadow: '-20px 0 60px rgba(0,0,0,0.6), -4px 0 20px rgba(0,163,255,0.05)',
              }}
            >
              {/* ── Header ── */}
              <div 
                className="px-5 py-4 flex items-center justify-between shrink-0"
                style={{
                  borderBottom: '1px solid rgba(0, 163, 255, 0.08)',
                  background: 'linear-gradient(180deg, rgba(0,163,255,0.03) 0%, transparent 100%)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,163,255,0.12), rgba(0,255,209,0.06))',
                      border: '1px solid rgba(0,163,255,0.2)',
                    }}
                  >
                    <NexusLogo className="w-4.5 h-4.5 text-neon-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm tracking-tight leading-none flex items-center gap-2">
                      Nexus
                      <span className="flex items-center gap-1 text-[9px] font-mono text-neon-cyan/60 font-normal tracking-wider uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan/80 animate-pulse" />
                        Online
                      </span>
                    </h3>
                    <span className="text-[10px] text-gray-500 font-light mt-0.5 block leading-none">
                      Portfolio Intelligence
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={clearChat}
                    title="Clear Chat History"
                    className="p-2 text-gray-600 hover:text-gray-300 rounded-lg hover:bg-white/[0.03] transition-all duration-200 cursor-pointer"
                  >
                    <ClearIcon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-gray-600 hover:text-white rounded-lg hover:bg-white/[0.03] transition-all duration-200 cursor-pointer"
                  >
                    <CloseIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* ── Chat Messages ── */}
              <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-5 nexus-chat-scroll"
              >
                {messages.map((msg, index) => (
                  <div key={index} className={`flex gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    {/* Avatar */}
                    {msg.sender === 'agent' && (
                      <div 
                        className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          background: 'rgba(0,163,255,0.08)',
                          border: '1px solid rgba(0,163,255,0.15)',
                        }}
                      >
                        <NexusLogo className="w-3 h-3 text-neon-blue/70" />
                      </div>
                    )}

                    <div className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} max-w-[82%]`}>
                      {/* Bubble */}
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-neon-blue/[0.08] text-gray-200 rounded-br-md whitespace-pre-wrap font-light'
                            : 'text-gray-400 rounded-bl-md prose prose-invert prose-sm max-w-none'
                        }`}
                        style={msg.sender === 'user' 
                          ? { border: '1px solid rgba(0,163,255,0.12)' }
                          : { background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)' }
                        }
                      >
                        {msg.sender === 'agent' ? (
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              p: ({ children }) => <p className="mb-2 last:mb-0 text-[13px] font-light">{children}</p>,
                              strong: ({ children }) => <strong className="font-medium text-gray-200">{children}</strong>,
                              em: ({ children }) => <em className="text-neon-cyan/70 not-italic font-light">{children}</em>,
                              ul: ({ children }) => <ul className="list-none mb-2 space-y-1 pl-0">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1 pl-0 marker:text-neon-blue/40">{children}</ol>,
                              li: ({ children }) => (
                                <li className="text-gray-400 text-[13px] font-light flex items-start gap-2">
                                  <span className="text-neon-blue/50 mt-1.5 text-[8px]">●</span>
                                  <span>{children}</span>
                                </li>
                              ),
                              code: ({ children, className }) => {
                                const isInline = !className;
                                return isInline ? (
                                  <code className="bg-white/[0.06] text-neon-cyan/80 px-1.5 py-0.5 rounded text-[11px] font-mono">{children}</code>
                                ) : (
                                  <code className="block bg-[#0a0a14] text-gray-300 p-3 rounded-lg text-[11px] font-mono overflow-x-auto my-2 border border-white/[0.04]">{children}</code>
                                );
                              },
                              pre: ({ children }) => <pre className="bg-[#0a0a14] rounded-lg overflow-x-auto my-2 border border-white/[0.04]">{children}</pre>,
                              a: ({ href, children }) => (
                                <a href={href} target="_blank" rel="noopener noreferrer" className="text-neon-blue/80 hover:text-neon-cyan underline underline-offset-2 decoration-neon-blue/20 hover:decoration-neon-cyan/40 transition-colors">
                                  {children}
                                </a>
                              ),
                              h1: ({ children }) => <h1 className="text-[15px] font-semibold text-gray-200 mb-2 mt-1">{children}</h1>,
                              h2: ({ children }) => <h2 className="text-[14px] font-medium text-gray-200 mb-1.5 mt-1">{children}</h2>,
                              h3: ({ children }) => <h3 className="text-[13px] font-medium text-gray-300 mb-1">{children}</h3>,
                              blockquote: ({ children }) => <blockquote className="border-l-2 border-neon-blue/20 pl-3 my-2 text-gray-500 italic">{children}</blockquote>,
                              hr: () => <hr className="border-white/[0.04] my-3" />,
                              table: ({ children }) => <div className="overflow-x-auto my-2"><table className="min-w-full text-[11px] border-collapse">{children}</table></div>,
                              th: ({ children }) => <th className="border border-white/[0.06] px-2 py-1.5 bg-white/[0.03] text-gray-300 font-medium text-left text-[11px]">{children}</th>,
                              td: ({ children }) => <td className="border border-white/[0.06] px-2 py-1.5 text-gray-400 text-[11px]">{children}</td>,
                            }}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        ) : (
                          msg.text
                        )}
                      </div>

                      {/* Guardrail flag */}
                      {msg.isOutOfSyllabus && (
                        <span className="flex items-center gap-1.5 text-[10px] text-amber-500/70 font-mono mt-1.5 px-2 py-0.5 rounded-md bg-amber-500/[0.05] border border-amber-500/10">
                          <WarningIcon className="w-2.5 h-2.5" /> Off-topic filtered
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                {/* Loading wave */}
                {isLoading && (
                  <div className="flex gap-2.5">
                    <div 
                      className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: 'rgba(0,163,255,0.08)',
                        border: '1px solid rgba(0,163,255,0.15)',
                      }}
                    >
                      <NexusLogo className="w-3 h-3 text-neon-blue/70" />
                    </div>
                    <div 
                      className="rounded-2xl rounded-bl-md px-4 py-3 flex gap-[3px] items-end"
                      style={{
                        background: 'rgba(255,255,255,0.015)',
                        border: '1px solid rgba(255,255,255,0.04)',
                      }}
                    >
                      {[0, 150, 300, 450].map((delay) => (
                        <span
                          key={delay}
                          className="w-[3px] h-3 rounded-full bg-neon-blue/40"
                          style={{
                            animation: `nexus-wave 1s ease-in-out ${delay}ms infinite`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* ── Suggested Questions ── */}
              <div 
                className="px-4 py-3 flex flex-col gap-2 shrink-0"
                style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}
              >
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-[0.15em]">
                  Suggestions
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {suggestedQuestions.slice(0, 3).map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      disabled={isLoading}
                      className="group/pill flex items-center gap-1.5 px-2.5 py-1 text-[11px] text-gray-500 font-light rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:text-gray-300"
                      style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.04)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(0,163,255,0.15)';
                        e.currentTarget.style.background = 'rgba(0,163,255,0.04)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                      }}
                    >
                      <ArrowIcon className="w-2.5 h-2.5 text-neon-blue/30 group-hover/pill:text-neon-blue/60 transition-colors shrink-0" />
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Input Area ── */}
              <form 
                onSubmit={handleFormSubmit} 
                className="px-4 pb-4 pt-3 flex gap-2 shrink-0"
                style={{ borderTop: '1px solid rgba(0,163,255,0.06)' }}
              >
                <input
                  type="text"
                  placeholder="Ask about Pradipta..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                  className="flex-1 px-3.5 py-2.5 rounded-xl text-[13px] text-gray-300 placeholder:text-gray-600 font-light focus:outline-none disabled:opacity-40 transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0,163,255,0.2)';
                    e.currentTarget.style.background = 'rgba(0,163,255,0.03)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
                  }}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed group/send"
                  style={{
                    background: inputValue.trim() && !isLoading 
                      ? 'linear-gradient(135deg, rgba(0,163,255,0.15), rgba(0,255,209,0.08))'
                      : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${inputValue.trim() && !isLoading ? 'rgba(0,163,255,0.25)' : 'rgba(255,255,255,0.05)'}`,
                  }}
                >
                  <SendIcon className="w-4 h-4 text-neon-blue/70 group-hover/send:text-neon-cyan transition-colors" />
                </button>
              </form>

              {/* ── Clear Chat Confirmation Modal ── */}
              <AnimatePresence>
                {showClearConfirm && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 z-[60] flex items-center justify-center p-6"
                    style={{ background: 'rgba(3, 3, 8, 0.85)', backdropFilter: 'blur(8px)' }}
                    onClick={() => setShowClearConfirm(false)}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full max-w-[300px] rounded-2xl overflow-hidden"
                      style={{
                        background: 'linear-gradient(180deg, #0c0c1a 0%, #080812 100%)',
                        border: '1px solid rgba(0, 163, 255, 0.12)',
                        boxShadow: '0 0 40px rgba(0, 163, 255, 0.08), 0 20px 60px rgba(0,0,0,0.5)',
                      }}
                    >
                      {/* Modal header accent */}
                      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-neon-blue/40 to-transparent" />

                      <div className="p-6 flex flex-col items-center text-center gap-4">
                        {/* Icon */}
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{
                            background: 'linear-gradient(135deg, rgba(255, 100, 100, 0.1), rgba(255, 60, 60, 0.05))',
                            border: '1px solid rgba(255, 100, 100, 0.15)',
                          }}
                        >
                          <ClearIcon className="w-5 h-5 text-red-400/80" />
                        </div>

                        {/* Text */}
                        <div>
                          <h4 className="text-sm font-semibold text-white tracking-wide mb-1.5">
                            Clear Chat History
                          </h4>
                          <p className="text-[12px] text-gray-500 font-light leading-relaxed">
                            This will reset the conversation and clear all messages from this session.
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2.5 w-full mt-1">
                          <button
                            onClick={() => setShowClearConfirm(false)}
                            className="flex-1 px-4 py-2.5 rounded-xl text-xs font-medium text-gray-400 hover:text-white transition-all duration-200"
                            style={{
                              background: 'rgba(255,255,255,0.03)',
                              border: '1px solid rgba(255,255,255,0.06)',
                            }}
                          >
                            Cancel
                          </button>
                          <button
                            onClick={confirmClearChat}
                            className="flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold text-white transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,60,60,0.15)]"
                            style={{
                              background: 'linear-gradient(135deg, rgba(255, 80, 80, 0.2), rgba(255, 50, 50, 0.12))',
                              border: '1px solid rgba(255, 80, 80, 0.25)',
                            }}
                          >
                            Clear Chat
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
