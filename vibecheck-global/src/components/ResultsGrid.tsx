import { motion } from 'motion/react';
import { OutfitSet, Region, Country } from '../types';
import { OutfitCard } from './OutfitCard';

interface ResultsGridProps {
  outfits: OutfitSet[];
  region: Region;
  currency: string;
  country: Country;
}

export function ResultsGrid({ outfits, region, currency, country }: ResultsGridProps) {
  if (outfits.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-serif text-3xl text-white/20 italic">No matches found for this vibe context.</p>
      </div>
    );
  }

  return (
    <section className="px-6 max-w-7xl mx-auto pb-32">
      <div className="flex items-center justify-between mb-12">
        <h3 className="font-serif text-3xl text-white">Recommended Ensembles</h3>
        <span className="text-[10px] tracking-widest text-white/40 uppercase">{outfits.length} Results Found</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[450px]">
        {outfits.map((set, index) => (
          <OutfitCard 
            key={set.id} 
            set={set} 
            index={index} 
            region={region} 
            currency={currency}
            country={country}
          />
        ))}
        
        {/* Placeholder "Expand Outfit Discovery" as seen in theme */}
        <div className="bento-item border-dashed border-white/20 flex items-center justify-center text-center p-8 bg-transparent">
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-12 h-12 rounded-full border border-white/20 mb-4 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <span className="text-2xl font-light">+</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 group-hover:text-white transition-colors">
              Expand Outfit<br/>Discovery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
