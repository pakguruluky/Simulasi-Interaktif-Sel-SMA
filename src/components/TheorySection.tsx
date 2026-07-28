import React, { useState } from 'react';
import { BIOLOGY_MATERIALS } from '../data/cellData';
import { BookOpen, ArrowRight, CheckCircle } from 'lucide-react';

export const TheorySection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(BIOLOGY_MATERIALS[0].id);

  const activeMaterial = BIOLOGY_MATERIALS.find(m => m.id === activeTabId) || BIOLOGY_MATERIALS[0];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md flex items-center gap-3">
        <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Materi Pembelajaran Konseptual Biologi Sel</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Ringkasan teori komprehensif sebagai acuan dasar sebelum dan saat melakukan simulasi praktikum digital.
          </p>
        </div>
      </div>

      {/* Main Material Tabs & Content Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Material Navigation List */}
        <div className="lg:col-span-4 bg-[#1e293b] border border-slate-700 rounded-xl p-3 shadow-md space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 block mb-2">
            Daftar Modul Teori:
          </span>

          {BIOLOGY_MATERIALS.map((mat) => {
            const isActive = mat.id === activeTabId;
            return (
              <button
                key={mat.id}
                onClick={() => setActiveTabId(mat.id)}
                className={`w-full text-left p-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800 border border-transparent'
                }`}
              >
                <span className="line-clamp-2">{mat.title}</span>
                <ArrowRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${isActive ? 'translate-x-1 text-white' : 'text-slate-500'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Column: Active Material Detailed Content */}
        <div className="lg:col-span-8 bg-[#1e293b] border border-slate-700 rounded-xl p-5 shadow-md leading-relaxed">
          <h3 className="text-sm font-bold text-indigo-400 border-b border-slate-700/80 pb-2.5 mb-3">
            {activeMaterial.title}
          </h3>

          <div className="prose prose-invert max-w-none text-xs text-slate-200 space-y-3 whitespace-pre-line">
            {activeMaterial.content}
          </div>

          {/* Quick Quiz Check Tip */}
          <div className="mt-6 pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-400">
            <span>Sudah memahami materi ini?</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              Siap untuk Simulasi Lab!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

