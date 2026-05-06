import { motion } from 'motion/react';
import { OutfitSet, Region, Country } from '../types';
import { ShoppingCart, ArrowUpRight } from 'lucide-react';
import { linkGenerator, formatCurrency, getDynamicLink } from '../utils/fashionUtils';

interface OutfitCardProps {
  set: OutfitSet;
  index: number;
  region: Region;
  currency: string;
  country: Country;
}

export function OutfitCard({ set, index, region, currency, country }: OutfitCardProps) {
  const mainItem = set.items[0];
  const isLarge = index === 0; // First item is focal

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`bento-item group bg-[#111] overflow-hidden ${
        isLarge ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      <div className="absolute inset-0 z-0 bg-[#111]">
        <img 
          src={mainItem.imageUrl} 
          alt={set.title} 
          loading="lazy"
          onLoad={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.opacity = isLarge ? '0.6' : '1';
          }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000'; // Global fallback
          }}
          className={`w-full h-full object-cover transition-all duration-[2000ms] ease-out ${isLarge ? 'opacity-0' : 'opacity-80'} group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>

      {isLarge ? (
        <div className="absolute inset-0 flex items-center justify-center p-8 z-20">
          <div className="w-full max-w-sm glass border border-white/10 shadow-2xl p-10 relative">
            <div className="flex justify-between items-center mb-12">
               <span className="font-serif text-sm italic opacity-50">Look #{set.id.toUpperCase()}</span>
               <div className="flex gap-2">
                 {set.moods.slice(0, 1).map(m => (
                   <span key={m} className="px-3 py-1 border border-white/20 text-[9px] uppercase tracking-tighter text-white/60">
                     {m}
                   </span>
                 ))}
               </div>
            </div>

            <div className="mb-10">
              <h2 className="font-serif text-4xl mb-2 text-white">{set.title}</h2>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">{set.occasions[0]} / {region} HYBRID</p>
            </div>

            <a 
              href={getDynamicLink(mainItem.name, country, set.moods[0])}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center py-4 bg-white text-black text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white/90 transition-all hover:tracking-[0.25em]"
            >
              Buy the Look — {formatCurrency(mainItem.basePrice, currency)}
            </a>
          </div>
        </div>
      ) : (
        <div className="relative z-10 h-full p-8 flex flex-col justify-end">
           <div className="mb-4">
             <div className="flex gap-2 mb-3">
                {set.moods.slice(0, 1).map(m => (
                  <span key={m} className="text-[9px] uppercase tracking-widest text-white/40 border-b border-white/10 pb-1">
                    {m}
                  </span>
                ))}
             </div>
             <h4 className="font-serif text-2xl text-white mb-2">{set.title}</h4>
             <p className="text-xs text-white/40 font-light line-clamp-2 mb-6">{set.description}</p>
           </div>
           
           <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-[12px] font-bold tracking-tight text-white/90">{formatCurrency(mainItem.basePrice, currency)}</span>
              <a 
                href={getDynamicLink(mainItem.name, country, set.moods[0])}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] uppercase font-bold text-white border-b border-white pb-1 hover:opacity-70 transition-all"
              >
                Direct Link
              </a>
           </div>
        </div>
      )}
    </motion.div>
  );
}

