import React from 'react';
import { REFERENCES } from '../data/cellData';
import { Bookmark, ExternalLink } from 'lucide-react';

export const ReferencesSection: React.FC = () => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
        <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
          <Bookmark className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-100">Daftar Pustaka & Referensi Sumber Belajar</h3>
          <p className="text-xs text-slate-400">Rujukan standar kurikulum Biologi SMA dan literatur ilmiah internasional</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {REFERENCES.map((ref, idx) => (
          <div
            key={idx}
            className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between text-xs space-y-2 hover:border-slate-700 transition-all"
          >
            <div>
              <h4 className="font-bold text-slate-200 text-sm flex items-start justify-between gap-2">
                <span>{ref.title}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-cyan-400 border border-slate-800 rounded">
                  {ref.year}
                </span>
              </h4>
              <p className="text-slate-400 mt-1 italic">{ref.author}</p>
              <p className="text-slate-500 text-[11px] mt-0.5">{ref.publisher}</p>
            </div>

            <div className="pt-2 border-t border-slate-900 text-[11px] text-cyan-400/90 flex items-center gap-1">
              <ExternalLink className="w-3 h-3 shrink-0" />
              <span>{ref.relevance}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
