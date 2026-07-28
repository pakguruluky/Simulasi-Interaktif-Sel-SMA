import React, { useState } from 'react';
import { ExperimentRecord, StudentInfo } from '../types';
import { QUIZ_QUESTIONS } from '../data/cellData';
import { Printer, UserCheck, Trash2, Plus, Sparkles, CheckCircle, AlertCircle, FileSpreadsheet, Send } from 'lucide-react';

interface LkpdDigitalProps {
  studentInfo: StudentInfo;
  onStudentInfoChange: (info: StudentInfo) => void;
  experimentLogs: ExperimentRecord[];
  onDeleteLog: (id: string) => void;
  onClearLogs: () => void;
  onAddManualLog: (log: ExperimentRecord) => void;
}

export const LkpdDigital: React.FC<LkpdDigitalProps> = ({
  studentInfo,
  onStudentInfoChange,
  experimentLogs,
  onDeleteLog,
  onClearLogs,
  onAddManualLog
}) => {
  // Essay Answers State
  const [essayAnswers, setEssayAnswers] = useState<{ [key: string]: string }>({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: ''
  });

  // Quiz State
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: number }>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);

  const handleInputChange = (field: keyof StudentInfo, value: string) => {
    onStudentInfoChange({
      ...studentInfo,
      [field]: value
    });
  };

  const handleEssayChange = (qKey: string, val: string) => {
    setEssayAnswers(prev => ({ ...prev, [qKey]: val }));
  };

  const handleOptionSelect = (questionId: number, optionIndex: number) => {
    if (isQuizSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    QUIZ_QUESTIONS.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });
    return Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Print Trigger */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-3 no-print">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
            Lembar Kerja Peserta Didik (LKPD) Digital
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Lengkapi identitas, catat data pengamatan laboratorium, dan jawab pertanyaan reflektif sebelum mengunduh PDF/mencetak.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-bold text-xs shadow transition-all active:scale-[0.98] shrink-0"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak LKPD (PDF)</span>
        </button>
      </div>

      {/* PRINTABLE DOCUMENT WRAPPER */}
      <div id="printable-lkpd" className="bg-[#1e293b] border border-slate-700 rounded-xl p-5 md:p-6 shadow-md text-slate-200">
        {/* Printable Header (Visible in print or preview) */}
        <div className="border-b-2 border-indigo-500 pb-4 mb-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold text-indigo-400 tracking-wider uppercase">Laporan Praktikum Biologi SMA</span>
            <h1 className="text-xl font-bold text-white mt-0.5 print:text-black">
              LKPD SIMULASI INTERAKTIF SEL & TRANSPOR MEMBRAN
            </h1>
            <p className="text-xs text-slate-400 mt-0.5 print:text-slate-600">
              Mata Pelajaran: Biologi Kelas XI SMA | Kurikulum Merdeka
            </p>
          </div>
          <div className="text-right text-xs text-slate-400 print:text-slate-700">
            <p>Tanggal Cetak: {studentInfo.date || new Date().toLocaleDateString('id-ID')}</p>
            <p className="font-semibold text-slate-300 print:text-slate-900 mt-0.5">Guru Pembimbing: Pak GuruAI</p>
          </div>
        </div>

        {/* 1. IDENTITAS SISWA */}
        <div className="bg-slate-900 border border-slate-700/80 rounded-lg p-4 mb-6 print:bg-slate-100 print:border-slate-300 print:text-black">
          <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3 flex items-center gap-2 print:text-indigo-800">
            <UserCheck className="w-4 h-4" />
            I. Identitas Peserta Didik
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1 print:text-slate-700">
                Nama Lengkap:
              </label>
              <input
                type="text"
                value={studentInfo.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                placeholder="Contoh: Ahmad Rizky"
                className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1 print:text-slate-700">
                Kelas:
              </label>
              <input
                type="text"
                value={studentInfo.studentClass}
                onChange={(e) => handleInputChange('studentClass', e.target.value)}
                placeholder="Contoh: XI MIPA 1"
                className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1 print:text-slate-700">
                Nomor Absen:
              </label>
              <input
                type="text"
                value={studentInfo.absentNumber}
                onChange={(e) => handleInputChange('absentNumber', e.target.value)}
                placeholder="Contoh: 04"
                className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1 print:text-slate-700">
                Nama Sekolah:
              </label>
              <input
                type="text"
                value={studentInfo.schoolName}
                onChange={(e) => handleInputChange('schoolName', e.target.value)}
                placeholder="Contoh: SMAN 1 Jakarta"
                className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>
          </div>
        </div>

        {/* 2. TABEL HASIL PENGAMATAN SIMULASI */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2 print:text-indigo-800">
              <FileSpreadsheet className="w-4 h-4" />
              II. Tabel Data Pengamatan Eksperimen Simulasi
            </h3>

            {experimentLogs.length > 0 && (
              <button
                onClick={onClearLogs}
                className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 no-print"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus Semua Log
              </button>
            )}
          </div>

          {experimentLogs.length === 0 ? (
            <div className="bg-slate-900 border border-slate-700/80 rounded-lg p-5 text-center text-slate-400 text-xs print:bg-slate-100 print:border-slate-300 print:text-slate-700">
              <p>Belum ada data eksperimen yang dicatat.</p>
              <p className="text-[11px] text-slate-500 mt-1 no-print">
                Buka tab <strong className="text-indigo-400">"Laboratorium Simulasi"</strong> dan klik tombol <strong className="text-emerald-400">"Catat Hasil Eksperimen ke LKPD"</strong> untuk menyimpan otomatis data percobaan Anda!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-700/80 print:border-slate-300">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 border-b border-slate-700/80 print:bg-slate-200 print:text-black print:border-slate-400">
                    <th className="p-2.5">No</th>
                    <th className="p-2.5">Jenis Sel</th>
                    <th className="p-2.5">Konsentrasi Larutan</th>
                    <th className="p-2.5">Suhu (°C)</th>
                    <th className="p-2.5">Kondisi Tonisitas</th>
                    <th className="p-2.5">Respons Fisiologis / Status Sel</th>
                    <th className="p-2.5">Volume Sel (%)</th>
                    <th className="p-2.5 no-print">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 print:divide-slate-300 text-slate-200 print:text-black">
                  {experimentLogs.map((log, index) => (
                    <tr key={log.id} className="hover:bg-slate-800/40 print:hover:bg-transparent">
                      <td className="p-2.5 font-mono font-bold text-slate-400 print:text-black">{index + 1}</td>
                      <td className="p-2.5 font-medium capitalize">{log.cellType === 'hewan' ? 'Sel Hewan' : 'Sel Tumbuhan'}</td>
                      <td className="p-2.5 font-mono text-indigo-300 print:text-black font-semibold">{log.concentration}% NaCl</td>
                      <td className="p-2.5 font-mono">{log.temperature}°C</td>
                      <td className="p-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${
                          log.solutionState === 'hipotonik' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30 print:border-none print:text-black' :
                          log.solutionState === 'hipertonik' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 print:border-none print:text-black' :
                          'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 print:border-none print:text-black'
                        }`}>
                          {log.solutionState}
                        </span>
                      </td>
                      <td className="p-2.5 font-medium">{log.cellStatusName}</td>
                      <td className="p-2.5 font-mono font-bold">{log.volumePercent}%</td>
                      <td className="p-2.5 no-print">
                        <button
                          onClick={() => onDeleteLog(log.id)}
                          className="text-slate-500 hover:text-rose-400 p-1"
                          title="Hapus baris"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 3. PERTANYAAN ANALISIS KONSEP & REFLEKSI */}
        <div className="mb-6 space-y-4">
          <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2 print:text-indigo-800">
            <Sparkles className="w-4 h-4" />
            III. Pertanyaan Analisis Kritis & Refleksi LKPD
          </h3>

          <div className="space-y-3">
            {/* Question 1 */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-lg p-3.5 print:bg-white print:border-slate-300">
              <label className="block text-xs font-bold text-slate-200 mb-1.5 print:text-black leading-relaxed">
                1. Jelaskan mengapa sel darah merah (sel hewan) mengalami lisis/pecah ketika dimasukkan ke dalam air murni (hipotonik), sedangkan sel tumbuhan menjadi turgid tanpa mengalami lisis!
              </label>
              <textarea
                rows={3}
                value={essayAnswers.q1}
                onChange={(e) => handleEssayChange('q1', e.target.value)}
                placeholder="Tuliskan jawaban Anda di sini secara rinci..."
                className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>

            {/* Question 2 */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-lg p-3.5 print:bg-white print:border-slate-300">
              <label className="block text-xs font-bold text-slate-200 mb-1.5 print:text-black leading-relaxed">
                2. Apa yang dimaksud dengan fenomena Plasmolisis pada sel tumbuhan? Bagaimanakah pergerakan molekul air saat kondisi tersebut terjadi?
              </label>
              <textarea
                rows={3}
                value={essayAnswers.q2}
                onChange={(e) => handleEssayChange('q2', e.target.value)}
                placeholder="Tuliskan jawaban Anda di sini secara rinci..."
                className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>

            {/* Question 3 */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-lg p-3.5 print:bg-white print:border-slate-300">
              <label className="block text-xs font-bold text-slate-200 mb-1.5 print:text-black leading-relaxed">
                3. Mengapa tanaman pangan yang disiram dengan air bergaram pekat (hipertonik) dapat layu dan mati? Hubungkan dengan hasil pengamatan simulasi Anda!
              </label>
              <textarea
                rows={3}
                value={essayAnswers.q3}
                onChange={(e) => handleEssayChange('q3', e.target.value)}
                placeholder="Tuliskan jawaban Anda di sini secara rinci..."
                className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>

            {/* Question 4 */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-lg p-3.5 print:bg-white print:border-slate-300">
              <label className="block text-xs font-bold text-slate-200 mb-1.5 print:text-black leading-relaxed">
                4. Sebutkan 3 perbedaan struktural mendasar antara sel Prokariotik (bakteri) dan sel Eukariotik (hewan/tumbuhan)! Mengapa sel prokariotik dapat tetap melakukan sintesis protein?
              </label>
              <textarea
                rows={3}
                value={essayAnswers.q4}
                onChange={(e) => handleEssayChange('q4', e.target.value)}
                placeholder="Tuliskan jawaban Anda di sini secara rinci..."
                className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>

            {/* Question 5 */}
            <div className="bg-slate-900 border border-slate-700/80 rounded-lg p-3.5 print:bg-white print:border-slate-300">
              <label className="block text-xs font-bold text-slate-200 mb-1.5 print:text-black leading-relaxed">
                5. Jelaskan perbedaan antara pembelahan Mitosis dan Meiosis ditinjau dari: (a) jenis sel tempat terjadinya, (b) jumlah sel anakan & set kromosom, dan (c) terjadinya peristiwa crossing-over!
              </label>
              <textarea
                rows={3}
                value={essayAnswers.q5}
                onChange={(e) => handleEssayChange('q5', e.target.value)}
                placeholder="Tuliskan jawaban Anda di sini secara rinci..."
                className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 print:bg-white print:border-slate-400 print:text-black"
              />
            </div>
          </div>
        </div>

        {/* 4. EVALUASI MANDIRI (QUIZ INTERAKTIF) */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2 print:text-indigo-800">
              <CheckCircle className="w-4 h-4" />
              IV. Evaluasi Pemahaman Mandiri (Kuis Biologi Sel)
            </h3>

            {isQuizSubmitted && (
              <span className="text-xs font-mono font-bold px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded print:text-black">
                Skor Kuis: {calculateScore()} / 100
              </span>
            )}
          </div>

          <div className="space-y-3">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const selectedOpt = userAnswers[q.id];
              return (
                <div key={q.id} className="bg-slate-900 border border-slate-700/80 rounded-lg p-3.5 print:bg-white print:border-slate-300">
                  <p className="text-xs font-bold text-slate-200 mb-2.5 print:text-black leading-relaxed">
                    {idx + 1}. {q.question}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selectedOpt === optIdx;
                      const isCorrect = optIdx === q.correctAnswer;
                      let btnStyle = 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700';

                      if (isQuizSubmitted) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-bold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-500/20 text-rose-300 border-rose-500/50';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50 font-bold';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isQuizSubmitted}
                          onClick={() => handleOptionSelect(q.id, optIdx)}
                          className={`text-left p-2 rounded border text-xs transition-colors ${btnStyle} print:bg-white print:border-slate-300 print:text-black`}
                        >
                          <span className="font-mono mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isQuizSubmitted && (
                    <div className="mt-2 text-xs bg-slate-950 p-2 rounded border border-slate-800 text-slate-300 print:bg-slate-100 print:text-black">
                      <span className="font-bold text-indigo-400 print:text-black">Pembahasan: </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!isQuizSubmitted && (
            <div className="mt-3 flex justify-end no-print">
              <button
                onClick={() => setIsQuizSubmitted(true)}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-xs transition-colors shadow"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Jawab Kuis & Hitung Skor
              </button>
            </div>
          )}
        </div>

        {/* PRINTABLE SIGNATURE BLOCK */}
        <div className="hidden print:grid grid-cols-2 gap-8 pt-8 border-t border-slate-400 text-center text-xs text-black">
          <div>
            <p>Siswa Praktikan,</p>
            <div className="h-16" />
            <p className="font-bold underline">{studentInfo.fullName || '(_________________)'}</p>
            <p className="text-[10px] text-slate-600">NISN / Absen: {studentInfo.absentNumber || '-'}</p>
          </div>
          <div>
            <p>Guru Pembimbing Biologi,</p>
            <div className="h-16" />
            <p className="font-bold underline">Pak GuruAI</p>
            <p className="text-[10px] text-slate-600">NIP. 19850720 201101 1 008</p>
          </div>
        </div>
      </div>
    </div>
  );
};
