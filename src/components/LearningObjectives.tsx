import React from 'react';
import { LEARNING_OBJECTIVES } from '../data/cellData';
import { Target, Award, CheckCircle2 } from 'lucide-react';

export const LearningObjectives: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Hero Intro Card */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md relative overflow-hidden">
        <div className="flex items-center gap-3 mb-1.5">
          <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Capaian Pembelajaran Biologi SMA</span>
            <h2 className="text-base font-bold text-white">Tujuan Pembelajaran & Indikator Pencapaian Kompetensi</h2>
          </div>
        </div>

        <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-3xl">
          Simulasi interaktif ini dirancang sesuai standar **Kurikulum Biologi SMA (Kelas XI)** untuk membekali peserta didik dengan pemahaman konseptual, analisis fenomena mikroskopis, serta keterampilan kerja ilmiah digital.
        </p>
      </div>

      {/* Objectives Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {LEARNING_OBJECTIVES.map((obj, idx) => (
          <div
            key={idx}
            className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-6 h-6 rounded bg-slate-900 border border-slate-700 text-indigo-400 flex items-center justify-center font-mono text-xs font-bold">
                  0{idx + 1}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>

              <h3 className="text-sm font-bold text-white mb-1.5">{obj.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{obj.desc}</p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-between text-[10px] text-slate-400">
              <span>Target Asesmen</span>
              <span className="text-indigo-400 font-semibold">Tingkat SMA/MA</span>
            </div>
          </div>
        ))}
      </div>

      {/* Curriculum Context Card */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 flex items-start gap-3 text-xs text-slate-300">
        <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-white text-xs">Penerapan Profil Pelajar Pancasila & Literasi Sains</h4>
          <p className="mt-0.5 leading-relaxed text-slate-400 text-xs">
            Melalui simulasi ini, murid dilatih untuk berfikir kritis (*Critical Thinking*), bernalar kritis dalam menganalisis data variabel terikat, serta mandiri dalam menyusun laporan LKPD digital.
          </p>
        </div>
      </div>
    </div>
  );
};

