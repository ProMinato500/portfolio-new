'use client';

import React, { useState } from 'react';
import { ArrowLeft, Printer, FileDown, Sparkles } from 'lucide-react';

export default function ResumeActions() {
  const [loading, setLoading] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleOverleaf = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/resume/latex');
      const data = await res.json();
      if (data.latex) {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = 'https://www.overleaf.com/docs';
        form.target = '_blank';

        const snipInput = document.createElement('input');
        snipInput.type = 'hidden';
        snipInput.name = 'snip';
        snipInput.value = data.latex;

        const nameInput = document.createElement('input');
        nameInput.type = 'hidden';
        nameInput.name = 'snip_name';
        nameInput.value = 'main.tex';

        const mainInput = document.createElement('input');
        mainInput.type = 'hidden';
        mainInput.name = 'main_document';
        mainInput.value = 'main.tex';

        const engineInput = document.createElement('input');
        engineInput.type = 'hidden';
        engineInput.name = 'engine';
        engineInput.value = 'pdflatex';

        form.appendChild(snipInput);
        form.appendChild(nameInput);
        form.appendChild(mainInput);
        form.appendChild(engineInput);

        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
      }
    } catch (err) {
      console.error('Failed to open in Overleaf:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="no-print fixed top-4 left-1/2 -translate-x-1/2 z-50 glass-card bg-opacity-80 px-6 py-3 rounded-full flex items-center gap-4 shadow-[0_0_30px_rgba(0,163,255,0.15)] border-white/10">
      <a
        href="/"
        className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Portfolio
      </a>
      <div className="h-4 w-[1px] bg-white/10" />
      <button
        onClick={handlePrint}
        className="flex items-center gap-1.5 text-xs font-semibold text-neon-blue hover:text-neon-cyan transition-colors cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5" /> Print / Save PDF
      </button>
      <div className="h-4 w-[1px] bg-white/10" />
      <button
        onClick={handleOverleaf}
        disabled={loading}
        className="flex items-center gap-1.5 text-xs font-semibold text-neon-purple hover:text-white transition-colors cursor-pointer disabled:opacity-50"
      >
        <Sparkles className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
        {loading ? 'Opening...' : 'Open in Overleaf'}
      </button>
    </div>
  );
}
