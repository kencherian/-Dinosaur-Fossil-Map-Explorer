import React from 'react';
import { Compass, Globe, Sparkles, Swords, Shovel, Footprints, ArrowRight, ShieldAlert, Trees, Bone } from 'lucide-react';
import { DinoIcon } from './Icons';

interface LandingPageProps {
  onEnter: (selectedTaxa?: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="flex flex-col h-screen w-screen bg-[#faf8f3] text-park-ink font-sans overflow-y-auto relative selection:bg-park-land/40">
      
      {/* Background Decorative Grid/Texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.18'/%3E%3C/svg%3E")`
        }}
      />

      {/* Top Header Navigation */}
      <header className="flex-none border-b border-park-card-border bg-white/80 backdrop-blur-md sticky top-0 z-30 px-8 py-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-park-land/30 border border-park-border-green/40 flex items-center justify-center text-park-tree shadow-xs">
            <DinoIcon className="w-6 h-6 fill-park-tree" />
          </div>
          <div>
            <div className="text-3xl font-hand font-bold text-park-ink leading-none">
              Dino-Draft
            </div>
            <span className="text-[10px] font-rounded font-semibold text-park-ink-muted block mt-0.5">
              Paleo Field Guide & Global Area Map
            </span>
          </div>
        </div>

        <button
          onClick={() => onEnter("Tyrannosaurus Rex")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-park-tree text-white font-rounded font-extrabold text-sm hover:bg-park-tree/90 active:scale-95 transition-all shadow-md group cursor-pointer"
        >
          <span>Launch Field Expedition</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 relative z-10 max-w-5xl mx-auto my-auto">
        
        {/* Badge Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-park-land/30 border border-park-border-green/50 text-park-tree text-xs font-rounded font-extrabold mb-6 shadow-xs animate-bounce">
          <Sparkles size={14} className="text-park-accent-yellow" />
          <span>Powered by Gemini AI & D3.js Cartography</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-hand font-bold text-park-tree leading-tight mb-6">
          Unearth the Mesozoic World.
        </h1>
        
        <p className="text-lg md:text-xl font-rounded text-park-ink-muted max-w-2xl leading-relaxed mb-10">
          Welcome to <strong className="text-park-tree">Dino-Draft</strong>, your interactive technical field survey guide to global dinosaur fossil discoveries, geological epochs, and AI-reconstructed prehistoric blueprints.
        </p>

        {/* Quick Launch Taxa Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mb-12">
          {[
            { name: "Tyrannosaurus Rex", period: "Late Cretaceous", desc: "Apex Predator", icon: Bone, color: "hover:border-emerald-500 hover:bg-emerald-50/50" },
            { name: "Triceratops", period: "Late Cretaceous", desc: "Armored Herbivore", icon: ShieldAlert, color: "hover:border-amber-500 hover:bg-amber-50/50" },
            { name: "Velociraptor", period: "Late Cretaceous", desc: "Agile Hunter", icon: Footprints, color: "hover:border-sky-500 hover:bg-sky-50/50" },
            { name: "Brachiosaurus", period: "Late Jurassic", desc: "Titan Browser", icon: Trees, color: "hover:border-rose-500 hover:bg-rose-50/50" }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => onEnter(item.name)}
                className={`bg-white p-5 rounded-2xl border-2 border-park-card-border shadow-xs transition-all duration-300 hover:scale-[1.03] text-left flex flex-col justify-between group cursor-pointer ${item.color}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-rounded font-extrabold text-park-ink-muted bg-park-sand px-2 py-0.5 rounded border border-park-card-border">
                    {item.period}
                  </span>
                  <Icon size={18} className="text-park-tree group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="text-xl font-hand font-bold text-park-tree leading-snug mb-1">{item.name}</h3>
                  <span className="text-xs font-rounded font-semibold text-park-ink-muted">{item.desc}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onEnter("Tyrannosaurus Rex")}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-park-tree text-white font-rounded font-extrabold text-base hover:bg-park-tree/90 active:scale-95 transition-all shadow-lg group cursor-pointer"
          >
            <span>Explore Global Map Explorer</span>
            <Globe size={20} className="group-hover:rotate-45 transition-transform" />
          </button>
        </div>

      </section>

      {/* Feature Highlights Footer */}
      <footer className="border-t border-park-card-border bg-white/60 py-8 px-8 z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0 mt-1">
              <Globe size={20} />
            </div>
            <div>
              <h4 className="text-sm font-rounded font-bold text-park-tree">Global D3 Cartography</h4>
              <p className="text-xs font-rounded text-park-ink-muted mt-0.5">Interactive natural world maps with expedition trails and site zoom features.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-700 flex items-center justify-center shrink-0 mt-1">
              <Swords size={20} />
            </div>
            <div>
              <h4 className="text-sm font-rounded font-bold text-park-tree">Specimen Duel & Compare</h4>
              <p className="text-xs font-rounded text-park-ink-muted mt-0.5">Side-by-side morphological and combat stats analysis between species.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-700 flex items-center justify-center shrink-0 mt-1">
              <Shovel size={20} />
            </div>
            <div>
              <h4 className="text-sm font-rounded font-bold text-park-tree">Fossil Dig Simulator</h4>
              <p className="text-xs font-rounded text-park-ink-muted mt-0.5">Interactive excavation mini-game to unearth rare fossils and earn points.</p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};
