import React, { useState } from 'react';
import { CellType, SolutionType, ExperimentRecord } from '../types';
import { CellCanvas } from './CellCanvas';
import { Play, RotateCcw, Save, AlertCircle, CheckCircle2, ArrowRightLeft, Thermometer, Droplets, Gauge } from 'lucide-react';

interface SimLabWorkbenchProps {
  onAddExperimentLog: (log: ExperimentRecord) => void;
}

export const SimLabWorkbench: React.FC<SimLabWorkbenchProps> = ({ onAddExperimentLog }) => {
  const [cellType, setCellType] = useState<CellType>('hewan');
  const [concentration, setConcentration] = useState<number>(0.9); // % NaCl
  const [temperature, setTemperature] = useState<number>(25); // °C
  const [soluteType] = useState<string>('NaCl');
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  // Live status from canvas
  const [currentVolume, setCurrentVolume] = useState<number>(100);
  const [solutionState, setSolutionState] = useState<SolutionType>('isotonik');
  const [statusName, setStatusName] = useState<string>('Normal / Bikonkaf');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleVolumeChange = (vol: number, state: SolutionType, name: string) => {
    setCurrentVolume(vol);
    setSolutionState(state);
    setStatusName(name);
  };

  const handleSaveToLkpd = () => {
    const newRecord: ExperimentRecord = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString('id-ID'),
      cellType,
      concentration,
      soluteType,
      temperature,
      solutionState,
      cellStatusName: statusName,
      volumePercent: currentVolume,
      observationNote: `Pada larutan ${concentration}% (${solutionState}), sel ${cellType} mengalami ${statusName} dengan volume ${currentVolume}%.`
    };

    onAddExperimentLog(newRecord);

    setToastMessage('Berhasil mencatat hasil eksperimen ke LKPD!');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleReset = () => {
    setConcentration(0.9);
    setTemperature(25);
    setCellType('hewan');
    setIsSimulating(true);
  };

  return (
    <div className="space-y-4">
      {/* Top Controls Header */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-indigo-400" />
            Laboratorium Simulasi Transpor Membran & Osmosis
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Ubah parameter konsentrasi larutan ekstraseluler dan suhu untuk mengamati pergerakan air & perubahan bentuk sel.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow ${
              isSimulating
                ? 'bg-amber-600 hover:bg-amber-500 text-white'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isSimulating ? 'Jeda' : 'Jalankan'}</span>
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            title="Reset Parameter ke Default (0.9% NaCl)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Control Panel (Left) + Interactive Visual Canvas (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Control Panel Sliders & Preset Buttons */}
        <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Panel Parameter Ekstraseluler</span>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded">
                REAL-TIME
              </span>
            </div>

            {/* 1. Cell Type Selection */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">1. Jenis Sel Spesimen:</label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900 rounded-lg border border-slate-700/80">
                <button
                  onClick={() => setCellType('hewan')}
                  className={`py-1.5 px-2 rounded text-xs font-bold transition-colors ${
                    cellType === 'hewan'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Sel Hewan (Eritrosit)
                </button>
                <button
                  onClick={() => setCellType('tumbuhan')}
                  className={`py-1.5 px-2 rounded text-xs font-bold transition-colors ${
                    cellType === 'tumbuhan'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Sel Tumbuhan (Daun)
                </button>
              </div>
            </div>

            {/* 2. Solute Concentration Slider & Quick Presets */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-indigo-400" />
                  2. Konsentrasi Larutan NaCl:
                </span>
                <span className="text-indigo-300 font-mono font-bold text-xs">{concentration.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="4.0"
                step="0.1"
                value={concentration}
                onChange={(e) => setConcentration(parseFloat(e.target.value))}
                className="w-full accent-indigo-500 h-2 bg-slate-900 rounded-lg cursor-pointer"
              />

              {/* Quick Tonisitas Preset Buttons */}
              <div className="grid grid-cols-3 gap-1.5 mt-2">
                <button
                  onClick={() => setConcentration(0.1)}
                  className={`py-1 px-2 rounded text-[11px] font-medium border transition-colors ${
                    concentration < 0.8
                      ? 'bg-indigo-600 text-white border-indigo-500 font-bold'
                      : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  Akuades (0.1%)
                </button>
                <button
                  onClick={() => setConcentration(0.9)}
                  className={`py-1 px-2 rounded text-[11px] font-medium border transition-colors ${
                    concentration >= 0.8 && concentration <= 1.1
                      ? 'bg-indigo-600 text-white border-indigo-500 font-bold'
                      : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  Fisiologis (0.9%)
                </button>
                <button
                  onClick={() => setConcentration(2.5)}
                  className={`py-1 px-2 rounded text-[11px] font-medium border transition-colors ${
                    concentration > 1.1
                      ? 'bg-indigo-600 text-white border-indigo-500 font-bold'
                      : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  Garam Pekat (2.5%)
                </button>
              </div>
            </div>

            {/* 3. Temperature Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-amber-400" />
                  3. Suhu Lingkungan (°C):
                </span>
                <span className="text-amber-400 font-mono font-bold text-xs">{temperature}°C</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="1"
                value={temperature}
                onChange={(e) => setTemperature(parseInt(e.target.value))}
                className="w-full accent-amber-500 h-2 bg-slate-900 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-slate-400 mt-1">Suhu mempengaruhi laju kinetik gerakan acak molekul pelarut.</p>
            </div>
          </div>

          {/* Action Button: Save Experiment Log to LKPD */}
          <div className="pt-3 border-t border-slate-700/80">
            <button
              onClick={handleSaveToLkpd}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-3 rounded-lg font-bold text-xs shadow transition-all active:scale-[0.99]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Catat Hasil Eksperimen ke LKPD</span>
            </button>

            {toastMessage && (
              <div className="mt-2 text-center text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-1.5 px-3 rounded animate-fade-in">
                {toastMessage}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Visual Simulation Canvas & Biological Analysis */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Canvas Component */}
          <CellCanvas
            cellType={cellType}
            concentration={concentration}
            temperature={temperature}
            soluteType={soluteType}
            isSimulating={isSimulating}
            onVolumeChange={handleVolumeChange}
          />

          {/* Live Analysis Feedback Box */}
          <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-700/80 mb-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-indigo-400" />
                Analisis Biologis Real-Time
              </h4>

              <span className={`text-[11px] px-2.5 py-0.5 rounded font-bold capitalize ${
                solutionState === 'hipotonik' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30' :
                solutionState === 'hipertonik' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}>
                {solutionState}
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>
                <strong>Kondisi Sel: </strong>
                <span className="text-white font-bold">{statusName}</span> (Volume Rata-rata: <span className="font-mono">{currentVolume}%</span>)
              </p>

              {solutionState === 'hipotonik' && (
                <div className="bg-sky-950/60 border border-sky-800/60 p-2.5 rounded-lg text-sky-200">
                  <p className="font-semibold text-sky-300 mb-0.5 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-sky-400" />
                    Penjelasan Fenomena Hipotonik:
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Konsentrasi air di luar sel lebih tinggi daripada cairan sitoplasma sel. Air berpindah masuk ke dalam sel melalui osmosis.
                    {cellType === 'hewan' ? (
                      ' Karena sel hewan tidak memiliki dinding sel kaku, tekanan hidrostatis berlebih menyebabkan membran meregang hingga LISIS / PECAH!'
                    ) : (
                      ' Pada sel tumbuhan, masuknya air ditahan oleh Dinding Sel yang kaku, menciptakan Tekanan Turgor ideal yang membuat tumbuhan berdiri segar dan tegak (TURGID).'
                    )}
                  </p>
                </div>
              )}

              {solutionState === 'hipertonik' && (
                <div className="bg-amber-950/60 border border-amber-800/60 p-2.5 rounded-lg text-amber-200">
                  <p className="font-semibold text-amber-300 mb-0.5 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                    Penjelasan Fenomena Hipertonik:
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Konsentrasi zat terlarut luar lebih pekat daripada dalam sel. Molekul air keluar dari sel menuju lingkungan hipertonik.
                    {cellType === 'hewan' ? (
                      ' Sel darah merah kehilangan cairan secara drastis, menyusut dan membentuk kerutan di permukaannya (KRENASI).'
                    ) : (
                      ' Vakuola sel tumbuhan mengkerut dan membran sel terlepas dari dinding selulosa yang kaku (PLASMOLISIS), menyebabkan tanaman menjadi layu permanen.'
                    )}
                  </p>
                </div>
              )}

              {solutionState === 'isotonik' && (
                <div className="bg-emerald-950/60 border border-emerald-800/60 p-2.5 rounded-lg text-emerald-200">
                  <p className="font-semibold text-emerald-300 mb-0.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Keseimbangan Dinamis Isotonik:
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Laju air masuk dan keluar sel berada dalam kondisi seimbang (Net Water Movement = 0). Ini adalah kondisi fisiologis seimbang ideal bagi sel hewan (seperti larutan cairan infus NaCl 0.9%).
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

