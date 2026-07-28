import React, { useState } from 'react';
import { CellType } from '../types';
import { ORGANELLES } from '../data/cellData';
import { CircleDot, Zap, SunMedium, Boxes, Network, PackageCheck, ShieldAlert, Droplets, Box, Layers, Check, X, Sparkles } from 'lucide-react';

interface OrganelleExplorerProps {
  cellType: CellType;
  onCellTypeChange: (type: CellType) => void;
}

export const OrganelleExplorer: React.FC<OrganelleExplorerProps> = ({
  cellType,
  onCellTypeChange
}) => {
  const [selectedOrganelleId, setSelectedOrganelleId] = useState<string>('nukleus');

  // Metabolic Simulation Controls
  const [glucose, setGlucose] = useState<number>(50); // 0 - 100
  const [oxygen, setOxygen] = useState<number>(60); // 0 - 100
  const [lightIntensity, setLightIntensity] = useState<number>(75); // 0 - 100

  // Calculate outputs
  const atpOutput = Math.min(100, Math.round((glucose * 0.45) + (oxygen * 0.55)));
  const co2Output = Math.round(glucose * 0.4);
  const photosynthesisOutput = cellType === 'tumbuhan' ? Math.round((lightIntensity * 0.7) + (co2Output * 0.3)) : 0;

  const filteredOrganelles = ORGANELLES.filter(org => {
    if (cellType === 'hewan') return org.presentInAnimal;
    return org.presentInPlant;
  });

  const selectedOrganelle = ORGANELLES.find(o => o.id === selectedOrganelleId) || ORGANELLES[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'CircleDot': return <CircleDot className="w-4 h-4 text-purple-400" />;
      case 'Zap': return <Zap className="w-4 h-4 text-amber-400" />;
      case 'SunMedium': return <SunMedium className="w-4 h-4 text-emerald-400" />;
      case 'Boxes': return <Boxes className="w-4 h-4 text-pink-400" />;
      case 'Network': return <Network className="w-4 h-4 text-indigo-400" />;
      case 'PackageCheck': return <PackageCheck className="w-4 h-4 text-yellow-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      case 'Droplets': return <Droplets className="w-4 h-4 text-sky-400" />;
      case 'Box': return <Box className="w-4 h-4 text-emerald-400" />;
      case 'Layers': return <Layers className="w-4 h-4 text-indigo-400" />;
      default: return <CircleDot className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left Column: Interactive Diagram & Cell Selector */}
      <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md flex flex-col">
        {/* Cell Type Toggle Buttons */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-700/80 mb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Anatomi & Peta Organel Sel
            </h3>
            <p className="text-xs text-slate-400">Pilih jenis sel dan klik organel untuk melihat struktur & fungsi</p>
          </div>

          <div className="inline-flex p-1 bg-slate-900 rounded-lg border border-slate-700/80">
            <button
              onClick={() => onCellTypeChange('hewan')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                cellType === 'hewan'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sel Hewan
            </button>
            <button
              onClick={() => onCellTypeChange('tumbuhan')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                cellType === 'tumbuhan'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sel Tumbuhan
            </button>
          </div>
        </div>

        {/* Visual Vector SVG Cell Representation */}
        <div className="relative w-full h-[300px] bg-slate-950 rounded-lg border border-slate-800 p-3 flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full max-h-[280px]" viewBox="0 0 500 350">
            {/* Cell Outline */}
            {cellType === 'hewan' ? (
              // Animal Cell irregular boundary
              <path
                d="M 120 70 Q 250 40 380 80 Q 450 180 390 280 Q 250 330 110 270 Q 50 170 120 70 Z"
                fill="rgba(99, 102, 241, 0.12)"
                stroke="#818cf8"
                strokeWidth="4"
                className="transition-all duration-500"
              />
            ) : (
              // Plant Cell Rigid Wall & Membrane
              <g>
                <rect
                  x="50"
                  y="40"
                  width="400"
                  height="270"
                  rx="16"
                  fill="rgba(6, 78, 59, 0.2)"
                  stroke="#10b981"
                  strokeWidth="8"
                />
                <rect
                  x="62"
                  y="52"
                  width="376"
                  height="246"
                  rx="12"
                  fill="rgba(16, 185, 129, 0.1)"
                  stroke="#34d399"
                  strokeWidth="3"
                />
              </g>
            )}

            {/* Clickable Interactive Organelles */}
            {/* 1. Nukleus */}
            <g
              onClick={() => setSelectedOrganelleId('nukleus')}
              className="cursor-pointer group"
            >
              <circle
                cx={cellType === 'hewan' ? 250 : 180}
                cy={cellType === 'hewan' ? 175 : 160}
                r={42}
                fill={selectedOrganelleId === 'nukleus' ? '#a855f7' : 'rgba(168, 85, 247, 0.65)'}
                stroke="#d8b4fe"
                strokeWidth={selectedOrganelleId === 'nukleus' ? 4 : 2}
                className="transition-all duration-300 group-hover:scale-105"
              />
              <circle
                cx={cellType === 'hewan' ? 250 : 180}
                cy={cellType === 'hewan' ? 175 : 160}
                r={16}
                fill="#581c87"
              />
              <text
                x={cellType === 'hewan' ? 250 : 180}
                y={cellType === 'hewan' ? 180 : 165}
                fill="#ffffff"
                fontSize="11"
                fontWeight="bold"
                textAnchor="middle"
              >
                Nukleus
              </text>
            </g>

            {/* 2. Mitokondria (Multiple) */}
            {[
              { x: cellType === 'hewan' ? 130 : 340, y: cellType === 'hewan' ? 120 : 110 },
              { x: cellType === 'hewan' ? 360 : 350, y: cellType === 'hewan' ? 220 : 230 }
            ].map((pos, idx) => (
              <g
                key={`mito-${idx}`}
                onClick={() => setSelectedOrganelleId('mitokondria')}
                className="cursor-pointer group"
              >
                <ellipse
                  cx={pos.x}
                  cy={pos.y}
                  rx={26}
                  ry={16}
                  fill={selectedOrganelleId === 'mitokondria' ? '#f97316' : 'rgba(249, 115, 22, 0.7)'}
                  stroke="#fdba74"
                  strokeWidth={selectedOrganelleId === 'mitokondria' ? 3 : 1.5}
                />
                <path
                  d={`M ${pos.x - 16} ${pos.y} Q ${pos.x - 8} ${pos.y - 8} ${pos.x} ${pos.y} Q ${pos.x + 8} ${pos.y + 8} ${pos.x + 16} ${pos.y}`}
                  stroke="#ffedd5"
                  strokeWidth="2"
                  fill="none"
                />
                {idx === 0 && (
                  <text x={pos.x} y={pos.y + 26} fill="#fdba74" fontSize="10" textAnchor="middle">
                    Mitokondria
                  </text>
                )}
              </g>
            ))}

            {/* 3. Kloroplas (Tumbuhan saja) */}
            {cellType === 'tumbuhan' && (
              <g onClick={() => setSelectedOrganelleId('kloroplas')} className="cursor-pointer group">
                <ellipse
                  cx={130}
                  cy={240}
                  rx={30}
                  ry={18}
                  fill={selectedOrganelleId === 'kloroplas' ? '#22c55e' : 'rgba(34, 197, 94, 0.7)'}
                  stroke="#86efac"
                  strokeWidth={selectedOrganelleId === 'kloroplas' ? 3 : 1.5}
                />
                <circle cx={120} cy={240} r={4} fill="#14532d" />
                <circle cx={130} cy={240} r={4} fill="#14532d" />
                <circle cx={140} cy={240} r={4} fill="#14532d" />
                <text x={130} y={270} fill="#86efac" fontSize="10" textAnchor="middle">
                  Kloroplas
                </text>
              </g>
            )}

            {/* 4. Vakuola Sentral (Tumbuhan) */}
            {cellType === 'tumbuhan' && (
              <g onClick={() => setSelectedOrganelleId('vakuola')} className="cursor-pointer group">
                <ellipse
                  cx={270}
                  cy={170}
                  rx={45}
                  ry={35}
                  fill={selectedOrganelleId === 'vakuola' ? 'rgba(59, 130, 246, 0.8)' : 'rgba(59, 130, 246, 0.45)'}
                  stroke="#60a5fa"
                  strokeWidth={selectedOrganelleId === 'vakuola' ? 3 : 1.5}
                />
                <text x={270} y={174} fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
                  Vakuola
                </text>
              </g>
            )}

            {/* 5. Lisosom (Hewan) */}
            {cellType === 'hewan' && (
              <g onClick={() => setSelectedOrganelleId('lisosom')} className="cursor-pointer group">
                <circle
                  cx={340}
                  cy={110}
                  r={16}
                  fill={selectedOrganelleId === 'lisosom' ? '#ef4444' : 'rgba(239, 68, 68, 0.7)'}
                  stroke="#fca5a5"
                  strokeWidth={selectedOrganelleId === 'lisosom' ? 3 : 1.5}
                />
                <text x={340} y={138} fill="#fca5a5" fontSize="10" textAnchor="middle">
                  Lisosom
                </text>
              </g>
            )}

            {/* 6. Badan Golgi */}
            <g onClick={() => setSelectedOrganelleId('golgi')} className="cursor-pointer group">
              <path
                d={cellType === 'hewan' ? "M 130 220 Q 160 210 190 225 M 135 230 Q 160 220 185 235" : "M 320 65 Q 350 55 380 70 M 325 75 Q 350 65 375 80"}
                stroke={selectedOrganelleId === 'golgi' ? '#eab308' : '#fde047'}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </svg>
        </div>

        {/* Organelle Chip Selector List */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {filteredOrganelles.map((org) => {
            const isSelected = org.id === selectedOrganelleId;
            return (
              <button
                key={org.id}
                onClick={() => setSelectedOrganelleId(org.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-slate-900 text-slate-400 border border-slate-700/80 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {getIcon(org.icon)}
                <span>{org.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Selected Organelle Details & Metabolic Engine */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Organelle Info Card */}
        <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-slate-900 border border-slate-700 rounded-lg">
                {getIcon(selectedOrganelle.icon)}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{selectedOrganelle.name}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-medium flex items-center gap-1 ${
                    selectedOrganelle.presentInAnimal ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {selectedOrganelle.presentInAnimal ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                    Sel Hewan
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-medium flex items-center gap-1 ${
                    selectedOrganelle.presentInPlant ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {selectedOrganelle.presentInPlant ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                    Sel Tumbuhan
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-700/80 space-y-2.5">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fungsi Utama:</span>
              <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">{selectedOrganelle.function}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Karakteristik & Struktur:</span>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed bg-slate-900 p-2.5 rounded border border-slate-700/80">
                {selectedOrganelle.description}
              </p>
            </div>
          </div>
        </div>

        {/* Metabolic Energy Simulation Card */}
        <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-700/80 mb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Simulasi Metabolisme & Energi (ATP)
            </h4>
            <span className="text-[10px] px-2 py-0.5 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded font-mono">
              RESPIRASI SEL
            </span>
          </div>

          <div className="space-y-3">
            {/* Input 1: Glukosa */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Suplai Glukosa (C₆H₁₂O₆):</span>
                <span className="text-amber-400 font-mono font-bold">{glucose}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={glucose}
                onChange={(e) => setGlucose(Number(e.target.value))}
                className="w-full accent-amber-500 h-2 bg-slate-900 rounded cursor-pointer"
              />
            </div>

            {/* Input 2: Oksigen */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Suplai Oksigen (O₂):</span>
                <span className="text-indigo-300 font-mono font-bold">{oxygen}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={oxygen}
                onChange={(e) => setOxygen(Number(e.target.value))}
                className="w-full accent-indigo-500 h-2 bg-slate-900 rounded cursor-pointer"
              />
            </div>

            {/* Input 3: Cahaya (if plant) */}
            {cellType === 'tumbuhan' && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Intensitas Cahaya Foton:</span>
                  <span className="text-emerald-400 font-mono font-bold">{lightIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={lightIntensity}
                  onChange={(e) => setLightIntensity(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-900 rounded cursor-pointer"
                />
              </div>
            )}

            {/* Metabolic Output Meters */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="bg-slate-900 p-2.5 rounded border border-slate-700/80 text-center">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Produksi ATP</span>
                <span className="text-base font-bold text-amber-400 font-mono mt-0.5 block">
                  {atpOutput} <span className="text-xs font-normal">mole/s</span>
                </span>
              </div>

              <div className="bg-slate-900 p-2.5 rounded border border-slate-700/80 text-center">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                  {cellType === 'tumbuhan' ? 'Hasil Fotosintesis O₂' : 'Produksi CO₂'}
                </span>
                <span className={`text-base font-bold font-mono mt-0.5 block ${cellType === 'tumbuhan' ? 'text-emerald-400' : 'text-slate-300'}`}>
                  {cellType === 'tumbuhan' ? photosynthesisOutput : co2Output} <span className="text-xs font-normal">ppm</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

