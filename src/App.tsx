import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  BookOpen, 
  ExternalLink, 
  Loader2, 
  Globe, 
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { generateBlogPost, type BlogResult } from './services/geminiService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<BlogResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    setError(null);
    try {
      const data = await generateBlogPost(topic);
      setResult(data);
    } catch (err) {
      setError('Failed to generate blog post. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-emerald/30">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-neon-emerald/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-neon-cyan/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-16 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-emerald/10 border border-neon-emerald/20 text-neon-emerald text-xs font-medium mb-6"
          >
            <ShieldCheck size={14} />
            <span>Verified Official Sources Only</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-4"
          >
            Honoured <span className="text-neon-emerald neon-glow italic">AI</span>
          </motion.h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Intelligent blog generation for Honoured Educational Consult. 
            Empowering Nigerian students with accurate study-abroad insights.
          </p>
        </header>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-2 mb-12 neon-border"
        >
          <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
                <Search size={20} />
              </div>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter a topic (e.g., UK Student Visa Requirements 2024 for Nigerians)"
                className="w-full bg-transparent border-none focus:ring-0 pl-12 pr-4 py-4 text-white placeholder:text-slate-600 text-lg"
              />
            </div>
            <button
              type="submit"
              disabled={isGenerating || !topic.trim()}
              className={cn(
                "px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                isGenerating 
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                  : "bg-neon-emerald text-dark-bg hover:bg-neon-emerald/90 active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
              )}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Write Post
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Error State */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-center"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-panel p-8 md:p-12"
                >
                  <div className="flex items-center gap-2 text-neon-cyan mb-8 text-sm font-semibold uppercase tracking-widest">
                    <BookOpen size={16} />
                    <span>Generated Article</span>
                  </div>
                  <div className="markdown-body">
                    <Markdown>{result.content}</Markdown>
                  </div>
                </motion.div>
              ) : !isGenerating && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-panel p-12 text-center border-dashed border-white/5"
                >
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <GraduationCap className="text-slate-600" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-400 mb-2">Ready to write?</h3>
                  <p className="text-slate-500">Enter a topic above to generate a high-quality, verified blog post.</p>
                </motion.div>
              )}

              {isGenerating && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-panel p-12 space-y-8"
                >
                  <div className="space-y-4">
                    <div className="h-8 bg-white/5 rounded-md w-3/4 animate-pulse" />
                    <div className="h-4 bg-white/5 rounded-md w-full animate-pulse" />
                    <div className="h-4 bg-white/5 rounded-md w-5/6 animate-pulse" />
                    <div className="h-4 bg-white/5 rounded-md w-4/6 animate-pulse" />
                  </div>
                  <div className="flex flex-col items-center gap-4 py-8">
                    <Loader2 className="animate-spin text-neon-emerald" size={48} />
                    <p className="text-neon-emerald font-medium animate-pulse">Consulting official sources...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-6"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Globe size={18} className="text-neon-cyan" />
                Grounding Sources
              </h3>
              <div className="space-y-3">
                {result?.sources && result.sources.length > 0 ? (
                  result.sources.map((source, idx) => (
                    <a
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block p-3 rounded-lg bg-white/5 border border-white/5 hover:border-neon-cyan/30 transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm text-slate-300 group-hover:text-neon-cyan transition-colors line-clamp-2">
                          {source.title}
                        </span>
                        <ExternalLink size={14} className="text-slate-600 shrink-0 group-hover:text-neon-cyan" />
                      </div>
                      <span className="text-[10px] text-slate-500 mt-2 block truncate">
                        {source.uri ? new URL(source.uri).hostname : 'Source'}
                      </span>
                    </a>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 italic">
                    Sources will appear here after generation.
                  </p>
                )}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-panel p-6 bg-neon-emerald/5 border-neon-emerald/20"
            >
              <h3 className="text-sm font-bold text-neon-emerald uppercase tracking-widest mb-4">
                Agency Mission
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Honoured Educational Consult simplifies the study-abroad journey, reducing misinformation and helping students transition smoothly into international education.
              </p>
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">Secure AI Engine v1.0</span>
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-neon-emerald animate-pulse" />
                  <div className="w-1 h-1 rounded-full bg-neon-emerald animate-pulse delay-75" />
                  <div className="w-1 h-1 rounded-full bg-neon-emerald animate-pulse delay-150" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-white/5 mt-12 text-center">
        <p className="text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} Honoured Educational Consult. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
