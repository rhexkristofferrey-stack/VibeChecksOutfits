import { motion } from 'motion/react';
import { ShoppingBag, Search, Menu, Globe } from 'lucide-react';
import { Country } from '../types';
import { getCurrencySymbol } from '../utils/fashionUtils';

interface NavigationProps {
  currentCountry: Country;
  setCountry: (country: Country) => void;
  activeView: string;
  setActiveView: (view: any) => void;
}

export function Navigation({ currentCountry, setCountry, activeView, setActiveView }: NavigationProps) {
  const countries: Country[] = [
    'USA', 'Japan', 'Dubai', 'France', 'Italy', 'Philippines', 
    'South Korea', 'United Kingdom', 'Singapore', 'Australia'
  ];

  return (
    <nav className="h-24 sticky top-0 left-0 w-full z-50 bg-black border-b border-white/10 px-10 flex items-center justify-between shrink-0">
      <div className="flex flex-col group cursor-pointer" onClick={() => setActiveView('Discovery')}>
        <h1 className="font-serif text-3xl tracking-tighter leading-none text-white">VIBECHECK</h1>
        <p className="text-[9px] tracking-[0.4em] text-white/50 uppercase mt-1">Global Style Intelligence</p>
      </div>

      <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.2em] font-semibold">
        {['Discovery', 'Collection', 'Archive', 'Atelier'].map((v) => (
          <button 
            key={v}
            onClick={() => setActiveView(v)}
            className={`transition-all ${activeView === v ? 'text-white' : 'text-white/40 hover:text-white'}`}
          >
            {v}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-6 glass px-6 py-2.5 rounded-full">
        <div className="flex flex-col items-end border-r border-white/20 pr-5">
          <span className="text-[9px] text-white/40 font-bold tracking-widest uppercase">{currentCountry}_NODE</span>
          <span className="text-[11px] font-mono text-white/80 tabular-nums tracking-tight tracking-widest uppercase">STBL / ACTIVE</span>
        </div>
        
        <div className="relative group/lang">
          <button className="flex items-center gap-3 text-[11px] font-bold tracking-tight">
            <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"></span>
            {getCurrencySymbol(currentCountry)}
          </button>
          
          <div className="absolute right-0 top-full mt-4 hidden group-hover/lang:block bg-black border border-white/10 py-2 rounded-xl shadow-2xl min-w-[150px] max-h-64 overflow-y-auto no-scrollbar">
            {countries.map((c) => (
              <button
                key={c}
                onClick={() => setCountry(c)}
                className={`block w-full text-left px-5 py-3 text-[10px] tracking-widest hover:bg-white/5 transition-colors ${
                  currentCountry === c ? 'text-white font-bold bg-white/5' : 'text-white/40'
                }`}
              >
                {c.toUpperCase()} ({getCurrencySymbol(c).split(' ')[0]})
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
