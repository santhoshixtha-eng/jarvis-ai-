import React from 'react';
import { motion } from 'motion/react';
import { 
  Battery, 
  Database, 
  Wifi, 
  Calendar, 
  Zap, 
  Bot, 
  ArrowRight,
  Activity,
  Brain
} from 'lucide-react';
import { CircularProgress } from './CircularProgress';
import { cn } from '@/src/lib/utils';

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-12"
    >
      {/* Greeting */}
      <section>
        <p className="text-primary font-bold text-[10px] tracking-[0.2em] uppercase mb-2">System Protocol Active</p>
        <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
          Good evening, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Commander</span>.
        </h2>
        <p className="text-on-surface-variant mt-4 max-w-xl">
          All core systems are operational. I've curated three optimizations for your current workflow.
        </p>
      </section>

      {/* Status Circles */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-surface-container/40 p-8 rounded-[2rem] hover:bg-surface-container-high transition-colors group cursor-default">
          <CircularProgress 
            value={85} 
            icon={<Battery className="text-primary w-8 h-8" />}
            label="85%"
            sublabel="Power Reserve"
            color="stroke-primary"
          />
        </div>
        <div className="bg-surface-container/40 p-8 rounded-[2rem] hover:bg-surface-container-high transition-colors group cursor-default">
          <CircularProgress 
            value={32} 
            icon={<Database className="text-tertiary w-8 h-8" />}
            label="32%"
            sublabel="Core Storage"
            color="stroke-tertiary"
          />
        </div>
        <div className="bg-surface-container/40 p-8 rounded-[2rem] hover:bg-surface-container-high transition-colors group cursor-default">
          <CircularProgress 
            value={98} 
            icon={<Wifi className="text-cyan-400 w-8 h-8" />}
            label="980 Mbps"
            sublabel="Neural Uplink"
            color="stroke-cyan-400"
          />
        </div>
      </section>

      {/* Proactive Suggestions */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-tertiary font-bold text-[10px] tracking-[0.2em] uppercase">Intelligence Layer</span>
            <h3 className="text-2xl font-headline font-bold">Proactive Suggestions</h3>
          </div>
          <button className="text-sm text-zinc-500 hover:text-primary transition-colors flex items-center gap-2 group">
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SuggestionCard 
            icon={<Calendar className="w-5 h-5" />}
            category="Calendar Sync"
            title="Schedule a meeting with Sarah"
            description="I noticed Sarah sent an urgent brief. You have a gap at 2:00 PM tomorrow."
            actionLabel="Schedule Now"
            variant="primary"
            bgIcon={<Calendar className="w-24 h-24" />}
          />
          <SuggestionCard 
            icon={<Zap className="w-5 h-5" />}
            category="System Health"
            title="Optimize system performance"
            description="Background tasks are consuming 14% CPU overhead. A purge is recommended."
            actionLabel="Execute Purge"
            variant="outline"
            bgIcon={<Activity className="w-24 h-24" />}
          />
          <SuggestionCard 
            icon={<Bot className="w-5 h-5" />}
            category="Briefing AI"
            title="Generate morning report"
            description="Summarize 14 unread market analysis reports from the last 12 hours."
            actionLabel="Start Briefing"
            variant="outline"
            bgIcon={<Brain className="w-24 h-24" />}
          />
        </div>
      </section>

      {/* Bento Grid Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-container/40 p-8 rounded-[2rem] flex flex-col justify-between min-h-[300px]">
          <div>
            <h3 className="font-headline text-2xl font-bold mb-6">Network Traffic Analysis</h3>
            <div className="flex items-end gap-2 h-40">
              {[75, 45, 85, 60, 100, 70, 50].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.1 }}
                  className="flex-1 bg-primary/20 rounded-t-lg relative group"
                >
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex justify-between items-center text-zinc-500 text-[10px] tracking-[0.2em] uppercase pt-6 border-t border-white/5">
            <span>Inbound: 2.4 GB</span>
            <span>Outbound: 1.1 GB</span>
            <span>Status: Encrypted</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-tertiary/10 to-secondary/10 p-8 rounded-[2rem] flex flex-col items-center text-center justify-center border border-white/5">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
            <Brain className="text-tertiary w-8 h-8" />
          </div>
          <h3 className="font-headline text-xl font-bold mb-2">Core Learning</h3>
          <p className="text-sm text-on-surface-variant mb-6">
            JARVIS is currently processing 4,200 new data nodes from your latest research project.
          </p>
          <div className="w-full bg-zinc-800 rounded-full h-1 mb-2">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '66%' }}
              className="bg-tertiary h-1 rounded-full shadow-[0_0_8px_rgba(233,102,255,0.6)]"
            />
          </div>
          <span className="text-[10px] text-tertiary font-bold uppercase tracking-widest">Training Active</span>
        </div>
      </section>
    </motion.div>
  );
}

function SuggestionCard({ icon, category, title, description, actionLabel, variant, bgIcon }: any) {
  return (
    <div className="glass-card p-6 rounded-2xl relative overflow-hidden group cursor-pointer hover:-translate-y-1 transition-all duration-300">
      <div className="absolute -top-4 -right-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
        {bgIcon}
      </div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            category.includes('Calendar') ? "bg-primary/20 text-primary" : 
            category.includes('Health') ? "bg-tertiary/20 text-tertiary" : "bg-secondary/20 text-secondary"
          )}>
            {icon}
          </div>
          <span className={cn(
            "text-[10px] font-bold tracking-[0.2em] uppercase",
            category.includes('Calendar') ? "text-primary" : 
            category.includes('Health') ? "text-tertiary" : "text-secondary"
          )}>{category}</span>
        </div>
        <h4 className="text-xl font-headline font-bold mb-2">{title}</h4>
        <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">{description}</p>
        <button className={cn(
          "px-6 py-2 rounded-full text-sm font-bold transition-all",
          variant === 'primary' 
            ? "bg-gradient-to-r from-primary to-primary-dim text-surface shadow-[0_0_10px_rgba(129,236,255,0.3)] hover:shadow-[0_0_20px_rgba(129,236,255,0.5)]"
            : "border border-white/20 text-white hover:bg-white/5"
        )}>
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
