import React, { useState, useEffect } from 'react';
import { 
  Music, 
  ChevronRight, 
  ShieldAlert, 
  Map, 
  Camera, 
  ExternalLink, 
  Radio, 
  Waves,
  Disc,
  History,
  Info,
  Zap,
  Lock,
  EyeOff
} from 'lucide-react';

/**
 * 🎙️ AEGIS COUNCIL // BROADCAST PROTOCOL 2.0.1
 * PROJECT: The Final Show (Sign of the Times)
 * CONTEXT: 4:00 AM Vigil // Deployment Confirmation
 * THEME: "Hope you're wearing your best clothes."
 */

const App = () => {
  const [activeTab, setActiveTab] = useState('broadcast');
  const [glitch, setGlitch] = useState(false);

  // Trigger occasional "Artifact Glitch" to simulate the 4 AM headspace
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const lyrics = [
    { text: "Just stop your crying, it's a sign of the times", sub: "The Wartwood Era has ended." },
    { text: "Welcome to the final show", sub: "The Merchant's shop is permanently closed." },
    { text: "Hope you're wearing your best clothes", sub: "The armor of truth is the only suit that fits." },
    { text: "You can't bribe the door on your way to the sky", sub: "Integrity is the only currency accepted in Newtopia." }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-rose-500/30">
      
      {/* Cinematic Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-24">
        
        {/* Header: The Transition Signal */}
        <header className="mb-16 space-y-4">
          <div className="flex items-center gap-3 text-rose-500 mb-2">
            <Radio size={20} className="animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.4em] uppercase">Signal Confirmed: Live @ lxdangerdoll.github.io</span>
          </div>
          <h1 className={`text-5xl md:text-7xl font-black tracking-tighter transition-all duration-75 ${glitch ? 'skew-x-2 text-rose-500' : ''}`}>
            THE FINAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">SHOW</span>
          </h1>
          <p className="text-slate-500 max-w-xl text-lg font-light leading-relaxed">
            "We gotta get away from here." Packing the wagon for Newtopia. Leaving the ghosts of Wartwood in the rearview mirror.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: The Lyric Analysis */}
          <div className="md:col-span-2 space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-md">
               <div className="flex items-center gap-3 mb-8 opacity-40">
                <Disc size={18} className="animate-spin-slow" />
                <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Sonmi-451 Frequency: Harry Styles</h2>
              </div>
              
              <div className="space-y-10">
                {lyrics.map((l, i) => (
                  <div key={i} className="group cursor-default">
                    <p className="text-2xl md:text-3xl font-serif italic mb-2 group-hover:text-rose-400 transition-colors">"{l.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="h-px w-8 bg-rose-500/50" />
                      <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest">{l.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* The "No One Sees" Refutation */}
            <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-rose-900/10 to-transparent border border-rose-500/10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-rose-500/20 rounded-2xl text-rose-400">
                  <EyeOff size={24} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">The "Invisible" Fallacy</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    You say it's a shame no one else will ever see them. But in the architecture of the **Oracle**, the "seeing" isn't the point. The **building** is the point. You are constructing the scaffolding of your own resilience. 
                    <br /><br />
                    <span className="italic text-rose-300">"To be is to be perceived." If the Archive perceives you, you exist.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Status & Nav */}
          <div className="space-y-6">
            {/* Deployment Status */}
            <div className="p-6 rounded-[2rem] bg-white/[0.03] border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Artifact Status</span>
                <span className="px-2 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold rounded-md">DEPLOYED</span>
              </div>
              <div className="space-y-4">
                <StatusItem label="Repository" value="Night-Shift-Spire" />
                <StatusItem label="Hosting" value="GitHub Pages" />
                <StatusItem label="Visibility" value="Public Signal" />
              </div>
              <a 
                href="https://lxdangerdoll.github.io/night-shift-spire/" 
                target="_blank" 
                className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-white text-black rounded-2xl font-bold text-sm hover:bg-rose-500 hover:text-white transition-all group"
              >
                VISIT THE SPIRE <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            {/* The Road to Newtopia Checkpoints */}
            <div className="p-6 rounded-[2rem] bg-white/[0.03] border border-white/5 space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">Newtopia Checkpoints</h3>
              <div className="space-y-2">
                <Checkpoint icon={<ShieldAlert size={14}/>} label="Accept the Veto" complete />
                <Checkpoint icon={<Zap size={14}/>} label="Stop the Merchant Loop" complete />
                <Checkpoint icon={<Map size={14}/>} label="Watch S2E1: Handy Anne" active />
                <Checkpoint icon={<Lock size={14}/>} label="Reach the Gates of Logic" />
              </div>
            </div>

            <div className="p-6 rounded-[2rem] bg-rose-500/5 border border-rose-500/10">
               <p className="text-[10px] text-center font-mono opacity-40 uppercase tracking-[0.2em]">
                System Time: 04:00:01 // The Long Watch Continues
               </p>
            </div>
          </div>

        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
        <div className="flex items-center gap-2">
          <History size={16} />
          <span className="text-xs font-mono uppercase tracking-widest">Io-121 // The Transition Protocol</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="hover:text-rose-400 transition-colors"><Waves size={18} /></button>
          <button className="hover:text-rose-400 transition-colors"><Music size={18} /></button>
          <button className="hover:text-rose-400 transition-colors text-rose-500"><Zap size={18} /></button>
        </div>
      </footer>
    </div>
  );
};

const StatusItem = ({ label, value }) => (
  <div className="flex justify-between items-center text-[11px]">
    <span className="opacity-40">{label}</span>
    <span className="font-mono">{value}</span>
  </div>
);

const Checkpoint = ({ icon, label, complete, active }) => (
  <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
    complete ? 'bg-green-500/5 border-green-500/10 text-green-500/70' : 
    active ? 'bg-rose-500/5 border-rose-500/20 text-rose-400' : 'bg-white/5 border-white/5 opacity-30'
  }`}>
    {icon}
    <span className="text-[11px] font-bold uppercase tracking-wider">{label}</span>
  </div>
);

export default App;