import React, { useState } from 'react';
import { DINOSAUR_DB, DinosaurDatabaseEntry } from '../data/dinosaurData';
import { X, Swords, Scale, Shield, Zap, Award, Bone } from 'lucide-react';

interface DinoComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDino1?: string;
}

export const DinoComparisonModal: React.FC<DinoComparisonModalProps> = ({
  isOpen,
  onClose,
  initialDino1 = "Tyrannosaurus Rex"
}) => {
  const [dino1Name, setDino1Name] = useState<string>(initialDino1);
  const [dino2Name, setDino2Name] = useState<string>("Triceratops");

  if (!isOpen) return null;

  const dino1 = DINOSAUR_DB.find(d => d.name === dino1Name) || DINOSAUR_DB[0];
  const dino2 = DINOSAUR_DB.find(d => d.name === dino2Name) || DINOSAUR_DB[1];

  const taxaList = DINOSAUR_DB.map(d => d.name);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in">
      <div className="bg-[#faf8f3] border-2 border-park-card-border w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-park-card-border bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-700">
              <Swords size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-hand font-bold text-park-tree leading-none">
                Paleo Specimen Duel & Comparison
              </h2>
              <span className="text-[10px] font-rounded font-semibold text-park-ink-muted">
                Side-by-side morphological and combat statistics analysis
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-park-card-muted border border-park-card-border flex items-center justify-center text-park-ink-muted hover:bg-rose-100 hover:text-rose-700 hover:border-rose-200 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Selector Header */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-4 rounded-2xl border border-park-card-border shadow-xs">
            <div>
              <label className="block text-[11px] font-rounded font-extrabold text-park-ink-muted uppercase mb-1">
                Specimen Alpha
              </label>
              <select
                value={dino1Name}
                onChange={(e) => setDino1Name(e.target.value)}
                className="w-full bg-park-sand/60 border border-park-card-border rounded-xl px-3.5 py-2 font-rounded text-sm font-bold text-park-tree focus:outline-none focus:border-park-tree"
              >
                {taxaList.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-rounded font-extrabold text-park-ink-muted uppercase mb-1">
                Specimen Beta
              </label>
              <select
                value={dino2Name}
                onChange={(e) => setDino2Name(e.target.value)}
                className="w-full bg-park-sand/60 border border-park-card-border rounded-xl px-3.5 py-2 font-rounded text-sm font-bold text-park-tree focus:outline-none focus:border-park-tree"
              >
                {taxaList.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Side-by-Side Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Dino 1 Card */}
            <div className="bg-white rounded-2xl border-2 border-park-border-green/40 p-5 space-y-4 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-rounded font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 uppercase">
                    {dino1.metadata.diet}
                  </span>
                  <span className="text-xs font-hand font-bold text-park-ink-muted">
                    Threat: {dino1.metadata.threatLevel}
                  </span>
                </div>
                <h3 className="text-3xl font-hand font-bold text-park-tree mb-2">{dino1.name}</h3>
                <p className="text-xs font-rounded text-park-ink/80 leading-relaxed">{dino1.summary}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-park-card-border">
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Threat Score:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino1.metadata.threatScore} / 5
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Pack Behavior:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino1.metadata.packBehavior}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Integument:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino1.metadata.integument}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Completeness:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino1.metadata.osteologicalCompleteness}%
                  </span>
                </div>
              </div>
            </div>

            {/* Dino 2 Card */}
            <div className="bg-white rounded-2xl border-2 border-sky-500/40 p-5 space-y-4 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-rounded font-extrabold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200 uppercase">
                    {dino2.metadata.diet}
                  </span>
                  <span className="text-xs font-hand font-bold text-park-ink-muted">
                    Threat: {dino2.metadata.threatLevel}
                  </span>
                </div>
                <h3 className="text-3xl font-hand font-bold text-park-tree mb-2">{dino2.name}</h3>
                <p className="text-xs font-rounded text-park-ink/80 leading-relaxed">{dino2.summary}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-park-card-border">
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Threat Score:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino2.metadata.threatScore} / 5
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Pack Behavior:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino2.metadata.packBehavior}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Integument:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino2.metadata.integument}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-rounded">
                  <span className="text-park-ink-muted">Completeness:</span>
                  <span className="font-bold text-park-tree bg-park-sand/70 px-2 py-0.5 rounded border border-park-card-border">
                    {dino2.metadata.osteologicalCompleteness}%
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Comparative Verdict Box */}
          <div className="bg-park-land/20 border border-park-border-green/50 p-4 rounded-2xl flex items-center gap-4">
             <div className="w-10 h-10 rounded-xl bg-park-tree text-white flex items-center justify-center shrink-0">
               <Award size={20} />
             </div>
             <div>
               <h4 className="text-[12px] font-rounded font-extrabold text-park-tree">
                 Paleontological Comparative Assessment
               </h4>
               <p className="text-[11px] font-rounded text-park-ink mt-0.5">
                 Comparing {dino1.name} ({dino1.metadata.diet}) against {dino2.name} ({dino2.metadata.diet}) reveals contrasting ecological niches. {dino1.name} commands a threat rating of {dino1.metadata.threatScore}/5 with {dino1.sites.length} global fossil sites documented.
               </p>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};
