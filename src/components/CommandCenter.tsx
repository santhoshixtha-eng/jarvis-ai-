import React from 'react';
import { motion } from 'motion/react';
import { 
  Bolt, 
  Mic, 
  Settings, 
  Shield, 
  Zap, 
  Mail, 
  BarChart3, 
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  LayoutGrid
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function CommandCenter() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-12"
    >
      {/* Command Input */}
      <section className="relative">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[150%] h-96 bg-radial-gradient from-primary/10 via-tertiary/5 to-transparent -z-10 opacity-60 blur-3xl" />
        <div className="space-y-2 mb-8">
          <span className="text-primary font-bold text-[10px] tracking-[0.2em] uppercase">Control Interface</span>
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Command Center</h1>
        </div>
        
        <div className="relative group max-w-3xl">
          <div className="absolute inset-0 bg-primary/20 blur-xl group-focus-within:bg-primary/30 transition-all duration-500 rounded-full" />
          <div className="relative flex items-center bg-surface-container/60 backdrop-blur-xl rounded-full px-6 py-4 border border-white/10">
            <Bolt className="text-primary mr-4 w-6 h-6" />
            <input 
              type="text" 
              placeholder="Jarvis Command: 'Optimize performance'..."
              className="bg-transparent border-none focus:ring-0 text-xl w-full placeholder:text-zinc-600"
            />
            <Mic className="text-zinc-500 hover:text-primary transition-colors cursor-pointer w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* System Settings */}
        <div className="md:col-span-8 glass-card rounded-[2rem] p-8 relative overflow-hidden group">
          <Settings className="absolute top-0 right-0 w-48 h-48 text-white/5 -translate-y-12 translate-x-12 group-hover:scale-110 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Settings className="text-primary w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-headline text-2xl font-bold">System Settings</h3>
                  <p className="text-on-surface-variant text-sm">Core engine & hardware parameters</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <MetricBox label="CPU Load" value="12%" color="text-primary" />
                <MetricBox label="Memory" value="4.2 GB" color="text-tertiary" />
                <MetricBox label="Temp" value="38°C" color="text-secondary" />
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button className="bg-gradient-to-r from-primary to-primary-dim text-surface px-8 py-2.5 rounded-full font-bold text-sm hover:shadow-[0_0_15px_rgba(129,236,255,0.4)] transition-all">
                Configure
              </button>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="md:col-span-4 glass-card rounded-[2rem] p-8">
          <div className="flex flex-col h-full">
            <div className="w-14 h-14 rounded-2xl bg-tertiary/10 flex items-center justify-center mb-8">
              <Shield className="text-tertiary w-7 h-7" />
            </div>
            <h3 className="font-headline text-2xl font-bold mb-2">Security</h3>
            <p className="text-on-surface-variant text-sm mb-8">Shield status: Fully Operational</p>
            
            <div className="mt-auto space-y-3">
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                <span className="text-sm">Encryption</span>
                <span className="text-xs text-primary font-bold tracking-widest">256-BIT</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                <span className="text-sm">Vulnerabilities</span>
                <span className="text-xs text-zinc-500 font-bold tracking-widest">0 FOUND</span>
              </div>
            </div>
          </div>
        </div>

        {/* Automations */}
        <div className="md:col-span-5 glass-card rounded-[2rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <RefreshCw className="text-secondary w-6 h-6" />
              </div>
              <h3 className="font-headline text-xl font-bold">Automations</h3>
            </div>
            <span className="text-[10px] bg-secondary/20 text-secondary px-3 py-1 rounded-full font-bold tracking-widest uppercase">8 Active</span>
          </div>
          
          <div className="space-y-6">
            <ToggleItem label="Morning Focus Mode" active />
            <ToggleItem label="Battery Saver Trigger" active={false} />
            <ToggleItem label="Geofence Home Entry" active />
          </div>
        </div>

        {/* App Management */}
        <div className="md:col-span-7 glass-card rounded-[2rem] p-8 bg-gradient-to-br from-surface-container to-surface-container-high">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <LayoutGrid className="text-primary w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline text-xl font-bold">App Management</h3>
              <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold">3 active updates available</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <AppItem icon={<Mail className="text-indigo-400" />} name="Mail Engine" status="v2.4.1 Stable" iconRight={<CheckCircle2 className="text-primary w-4 h-4" />} />
            <AppItem icon={<BarChart3 className="text-emerald-400" />} name="Data Hub" status="Syncing..." iconRight={<RefreshCw className="text-tertiary w-4 h-4 animate-spin" />} />
            <AppItem icon={<Zap className="text-orange-400" />} name="Optimization" status="Needs update" iconRight={<AlertCircle className="text-error w-4 h-4" />} />
          </div>
        </div>
      </section>

      {/* Neural Link Decoration */}
      <div className="mt-16 glass-card rounded-[3rem] p-1 h-64 overflow-hidden relative group">
        <img 
          src="https://picsum.photos/seed/neural/1200/400" 
          alt="Neural Grid" 
          className="w-full h-full object-cover opacity-20 mix-blend-screen group-hover:scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-t from-surface via-transparent to-transparent">
          <h4 className="font-headline text-2xl font-bold text-primary mb-2">Neural Link Active</h4>
          <p className="text-zinc-400 max-w-md mx-auto text-sm">
            Jarvis is currently monitoring 142 background processes across all subsystems for optimal device health.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function MetricBox({ label, value, color }: any) {
  return (
    <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
      <span className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-bold">{label}</span>
      <span className={cn("text-2xl font-bold", color)}>{value}</span>
    </div>
  );
}

function ToggleItem({ label, active }: any) {
  return (
    <div className={cn("flex items-center gap-4 group", !active && "opacity-50")}>
      <div className={cn(
        "w-2 h-2 rounded-full transition-all",
        active ? "bg-primary shadow-[0_0_8px_rgba(129,236,255,1)]" : "bg-zinc-600"
      )} />
      <span className="flex-1 text-sm font-medium">{label}</span>
      <div className={cn(
        "w-10 h-5 rounded-full relative transition-colors cursor-pointer",
        active ? "bg-primary/40" : "bg-zinc-800"
      )}>
        <div className={cn(
          "absolute top-1 w-3 h-3 rounded-full transition-all",
          active ? "right-1 bg-primary" : "left-1 bg-zinc-500"
        )} />
      </div>
    </div>
  );
}

function AppItem({ icon, name, status, iconRight }: any) {
  return (
    <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-4 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold">{name}</p>
        <p className="text-[10px] text-zinc-500 font-bold tracking-wider">{status}</p>
      </div>
      {iconRight}
    </div>
  );
}
