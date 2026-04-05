import React from 'react';
import { motion } from 'motion/react';
import { Search, Zap, User, Clock, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function NeuralThreads() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-12 pb-12"
    >
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-primary font-bold text-[10px] tracking-[0.2em] uppercase">Archives</span>
          <div className="h-[1px] flex-grow bg-white/5" />
        </div>
        <h2 className="font-headline text-4xl font-bold tracking-tight mb-8">Neural Threads</h2>
        
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-primary transition-colors w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search commands, topics, or interactions..."
            className="w-full bg-surface-container/60 border-none rounded-full py-4 pl-12 pr-6 focus:ring-2 focus:ring-primary/40 focus:bg-surface-container transition-all placeholder:text-zinc-600"
          />
        </div>
      </div>

      {/* History */}
      <div className="space-y-16">
        {/* Today */}
        <section>
          <div className="sticky top-0 z-10 py-4 bg-surface/80 backdrop-blur-sm mb-8">
            <span className="text-[10px] font-bold tracking-widest text-primary-dim uppercase bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">Today</span>
          </div>
          
          <div className="space-y-10">
            <Thread 
              userMsg="Jarvis, analyze the latest quarterly performance metrics and highlight any anomalies in the cloud infrastructure costs."
              time="09:42 AM"
              aiMsg={
                <>
                  Analysis complete. I've identified a <span className="text-primary font-bold">14.2% spike</span> in Compute Engine egress starting at 02:00 UTC. This correlates with the automated backup routine in the Frankfurt region. Would you like me to optimize the synchronization window?
                </>
              }
              aiTime="09:43 AM"
              isResponse
            />
            
            <Thread 
              userMsg="Schedule a deep-work session for 2 PM and suppress all notifications except priority-1 security alerts."
              aiMsg="Confirmed. Focus Mode will engage at 14:00. Perimeter protocols set to 'Sentinel'. Your calendar has been marked as unavailable."
            />
          </div>
        </section>

        {/* Yesterday */}
        <section>
          <div className="sticky top-0 z-10 py-4 bg-surface/80 backdrop-blur-sm mb-8">
            <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase bg-white/5 px-4 py-1.5 rounded-full border border-white/5">Yesterday</span>
          </div>
          
          <div className="space-y-10">
            <Thread 
              userMsg="What was the status of the smart home diagnostic I ran last night?"
              aiMsg="Diagnostics returned 100% health across all nodes. Solar array efficiency is currently at peak levels due to optimal weather conditions. No maintenance required."
            />
            
            <Thread 
              userMsg="Identify the architectural style of this structure."
              image="https://picsum.photos/seed/brutalist/800/400"
              aiMsg={
                <>
                  This is a <span className="text-tertiary">Neo-Brutalist</span> design with integrated Cyber-Physical aesthetics. The use of raw concrete paired with embedded fiber-optics is characteristic of the 2030s urban renewal movement.
                </>
              }
            />
          </div>
        </section>
      </div>
    </motion.div>
  );
}

function Thread({ userMsg, time, aiMsg, aiTime, isResponse, image }: any) {
  return (
    <div className="space-y-6">
      {/* User Message */}
      <div className="flex flex-col items-end pl-12">
        <div className="bg-surface-container-high p-5 rounded-2xl rounded-tr-none max-w-[85%] border border-white/5 shadow-xl">
          {image && (
            <div className="mb-4 rounded-lg overflow-hidden border border-white/10">
              <img src={image} alt="Context" className="w-full h-auto opacity-80" referrerPolicy="no-referrer" />
            </div>
          )}
          <p className="text-sm text-on-surface-variant leading-relaxed">{userMsg}</p>
        </div>
        {time && <span className="text-[10px] font-bold text-zinc-600 mt-2 uppercase tracking-widest">{time}</span>}
      </div>

      {/* AI Message */}
      <div className="flex flex-col items-start pr-12 relative">
        {isResponse && (
          <div className="absolute -left-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-pulse" />
        )}
        <div className={cn(
          "bg-surface-container p-6 rounded-2xl rounded-tl-none max-w-[90%] border-l-2 relative z-10 shadow-2xl",
          isResponse ? "border-primary/40" : "border-white/10"
        )}>
          {isResponse && (
            <div className="flex items-center gap-2 mb-3">
              <Zap className="text-primary w-3 h-3 fill-primary" />
              <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Response Initialized</span>
            </div>
          )}
          <div className="text-on-surface leading-relaxed text-sm md:text-base">{aiMsg}</div>
        </div>
        {aiTime && <span className="text-[10px] font-bold text-zinc-600 mt-2 uppercase tracking-widest">{aiTime}</span>}
      </div>
    </div>
  );
}
