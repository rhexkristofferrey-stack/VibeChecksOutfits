import { motion } from 'motion/react';
import { Mood, Occasion, MoodCategory } from '../types';
import { Sparkles, MapPin, Cloudy } from 'lucide-react';

interface HeroProps {
  selectedMood: Mood;
  setMood: (m: Mood) => void;
  selectedOccasion: Occasion;
  setOccasion: (o: Occasion) => void;
  weather: { temp: number; label: string };
  country: string;
}

export function Hero({ selectedMood, setMood, selectedOccasion, setOccasion, weather, country }: HeroProps) {
  return (
    <section className="mb-12 px-2">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="font-serif text-5xl md:text-6xl text-white leading-[0.9] tracking-tighter max-w-2xl">
          Choose Your<br/>
          <span className="text-white/20 italic">Vibe Outfit.</span>
        </h2>
      </motion.div>

      <div className="flex items-center gap-4 py-6 border-y border-white/5 overflow-x-auto no-scrollbar">
         <span className="text-[10px] tracking-widest font-bold text-white/20 uppercase shrink-0 mr-4">Active Atmosphere:</span>
         <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-1.5 glass rounded-full shrink-0">
              <MapPin className="w-2.5 h-2.5 text-white/40" />
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">{country}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 glass rounded-full shrink-0">
              <Cloudy className="w-2.5 h-2.5 text-white/40" />
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">{weather.temp}°C • {weather.label}</span>
            </div>
         </div>
      </div>
    </section>
  );
}

