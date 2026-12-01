import React, { useState } from 'react';
import { X, Shovel, Sparkles, Bone, Trophy, RefreshCcw, AlertCircle } from 'lucide-react';

interface DigSiteSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface GridCell {
  id: number;
  hasFossil: boolean;
  fossilName?: string;
  isRevealed: boolean;
  rarity?: 'common' | 'rare' | 'legendary';
}

const FOSSIL_DISCOVERIES = [
  { name: "T-Rex Tooth Enamel", rarity: "rare", points: 150 },
  { name: "Stegosaurus Thagomizer Spike", rarity: "legendary", points: 300 },
  { name: "Velociraptor Sickle Claw", rarity: "rare", points: 200 },
  { name: "Hadrosaur Skin Impression", rarity: "common", points: 100 },
  { name: "Ammonite Shell Fossil", rarity: "common", points: 75 },
  { name: "Triceratops Brow Horn Core", rarity: "legendary", points: 350 },
];

export const DigSiteSimulatorModal: React.FC<DigSiteSimulatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const GRID_SIZE = 16; // 4x4 grid
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(6);
  const [message, setMessage] = useState("Click on sedimentary grid tiles to excavate fossils!");
  const [gameOver, setGameOver] = useState(false);

  const generateGrid = (): GridCell[] => {
    const cells: GridCell[] = [];
    const fossilIndices = new Set<number>();
    while (fossilIndices.size < 5) {
      fossilIndices.add(Math.floor(Math.random() * GRID_SIZE));
    }

    for (let i = 0; i < GRID_SIZE; i++) {
      const hasF = fossilIndices.has(i);
      const randomFossil = FOSSIL_DISCOVERIES[Math.floor(Math.random() * FOSSIL_DISCOVERIES.length)];
      cells.push({
        id: i,
        hasFossil: hasF,
        fossilName: hasF ? randomFossil.name : undefined,
        rarity: hasF ? (randomFossil.rarity as any) : undefined,
        isRevealed: false
      });
    }
    return cells;
  };

  const [grid, setGrid] = useState<GridCell[]>(generateGrid());

  if (!isOpen) return null;

  const handleTileClick = (cell: GridCell) => {
    if (cell.isRevealed || gameOver || attempts <= 0) return;

    const newGrid = grid.map(c => c.id === cell.id ? { ...c, isRevealed: true } : c);
    setGrid(newGrid);

    if (cell.hasFossil) {
      const found = FOSSIL_DISCOVERIES.find(f => f.name === cell.fossilName) || FOSSIL_DISCOVERIES[0];
      setScore(s => s + found.points);
      setMessage(`SUCCESS! Unearthed ${cell.fossilName} (+${found.points} pts)`);
    } else {
      setAttempts(a => {
        const next = a - 1;
        if (next <= 0) {
          setGameOver(true);
          setMessage("Excavation expedition concluded! Check your total discovery score.");
        } else {
          setMessage(`Empty sedimentary rock. ${next} trowel attempts remaining.`);
        }
        return next;
      });
    }
  };

  const resetGame = () => {
    setGrid(generateGrid());
    setScore(0);
    setAttempts(6);
    setGameOver(false);
    setMessage("New dig site established. Tap tiles to excavate!");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in">
      <div className="bg-[#faf8f3] border-2 border-park-card-border w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-park-card-border bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-700">
              <Shovel size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-hand font-bold text-park-tree leading-none">
                Fossil Dig Site Simulator
              </h2>
              <span className="text-[10px] font-rounded font-semibold text-park-ink-muted">
                Interactive stratigraphic excavation mini-game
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

        {/* Game Stats & Message */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between bg-white px-4 py-3 rounded-2xl border border-park-card-border shadow-xs">
            <div className="flex items-center gap-2">
              <Trophy size={18} className="text-park-accent-yellow" />
              <span className="text-xs font-rounded font-bold text-park-ink-muted">Discovery Score:</span>
              <span className="text-lg font-hand font-bold text-park-tree">{score} pts</span>
            </div>
            <div className="flex items-center gap-2">
              <Shovel size={16} className="text-park-accent-orange" />
              <span className="text-xs font-rounded font-bold text-park-ink-muted">Trowels Left:</span>
              <span className="text-lg font-hand font-bold text-park-tree">{attempts}</span>
            </div>
          </div>

          <div className="bg-park-land/20 border border-park-border-green/50 px-4 py-2.5 rounded-xl text-center">
            <p className="text-xs font-rounded font-bold text-park-tree">{message}</p>
          </div>

          {/* 4x4 Grid */}
          <div className="grid grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-park-card-border shadow-xs">
            {grid.map((cell) => {
              return (
                <button
                  key={cell.id}
                  onClick={() => handleTileClick(cell)}
                  disabled={cell.isRevealed || gameOver}
                  className={`h-20 rounded-xl border flex flex-col items-center justify-center p-2 transition-all ${
                    cell.isRevealed 
                      ? cell.hasFossil 
                        ? 'bg-amber-50 border-amber-300 text-amber-800 scale-95 shadow-inner' 
                        : 'bg-park-card-muted border-park-card-border text-park-ink-light opacity-60'
                      : 'bg-park-sand hover:bg-park-land/30 border-park-card-border text-park-tree shadow-xs hover:scale-[1.02] active:scale-95 cursor-pointer'
                  }`}
                >
                  {cell.isRevealed ? (
                    cell.hasFossil ? (
                      <>
                        <Bone size={22} className="text-amber-600 mb-1" />
                        <span className="text-[9px] font-rounded font-bold text-center leading-tight truncate w-full">
                          {cell.fossilName}
                        </span>
                      </>
                    ) : (
                      <span className="text-[10px] font-rounded font-bold text-park-ink-muted">Rock</span>
                    )
                  ) : (
                    <>
                      <Shovel size={20} className="text-park-tree/60 mb-1" />
                      <span className="text-[10px] font-rounded font-bold text-park-tree">Dig</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={resetGame}
              className="flex items-center gap-1.5 px-4 py-2 bg-park-card-muted border border-park-card-border rounded-xl text-xs font-rounded font-bold text-park-tree hover:bg-park-land/20 transition-colors"
            >
              <RefreshCcw size={14} /> New Dig Site
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-park-tree text-white rounded-xl text-xs font-rounded font-bold hover:bg-park-tree/90 transition-colors shadow-xs"
            >
              Return to Map
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
