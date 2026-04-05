import React from 'react';
import { motion } from 'motion/react';
import { Zap, Mic, X } from 'lucide-react';

export default function ListeningMode() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[80vh] flex flex-col items-center justify-center px-6"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tertiary/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="text-primary font-bold text-[10px] tracking-[0.3em] uppercase mb-12 opacity-70">Listening Mode Active</span>

        {/* AI Orb */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center mb-16">
          {/* Outer Glows */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 bg-radial-gradient from-primary/40 via-tertiary/20 to-transparent rounded-full blur-3xl"
          />
          
          {/* Core Orb */}
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative w-48 h-48 md:w-56 md:h-56 rounded-full border border-primary/20 backdrop-blur-3xl bg-surface-container/40 flex items-center justify-center shadow-[0_0_50px_rgba(129,236,255,0.2)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-tertiary/10" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-16 h-16 md:w-20 md:h-20 text-primary fill-primary" />
            </motion.div>
          </motion.div>

          {/* Floating Particles */}
          <motion.div 
            animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-0 right-4 w-3 h-3 rounded-full bg-tertiary shadow-[0_0_15px_#e966ff]" 
          />
          <motion.div 
            animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-10 left-4 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_#81ecff]" 
          />
        </div>

        {/* Transcription */}
        <div className="w-full max-w-2xl bg-surface-container/40 backdrop-blur-md rounded-2xl p-8 border border-white/5 shadow-2xl mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Real-time Stream</span>
          </div>
          <p className="font-mono text-xl md:text-2xl text-primary leading-relaxed text-left">
            <span className="text-white">"Jarvis, analyze the </span>current market trends for renewable energy and prepare a <span className="bg-primary/20 text-primary border-b-2 border-primary px-1">summary of the top 5</span> performers in the last quarter..."
          </p>
          
          {/* Waveform Visualizer */}
          <div className="mt-8 flex gap-1.5 h-6 items-end justify-start">
            {[0.4, 0.7, 0.3, 0.9, 1, 0.6, 0.8, 0.4, 0.5, 0.9, 0.3].map((h, i) => (
              <motion.div 
                key={i}
                animate={{ height: [`${h*40}%`, `${h*100}%`, `${h*40}%`] }}
                transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
                className="w-1 bg-primary/60 rounded-full"
              />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-6">
          <button className="px-12 py-4 rounded-full bg-gradient-to-r from-primary to-primary-dim text-surface font-bold tracking-wide shadow-[0_0_30px_rgba(129,236,255,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
            <Mic className="w-5 h-5 fill-surface" />
            Processing Request
          </button>
          <button className="text-zinc-500 hover:text-red-400 transition-colors font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2 group">
            <X className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            Cancel Task
          </button>
        </div>
      </div>
    </motion.div>
  );
}
