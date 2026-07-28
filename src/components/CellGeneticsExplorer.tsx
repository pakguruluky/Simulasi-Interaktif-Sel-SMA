import React, { useState } from 'react';
import { Dna, Play, RotateCcw, ArrowRight, Activity, Sparkles, CheckCircle2 } from 'lucide-react';

// DNA to Amino Acid Genetic Code Table
const GENETIC_CODE: Record<string, { aminoAcid: string; name: string }> = {
  'AUG': { aminoAcid: 'Met', name: 'Metionin (Start)' },
  'CCG': { aminoAcid: 'Pro', name: 'Proline' },
  'AAU': { aminoAcid: 'Asn', name: 'Asparaginas' },
  'UAA': { aminoAcid: 'STOP', name: 'Kodon Stop' },
  'UAG': { aminoAcid: 'STOP', name: 'Kodon Stop' },
  'UGA': { aminoAcid: 'STOP', name: 'Kodon Stop' },
  'GGC': { aminoAcid: 'Gly', name: 'Glisin' },
  'UUC': { aminoAcid: 'Phe', name: 'Fenilalanin' },
  'GAC': { aminoAcid: 'Asp', name: 'Asam Aspartat' },
  'AGC': { aminoAcid: 'Ser', name: 'Serin' },
};

export const CellGeneticsExplorer: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'sintesis' | 'pembelahan'>('sintesis');

  // --- SINTESIS PROTEIN STATE ---
  const [dnaSeq, setDnaSeq] = useState<string>('TACGGCTTAATT');
  const [transcriptionStep, setTranscriptionStep] = useState<number>(0); // 0: Start, 1: Transkripsi, 2: Translasi Selesai
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);

  // Derive mRNA
  const getMrna = (dna: string) => {
    return dna.toUpperCase().split('').map(basa => {
      switch (basa) {
        case 'T': return 'A';
        case 'A': return 'U';
        case 'C': return 'G';
        case 'G': return 'C';
        default: return 'N';
      }
    }).join('');
  };

  const mrnaSeq = getMrna(dnaSeq);

  // Get Codons & Amino Acids
  const getCodonsAndAminoAcids = (mrna: string) => {
    const triplets = mrna.match(/.{1,3}/g) || [];
    return triplets.map(triplet => {
      const info = GENETIC_CODE[triplet] || { aminoAcid: 'Val', name: 'Asam Amino' };
      return { codon: triplet, ...info };
    });
  };

  const translatedChain = getCodonsAndAminoAcids(mrnaSeq);

  const handleStartSynthesis = () => {
    setIsSynthesizing(true);
    setTranscriptionStep(1);
    setTimeout(() => {
      setTranscriptionStep(2);
      setIsSynthesizing(false);
    }, 1500);
  };

  const handleResetSynthesis = () => {
    setTranscriptionStep(0);
    setIsSynthesizing(false);
  };

  // --- PEMBELAHAN SEL STATE ---
  const [divisionMode, setDivisionMode] = useState<'mitosis' | 'meiosis'>('mitosis');
  const [stageIndex, setStageIndex] = useState<number>(0);

  const MITOSIS_STAGES = [
    {
      name: 'Interfase (Persiapan)',
      desc: 'Sel melakukan replikasi DNA di nukleus, menyintesis organel, dan tumbuh membesar sebelum memasuki fase M.',
      chromosomes: 'Diploid (2n) - Masa kromatin memadat'
    },
    {
      name: 'Profase',
      desc: 'Membran inti melebur, benang kromatin memadat menjadi kromosom ganda, dan sentrosom bergerak ke kutub berlawanan.',
      chromosomes: '2n kromosom dengan 2 kromatid saudara'
    },
    {
      name: 'Metafase',
      desc: 'Kromosom berjejer sejajar di sepanjang bidang ekuator (tengah sel) terikat oleh benang spindel sentromer.',
      chromosomes: 'Tersusun rapi di garis tengah sel'
    },
    {
      name: 'Anafase',
      desc: 'Kromatid saudara dipisahkan oleh benang spindel dan ditarik menuju kutub sel yang berlawanan.',
      chromosomes: 'Kromatid berpisah ke kutub utara & selatan'
    },
    {
      name: 'Telofase & Sitokinesis',
      desc: 'Membran inti terbentuk kembali mengelilingi kromosom di masing-masing kutub, dilanjutkan pembelahan sitoplasma (sitokinesis).',
      chromosomes: 'Menghasilkan 2 sel anakan identik (2n)'
    }
  ];

  const MEIOSIS_STAGES = [
    {
      name: 'Profase I (Crossing Over / Pindah Silang)',
      desc: 'Kromosom homolog berpasangan (tetrad). Terjadi perpindahan silang segmen DNA pada kiasma menghasilkan variasi genetik.',
      chromosomes: '2n homolog berpasangan (crossing over)'
    },
    {
      name: 'Metafase I & Anafase I',
      desc: 'Pasangan kromosom homolog berjejer di bidang ekuator dan dipisahkan menuju kutub berlawanan.',
      chromosomes: 'Kromosom homolog terpisah'
    },
    {
      name: 'Telofase I (Meiosis I Selesai)',
      desc: 'Terbentuk 2 sel anakan intermediat dengan jumlah kromosom setengah dari sel induk (haploid n).',
      chromosomes: '2 sel anakan haploid (n)'
    },
    {
      name: 'Meiosis II (Profase II - Anafase II)',
      desc: 'Pembelahan kedua mirip mitosis. Kromatid saudara dipisahkan tanpa replikasi DNA ulang.',
      chromosomes: 'Pemisahan kromatid saudara'
    },
    {
      name: 'Telofase II & Hasil Akhir Gamet',
      desc: 'Dihasilkan 4 sel anakan haploid (n) yang secara genetik berbeda, siap menjadi sel gamet (sperma / ovum).',
      chromosomes: '4 sel gamet haploid unik (n)'
    }
  ];

  const currentStages = divisionMode === 'mitosis' ? MITOSIS_STAGES : MEIOSIS_STAGES;
  const currentStage = currentStages[stageIndex] || currentStages[0];

  return (
    <div className="space-y-4">
      {/* Top Banner Navigation Toggle */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-3 shadow-md flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400">
            <Dna className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Ekspresi Genetik & Reproduksi Sel</h2>
            <p className="text-xs text-slate-400">Simulasi interaktif Sintesis Protein (Transkripsi-Translasi) dan Pembelahan Sel (Mitosis-Meiosis)</p>
          </div>
        </div>

        <div className="inline-flex p-1 bg-slate-900 rounded-lg border border-slate-700/80 shrink-0">
          <button
            onClick={() => setActiveSubTab('sintesis')}
            className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'sintesis' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Dna className="w-3.5 h-3.5" />
            <span>Sintesis Protein</span>
          </button>
          <button
            onClick={() => setActiveSubTab('pembelahan')}
            className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'pembelahan' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Pembelahan Sel (Mitosis/Meiosis)</span>
          </button>
        </div>
      </div>

      {/* --- SUBTAB 1: SINTESIS PROTEIN --- */}
      {activeSubTab === 'sintesis' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column: DNA Template & Process Controls */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md space-y-4">
            <div>
              <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                1. Masukkan Urutan DNA Template (Antisense)
              </h3>
              <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                Ketikkan triplet basa nitrogen DNA (A, T, C, G). Urutan default memuat Kodon Start dan Kodon Stop.
              </p>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={dnaSeq}
                  onChange={(e) => setDnaSeq(e.target.value.toUpperCase().replace(/[^ATCG]/g, '').slice(0, 18))}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-1.5 font-mono text-sm tracking-widest text-indigo-300 font-bold focus:outline-none focus:border-indigo-500 uppercase"
                  placeholder="TACGGCTTAATT"
                />
                <button
                  onClick={handleResetSynthesis}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700"
                  title="Reset"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Start Button */}
            <button
              onClick={handleStartSynthesis}
              disabled={isSynthesizing || dnaSeq.length < 3}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white py-2 rounded-lg font-bold text-xs shadow transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isSynthesizing ? 'Memproses Transkripsi & Translasi...' : 'Jalankan Simulasi Sintesis Protein'}</span>
            </button>

            {/* Quick Presets */}
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Contoh Urutan Genetik:</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => { setDnaSeq('TACGGCTTAATT'); handleResetSynthesis(); }}
                  className="px-2 py-1 bg-slate-900 border border-slate-700 hover:border-indigo-500 text-[11px] font-mono text-slate-300 rounded"
                >
                  TAC-GGC-TTA-ATT
                </button>
                <button
                  onClick={() => { setDnaSeq('TACCCGAAAUAA'); handleResetSynthesis(); }}
                  className="px-2 py-1 bg-slate-900 border border-slate-700 hover:border-indigo-500 text-[11px] font-mono text-slate-300 rounded"
                >
                  TAC-CCG-AAA-TAA
                </button>
              </div>
            </div>

            {/* Genetic Rules Box */}
            <div className="bg-slate-900 p-3 rounded border border-slate-700/80 text-xs text-slate-300 space-y-1">
              <span className="font-bold text-indigo-400 block text-[11px] uppercase">Pasangan Basa Transkripsi:</span>
              <div className="grid grid-cols-2 gap-1 text-[11px] font-mono">
                <div>DNA (A) → mRNA (U)</div>
                <div>DNA (T) → mRNA (A)</div>
                <div>DNA (C) → mRNA (G)</div>
                <div>DNA (G) → mRNA (C)</div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Process Visualizer */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md space-y-4">
            {/* Stage Indicator */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-700/80">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Visualisasi Tahapan Sintesis
              </span>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                transcriptionStep === 0 ? 'bg-slate-800 text-slate-400' :
                transcriptionStep === 1 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}>
                {transcriptionStep === 0 ? 'FASE SIAP' : transcriptionStep === 1 ? '1. TRANSKRIPSI (NUKLEUS)' : '2. TRANSLASI (RIBOSOM)'}
              </span>
            </div>

            {/* Step 1: Transkripsi (DNA -> mRNA) */}
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-700/80 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-300">Pita DNA Template (Nukleus):</span>
                <span className="font-mono text-indigo-300 font-bold">{dnaSeq}</span>
              </div>

              <div className="flex items-center justify-center my-1">
                <ArrowRight className="w-4 h-4 text-indigo-400 rotate-90 my-0.5" />
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-300">Hasil Transkripsi mRNA (RNA Duta):</span>
                <span className={`font-mono font-bold text-amber-400 ${transcriptionStep >= 1 ? 'opacity-100' : 'opacity-30'}`}>
                  {transcriptionStep >= 1 ? mrnaSeq : '...'}
                </span>
              </div>
            </div>

            {/* Step 2: Translasi (Kodon mRNA -> Polipeptida/Protein) */}
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-700/80 space-y-3">
              <span className="text-xs font-bold text-slate-200 block">
                Penerjemahan Kodon & Rantai Asam Amino (Ribosom):
              </span>

              {transcriptionStep < 2 ? (
                <p className="text-xs text-slate-500 italic text-center py-4">
                  Klik "Jalankan Simulasi" untuk menerjemahkan kodon ke asam amino...
                </p>
              ) : (
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {translatedChain.map((item, idx) => (
                      <div key={idx} className="bg-slate-950 p-2 rounded border border-slate-800 text-center flex-1 min-w-[70px]">
                        <span className="text-[10px] text-slate-400 block font-mono">Kodon {idx + 1}</span>
                        <span className="text-xs font-mono font-bold text-amber-400 block">{item.codon}</span>
                        <div className="mt-1 pt-1 border-t border-slate-800">
                          <span className={`text-xs font-bold px-1.5 py-0.5 rounded inline-block ${
                            item.aminoAcid === 'STOP' ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'
                          }`}>
                            {item.aminoAcid}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 p-2.5 bg-emerald-950/40 border border-emerald-500/30 rounded text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      <strong>Rantai Polipeptida Terbentuk:</strong> {translatedChain.map(c => c.aminoAcid).join(' - ')}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- SUBTAB 2: PEMBELAHAN SEL (MITOSIS vs MEIOSIS) --- */}
      {activeSubTab === 'pembelahan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column: Mode Toggle & Stage Navigator */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md space-y-4">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Pilih Tipe Pembelahan Sel:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setDivisionMode('mitosis'); setStageIndex(0); }}
                  className={`p-2.5 rounded-lg border text-xs font-bold text-center transition-colors ${
                    divisionMode === 'mitosis' ? 'bg-indigo-600 text-white border-indigo-500 shadow' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  Mitosis (Sel Somatis)
                </button>
                <button
                  onClick={() => { setDivisionMode('meiosis'); setStageIndex(0); }}
                  className={`p-2.5 rounded-lg border text-xs font-bold text-center transition-colors ${
                    divisionMode === 'meiosis' ? 'bg-indigo-600 text-white border-indigo-500 shadow' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  Meiosis (Sel Gamet)
                </button>
              </div>
            </div>

            {/* Stage List */}
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Tahapan Pembelahan:</span>
              <div className="space-y-1.5">
                {currentStages.map((st, idx) => (
                  <button
                    key={idx}
                    onClick={() => setStageIndex(idx)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between ${
                      stageIndex === idx ? 'bg-indigo-600 text-white shadow' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{idx + 1}. {st.name}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${stageIndex === idx ? 'text-white' : 'text-slate-500'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Stage Detail & Chromosome Diagram */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md space-y-4">
            <div className="border-b border-slate-700/80 pb-2 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-400" />
                {currentStage.name}
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold uppercase">
                {divisionMode}
              </span>
            </div>

            {/* Dynamic Stage Description */}
            <p className="text-xs text-slate-200 leading-relaxed bg-slate-900 p-3 rounded border border-slate-700/80">
              {currentStage.desc}
            </p>

            <div className="bg-slate-900 p-3 rounded border border-slate-700/80">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Status Materi Genetik / Kromosom:</span>
              <span className="text-xs font-mono font-bold text-amber-400">{currentStage.chromosomes}</span>
            </div>

            {/* Visual Vector Schematic of Cell Division */}
            <div className="w-full h-[180px] bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-center p-2 overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 400 160">
                {/* Outer Cell Membrane(s) */}
                {stageIndex < 4 ? (
                  <ellipse cx="200" cy="80" rx="140" ry="65" fill="rgba(99, 102, 241, 0.1)" stroke="#818cf8" strokeWidth="3" />
                ) : (
                  <g>
                    <ellipse cx="120" cy="80" rx="65" ry="55" fill="rgba(99, 102, 241, 0.1)" stroke="#818cf8" strokeWidth="3" />
                    <ellipse cx="280" cy="80" rx="65" ry="55" fill="rgba(99, 102, 241, 0.1)" stroke="#818cf8" strokeWidth="3" />
                  </g>
                )}

                {/* Chromosomes schematic rendering based on stage */}
                {stageIndex === 0 && (
                  <g>
                    <circle cx="200" cy="80" r="35" fill="none" stroke="#a855f7" strokeDasharray="4 4" strokeWidth="2" />
                    <path d="M 185 75 Q 195 85 205 70 M 190 90 Q 210 80 215 95" stroke="#f43f5e" strokeWidth="3" fill="none" />
                  </g>
                )}

                {stageIndex === 1 && (
                  <g>
                    <path d="M 190 60 L 210 100 M 210 60 L 190 100" stroke="#f43f5e" strokeWidth="4" />
                    <path d="M 200 60 L 200 100" stroke="#38bdf8" strokeWidth="4" />
                  </g>
                )}

                {stageIndex === 2 && (
                  <g>
                    <line x1="200" y1="20" x2="200" y2="140" stroke="#f59e0b" strokeDasharray="3 3" />
                    <path d="M 195 40 L 205 70 M 205 40 L 195 70" stroke="#f43f5e" strokeWidth="4" />
                    <path d="M 195 90 L 205 120 M 205 90 L 195 120" stroke="#38bdf8" strokeWidth="4" />
                  </g>
                )}

                {stageIndex === 3 && (
                  <g>
                    <path d="M 140 50 L 120 80 L 140 110" stroke="#f43f5e" strokeWidth="4" fill="none" />
                    <path d="M 260 50 L 280 80 L 260 110" stroke="#38bdf8" strokeWidth="4" fill="none" />
                  </g>
                )}

                {stageIndex === 4 && (
                  <g>
                    <circle cx="120" cy="80" r="20" fill="none" stroke="#a855f7" strokeWidth="2" />
                    <circle cx="280" cy="80" r="20" fill="none" stroke="#a855f7" strokeWidth="2" />
                  </g>
                )}
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
