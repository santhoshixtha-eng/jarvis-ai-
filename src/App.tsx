/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Bolt, 
  Bot, 
  Network, 
  History,
  Cpu
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import Dashboard from './components/Dashboard';
import CommandCenter from './components/CommandCenter';
import NeuralThreads from './components/NeuralThreads';
import ListeningMode from './components/ListeningMode';

type Screen = 'dashboard' | 'command' | 'ai' | 'network' | 'history';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard': return <Dashboard />;
      case 'command': return <CommandCenter />;
      case 'history': return <NeuralThreads />;
      case 'ai': return <ListeningMode />;
      case 'network': return <Dashboard />; // Fallback for demo
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface/40 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-screen-2xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveScreen('dashboard')}>
            <Cpu className="text-primary w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
            <h1 className="font-headline text-xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dim uppercase">
              JARVIS
            </h1>
          </div>
          
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
              <button 
                onClick={() => setActiveScreen('dashboard')}
                className={cn("hover:text-primary transition-colors", activeScreen === 'dashboard' && "text-primary")}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setActiveScreen('command')}
                className={cn("hover:text-primary transition-colors", activeScreen === 'command' && "text-primary")}
              >
                Intelligence
              </button>
              <button className="hover:text-primary transition-colors">Network</button>
            </nav>
            
            <div className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden cursor-pointer hover:border-primary/50 transition-colors">
              <img 
                src="https://picsum.photos/seed/commander/100/100" 
                alt="Commander" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-24 px-6 max-w-screen-xl mx-auto w-full">
        {renderScreen()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface/60 backdrop-blur-2xl border-t border-white/5 rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <div className="max-w-md mx-auto flex justify-around items-center py-4 pb-8">
          <NavIcon 
            active={activeScreen === 'dashboard'} 
            onClick={() => setActiveScreen('dashboard')}
            icon={<LayoutGrid className="w-6 h-6" />}
          />
          <NavIcon 
            active={activeScreen === 'command'} 
            onClick={() => setActiveScreen('command')}
            icon={<Bolt className="w-6 h-6" />}
          />
          <NavIcon 
            active={activeScreen === 'ai'} 
            onClick={() => setActiveScreen('ai')}
            icon={<Bot className="w-6 h-6" />}
            isCenter
          />
          <NavIcon 
            active={activeScreen === 'network'} 
            onClick={() => setActiveScreen('network')}
            icon={<Network className="w-6 h-6" />}
          />
          <NavIcon 
            active={activeScreen === 'history'} 
            onClick={() => setActiveScreen('history')}
            icon={<History className="w-6 h-6" />}
          />
        </div>
      </nav>

      {/* Background Ambiance */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-30">
        <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-tertiary/10 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}

function NavIcon({ active, onClick, icon, isCenter }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center justify-center transition-all duration-300 active:scale-90",
        isCenter 
          ? cn(
              "w-14 h-14 rounded-full",
              active 
                ? "bg-primary/20 text-primary shadow-[0_0_20px_rgba(129,236,255,0.3)]" 
                : "bg-white/5 text-zinc-500 hover:bg-white/10"
            )
          : cn(
              "w-12 h-12 rounded-full",
              active ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
            )
      )}
    >
      {React.cloneElement(icon, { 
        className: cn(icon.props.className, active && isCenter && "fill-primary") 
      })}
    </button>
  );
}

