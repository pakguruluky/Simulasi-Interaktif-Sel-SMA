import React, { useState } from 'react';
import { StudentInfo, ExperimentRecord, CellType } from './types';
import { LearningObjectives } from './components/LearningObjectives';
import { TheorySection } from './components/TheorySection';
import { SimLabWorkbench } from './components/SimLabWorkbench';
import { OrganelleExplorer } from './components/OrganelleExplorer';
import { CellGeneticsExplorer } from './components/CellGeneticsExplorer';
import { LkpdDigital } from './components/LkpdDigital';
import { ReferencesSection } from './components/ReferencesSection';
import { Target, BookOpen, FlaskConical, FileSpreadsheet, Dna, Sparkles, User } from 'lucide-react';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'tujuan' | 'materi' | 'simulasi' | 'organel' | 'genetika' | 'lkpd'>('simulasi');
  const [cellType, setCellType] = useState<CellType>('hewan');

  // Student Identity State
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({
    fullName: '',
    studentClass: '',
    absentNumber: '',
    schoolName: '',
    date: new Date().toLocaleDateString('id-ID')
  });

  // Log of experiments performed in simulation
  const [experimentLogs, setExperimentLogs] = useState<ExperimentRecord[]>(() => {
    // Initial sample experiment log for clear demonstration
    return [
      {
        id: 'sample-1',
        timestamp: new Date().toLocaleTimeString('id-ID'),
        cellType: 'hewan',
        concentration: 0.1,
        soluteType: 'NaCl',
        temperature: 25,
        solutionState: 'hipotonik',
        cellStatusName: 'Lisis / Pecah',
        volumePercent: 165,
        observationNote: 'Sel darah merah dimasukkan ke dalam akuades (hipotonik 0.1%), air masuk berlebih menyebabkan sel membengkak dan pecah (lisis).'
      }
    ];
  });

  const handleAddExperimentLog = (newLog: ExperimentRecord) => {
    setExperimentLogs(prev => [newLog, ...prev]);
  };

  const handleDeleteLog = (id: string) => {
    setExperimentLogs(prev => prev.filter(l => l.id !== id));
  };

  const handleClearLogs = () => {
    setExperimentLogs([]);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* HEADER / NAVIGATION BAR (High Density Theme) */}
      <header className="no-print bg-[#1e293b] border-b border-slate-700 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo & App Branding */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-indigo-500/20">
              Σ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-white">BioSim: Dinamika Struktur & Transpor Sel</h1>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Biologi Kelas XI SMA
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Laboratorium Transpor Membran, Organel & LKPD Digital</p>
            </div>
          </div>

          {/* Right Header Status & User Badge */}
          <div className="flex items-center gap-3">
            {studentInfo.fullName && (
              <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-300">
                <User className="w-3.5 h-3.5 text-indigo-400" />
                <span className="font-semibold text-slate-100">{studentInfo.fullName}</span>
                <span className="text-slate-500">({studentInfo.studentClass || 'SMA'})</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800/80 border border-slate-700 rounded text-[11px] text-slate-300">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="font-mono text-slate-300">Sistem Online</span>
            </div>
          </div>
        </div>

        {/* Dense Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-700/80 flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setActiveTab('simulasi')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'simulasi'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Laboratorium Transpor Membran</span>
          </button>

          <button
            onClick={() => setActiveTab('organel')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'organel'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Eksplorasi Organel & Energi</span>
          </button>

          <button
            onClick={() => setActiveTab('genetika')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'genetika'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Dna className="w-3.5 h-3.5" />
            <span>Sintesis Protein & Pembelahan Sel</span>
          </button>

          <button
            onClick={() => setActiveTab('lkpd')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap relative ${
              activeTab === 'lkpd'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>LKPD Digital & Cetak</span>
            {experimentLogs.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-emerald-500 text-slate-950 font-mono text-[10px] font-bold flex items-center justify-center">
                {experimentLogs.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('tujuan')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'tujuan'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Tujuan Pembelajaran</span>
          </button>

          <button
            onClick={() => setActiveTab('materi')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'materi'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Materi Pembelajaran</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-6">
        {activeTab === 'simulasi' && (
          <SimLabWorkbench onAddExperimentLog={handleAddExperimentLog} />
        )}

        {activeTab === 'organel' && (
          <OrganelleExplorer cellType={cellType} onCellTypeChange={setCellType} />
        )}

        {activeTab === 'genetika' && (
          <CellGeneticsExplorer />
        )}

        {activeTab === 'lkpd' && (
          <LkpdDigital
            studentInfo={studentInfo}
            onStudentInfoChange={setStudentInfo}
            experimentLogs={experimentLogs}
            onDeleteLog={handleDeleteLog}
            onClearLogs={handleClearLogs}
            onAddManualLog={handleAddExperimentLog}
          />
        )}

        {activeTab === 'tujuan' && <LearningObjectives />}

        {activeTab === 'materi' && <TheorySection />}

        {/* References Section */}
        <section className="no-print">
          <ReferencesSection />
        </section>
      </main>

      {/* FOOTER (Strict requirement: @Copyright by. Pak GuruAI.) */}
      <footer className="no-print bg-[#1e293b] border-t border-slate-700 px-6 py-3 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400 mt-auto">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            <span className="text-[10px] text-slate-400">Modul Simulasi Biologi Digital</span>
          </div>
          <span className="text-[10px] text-slate-500">Versi 2.4.0-prod</span>
        </div>
        <p className="text-[11px] font-medium text-slate-400">
          @Copyright by. Pak GuruAI.
        </p>
      </footer>
    </div>
  );
}
