'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PersonalDetails } from '@/lib/db/schema';

interface ContactProps {
  personalDetails: PersonalDetails;
}

export default function Contact({ personalDetails }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill out all the fields.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        
        // Trigger confetti explosion!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00a3ff', '#00ffd1', '#8a2be2']
        });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('A network error occurred. Please check your connection.');
    }
  };

  return (
    <section id="contact" className="py-24 relative px-6 max-w-6xl mx-auto">
      {/* Spotlight effect */}
      <div className="absolute bottom-0 left-0 w-96 h-96 glow-spotlight-blue opacity-10 pointer-events-none z-0" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Contact Information */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-neon-blue font-semibold">
              // 06. Contact Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
              Let's Build Something Cool
            </h2>
            <p className="text-sm text-gray-400 mt-2 leading-relaxed font-light">
              Feel free to reach out for consultant roles, full-stack partnerships, SRE integrations, or agentic automation projects. I am open to exciting challenges.
            </p>
          </div>

          <div className="flex flex-col gap-5 mt-4">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue group-hover:scale-105 group-hover:border-neon-blue/30 transition-all duration-300">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">Email Me</span>
                <a href={`mailto:${personalDetails.email}`} className="text-sm text-gray-300 hover:text-neon-blue transition-colors">
                  {personalDetails.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-cyan group-hover:scale-105 group-hover:border-neon-cyan/30 transition-all duration-300">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">Call Me</span>
                <a href={`tel:${personalDetails.phone}`} className="text-sm text-gray-300 hover:text-neon-cyan transition-colors">
                  {personalDetails.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-purple group-hover:scale-105 group-hover:border-neon-purple/30 transition-all duration-300">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">Location</span>
                <span className="text-sm text-gray-300">
                  {personalDetails.location}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue group-hover:scale-105 group-hover:border-neon-blue/30 transition-all duration-300">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">LinkedIn Professional Profile</span>
                <a 
                  href={personalDetails.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-gray-300 hover:text-neon-blue transition-colors flex items-center gap-1"
                >
                  {personalDetails.linkedinUrl.replace('https://www.linkedin.com/in/', '').replace('https://linkedin.com/in/', '').replace(/\/$/, '')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form Container */}
        <div className="lg:col-span-7 w-full">
          <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12 flex flex-col items-center justify-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-neon-cyan/10 border border-neon-cyan flex items-center justify-center text-neon-cyan mb-2 shadow-[0_0_20px_rgba(0,255,209,0.2)]">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-wide">
                    Thank You!
                  </h3>
                  <p className="text-sm text-gray-400 max-w-sm leading-relaxed font-light">
                    Your message has been sent successfully. I'll read it and get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 px-6 py-2 rounded-full border border-white/10 hover:border-white/20 text-xs font-semibold text-gray-400 hover:text-white transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-5"
                >
                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-sm text-white placeholder-gray-600 transition-all font-light"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-sm text-white placeholder-gray-600 transition-all font-light"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Hi Pradipta, I'd love to chat about..."
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-sm text-white placeholder-gray-600 transition-all resize-none font-light"
                    />
                  </div>

                  {/* Error display */}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="mt-2 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-cyan hover:from-neon-cyan hover:to-neon-blue text-sm font-semibold text-black shadow-[0_0_20px_rgba(0,163,255,0.2)] disabled:opacity-50 transition-all duration-300"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Sparkles className="w-4 h-4 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
