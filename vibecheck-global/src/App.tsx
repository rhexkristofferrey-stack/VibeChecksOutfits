/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ResultsGrid } from './components/ResultsGrid';
import { OUTFIT_DATABASE } from './data/outfits';
import { Country, Mood, Occasion, WeatherCondition } from './types';
import { getRegionByCountry, getCurrencyByCountry } from './utils/fashionUtils';

export default function App() {
  const [country, setCountry] = useState<Country>('USA');
  const [mood, setMood] = useState<Mood>('Casual');
  const [occasion, setOccasion] = useState<Occasion>('University/College');
  const [activeView, setActiveView] = useState<'Discovery' | 'Collection' | 'Archive' | 'Atelier'>('Discovery');
  
  // Real-time weather simulation logic
  const [weather, setWeather] = useState<WeatherCondition>({ 
    temp: 22, 
    humidity: 45, 
    uvIndex: 2, 
    label: 'Mild' 
  });

  useEffect(() => {
    // Dynamic weather simulation based on selected country
    const simulation: Record<Country, WeatherCondition> = {
      'Japan': { temp: 18, humidity: 40, uvIndex: 3, label: 'Cool' },
      'Dubai': { temp: 38, humidity: 20, uvIndex: 9, label: 'Extreme Heat' },
      'France': { temp: 15, humidity: 60, uvIndex: 2, label: 'Cloudy' },
      'Italy': { temp: 24, humidity: 35, uvIndex: 5, label: 'Sunny' },
      'Philippines': { temp: 32, humidity: 85, uvIndex: 7, label: 'Tropical Humid' },
      'USA': { temp: 22, humidity: 45, uvIndex: 4, label: 'Clear' },
      'South Korea': { temp: 20, humidity: 50, uvIndex: 5, label: 'Mild' },
      'United Kingdom': { temp: 12, humidity: 75, uvIndex: 1, label: 'Drizzly' },
      'Brazil': { temp: 30, humidity: 70, uvIndex: 10, label: 'High UV' },
      'Australia': { temp: 26, humidity: 30, uvIndex: 8, label: 'Dry Heat' },
      'Germany': { temp: 14, humidity: 55, uvIndex: 3, label: 'Brisk' },
      'Singapore': { temp: 31, humidity: 90, uvIndex: 6, label: 'Extreme Humidity' },
    };
    setWeather(simulation[country]);
  }, [country]);

  const filteredOutfits = useMemo(() => {
    return OUTFIT_DATABASE.filter((set) => {
      // 1. Filter by Country availability (some are global, some regional)
      const countryMatch = set.countries.includes(country) || set.countries.length > 5;
      
      // 2. Filter by Mood OR Occasion (soft matching for broader results)
      const moodMatch = set.moods.includes(mood);
      const occasionMatch = set.occasions.includes(occasion);

      // 3. Weather Logic Filter
      let weatherMatch = true;
      if (set.weatherIdeal.maxTemp && weather.temp > set.weatherIdeal.maxTemp + 5) {
        weatherMatch = false; // Too hot for this outfit
      }
      if (set.weatherIdeal.minTemp && weather.temp < set.weatherIdeal.minTemp - 5) {
        weatherMatch = false; // Too cold
      }
      if (set.weatherIdeal.uvRisk === 'high' && weather.uvIndex < 5) {
        // Specifically for high-UV protection clothes, maybe show even if index is low
      }

      return countryMatch && (moodMatch || occasionMatch) && weatherMatch;
    });
  }, [country, mood, occasion, weather]);

  const region = getRegionByCountry(country);
  const currency = getCurrencyByCountry(country);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* Background Noise/Grain Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <Navigation 
        currentCountry={country} 
        setCountry={setCountry} 
        activeView={activeView}
        setActiveView={setActiveView}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Filtration Engine */}
        <aside className={`w-80 border-r border-white/10 p-10 flex flex-col gap-10 shrink-0 hidden lg:flex bg-black transition-all ${activeView !== 'Discovery' ? 'opacity-0 pointer-events-none !w-0 !p-0' : 'opacity-100'}`}>
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6">Axis 01 // Global Node</h3>
            <div className="flex flex-col h-48 overflow-y-auto no-scrollbar border-b border-white/5 mb-4">
              {[
                'USA', 'Japan', 'Dubai', 'France', 'Italy', 'Philippines', 
                'South Korea', 'United Kingdom', 'Singapore', 'Australia'
              ].map(c => (
                <button
                  key={c}
                  onClick={() => setCountry(c as Country)}
                  className={`sidebar-link ${country === c ? 'active' : ''}`}
                >
                  {c.toUpperCase()}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6">Axis 02 // Scenario</h3>
            <div className="flex flex-col h-48 overflow-y-auto no-scrollbar border-b border-white/5 mb-4">
              {[
                { id: 'University/College', label: 'University' },
                { id: 'Job Interview', label: 'Job Interview' },
                { id: 'Gym/Training', label: 'Fitness/Gym' },
                { id: 'Date Night', label: 'Date Night' },
                { id: 'Funeral', label: 'Funeral' },
                { id: 'Sunday Brunch', label: 'Weekend Brunch' },
                { id: 'Wedding Guest', label: 'Wedding' },
                { id: 'Airport Comfort', label: 'Travel' },
              ].map(o => (
                <button
                  key={o.id}
                  onClick={() => setOccasion(o.id as Occasion)}
                  className={`sidebar-link ${occasion === o.id ? 'active' : ''}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6">Axis 03 // Vibe Picker</h3>
            <div className="flex flex-col h-64 overflow-y-auto no-scrollbar border-b border-white/5 mb-4">
              {[
                'Casual', 'Formal', 'Business Casual', 'Semi-Formal',
                'Old Money', 'Minimalist', 'Streetwear', 'Gorpcore',
                'Dark Academia', 'Light Academia', 'Cyberpunk', 
                'Cottagecore', 'Ethereal', 'Brat', 'Mob Wife', 'Coquette'
              ].map(m => (
                <button
                  key={m}
                  onClick={() => setMood(m as Mood)}
                  className={`sidebar-link ${mood === m ? 'active' : ''}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </section>

          <div className="mt-auto p-6 glass rounded-2xl">
            <p className="text-[11px] text-white/50 leading-relaxed italic">
              "System suggesting breathable textures for {country}'s current humidity levels."
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-10 bg-[#050505] relative">
          {activeView === 'Discovery' ? (
            <>
              <Hero 
                selectedMood={mood} 
                setMood={setMood}
                selectedOccasion={occasion}
                setOccasion={setOccasion}
                weather={weather}
                country={country}
              />
              
              <div className="mb-10 px-4">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-2">Active Node // {activeView.toUpperCase()}</h2>
                <div className="h-0.5 w-12 bg-white/20"></div>
              </div>

              <ResultsGrid 
                outfits={filteredOutfits} 
                region={region} 
                currency={currency} 
                country={country}
              />
            </>
          ) : activeView === 'Collection' ? (
            <div className="max-w-6xl mx-auto py-20">
              <div className="mb-20 text-center">
                <h2 className="font-serif text-6xl text-white mb-4">The Editorial Collection</h2>
                <p className="text-white/40 text-[10px] tracking-[0.4em] uppercase">Season 04 // Vol. 01</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                {OUTFIT_DATABASE.slice(0, 4).map((outfit, index) => (
                  <div key={outfit.id} className="group cursor-pointer">
                    <div className="aspect-[3/4] bg-[#111] overflow-hidden mb-8 relative">
                      <img 
                        src={outfit.items[0].imageUrl} 
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000" 
                      />
                      <div className="absolute top-10 left-10 py-1 px-3 border border-white/20 text-[9px] uppercase tracking-widest bg-black/40 backdrop-blur-md">Featured_{index + 1}</div>
                    </div>
                    <h3 className="font-serif text-3xl mb-2">{outfit.title}</h3>
                    <p className="text-sm text-white/40 font-light max-w-sm mb-6">{outfit.description}</p>
                    <button className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">View Editorial Detail</button>
                  </div>
                ))}
              </div>
            </div>
          ) : activeView === 'Archive' ? (
            <div className="max-w-7xl mx-auto py-20 px-10">
              <div className="flex justify-between items-end mb-20 border-b border-white/10 pb-10">
                <div>
                  <h2 className="font-serif text-5xl text-white">The Digital Archive</h2>
                  <p className="text-white/40 text-[9px] tracking-[0.5em] uppercase mt-4">Retrospective Data // 2024-2026</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-white/20 uppercase tracking-widest block mb-1">Status: Restricted</span>
                  <span className="text-[10px] text-green-500/80 font-mono">CONNECTION_SECURE</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-1">
                {OUTFIT_DATABASE.slice(4, 15).map((outfit) => (
                  <div key={outfit.id} className="grid grid-cols-4 items-center p-6 border-b border-white/5 hover:bg-white/5 transition-colors group">
                    <span className="text-xs font-mono text-white/30 tracking-tight group-hover:text-white transition-colors">{outfit.id.toUpperCase()}</span>
                    <span className="font-serif text-lg">{outfit.title}</span>
                    <span className="text-[9px] uppercase tracking-widest text-white/30">{outfit.moods[0]}</span>
                    <div className="flex justify-end gap-10 items-center">
                      <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">{outfit.countries[0]} Node</span>
                      <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                        <span className="text-sm">+</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto py-20">
              <div className="flex gap-20 items-stretch">
                <div className="w-1/3 flex flex-col justify-between py-10">
                  <div>
                    <h2 className="font-serif text-6xl text-white mb-6">Atelier</h2>
                    <p className="text-sm text-white/40 leading-relaxed max-w-xs transition-opacity">
                      Our bespoke studio dedicated to material research, architectural silhouettes, and the evolution of textile intelligence.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-white/10">
                      <span className="text-[9px] text-white/20 uppercase block mb-1 tracking-widest">Active Research</span>
                      <span className="text-[11px] text-white/80 font-mono tracking-tight uppercase">Carbon Sequestering Silk</span>
                    </div>
                    <div className="pb-4 border-b border-white/10">
                      <span className="text-[9px] text-white/20 uppercase block mb-1 tracking-widest">Technique</span>
                      <span className="text-[11px] text-white/80 font-mono tracking-tight uppercase">Seamless Ultrasonic Welding</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div className="aspect-[4/5] bg-[#111] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <img 
                      src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="aspect-[4/5] bg-[#111] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 mt-20">
                    <img 
                      src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <footer className="h-16 border-t border-white/10 px-10 flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-white/30 bg-black">
        <div className="flex items-center gap-4">
          <span className="text-white/10 font-mono">HTTPS://VIBECHECKOUTFIT.COM</span>
          <span className="w-1 h-1 bg-white/10 rounded-full"></span>
          <div>VIBECHECK Engine v4.0.2 // Regional Node: {region}</div>
        </div>
        <div className="flex gap-8">
           <span className="hover:text-white cursor-pointer transition-colors">Affiliate Link Protocol: Active</span>
           <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
           <span className="hover:text-white cursor-pointer transition-colors">Archive © 2026</span>
        </div>
      </footer>
    </div>
  );
}

