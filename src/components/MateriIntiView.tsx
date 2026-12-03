import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  Lightbulb,
  Play,
  Printer,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { MATERI_INTI_LIST, MATERI_INTI_MAP } from '../content/materiInti.ts';
import { SUBJECTS, SUBJECT_MAP } from '../content/subjects.ts';
import type { SubjectId } from '../types.ts';
import {
  downloadCompletePrintModule,
  downloadSingleSubjectPrintModule,
  printModuleDirectly,
  SUBJECT_SAS_MAPPING,
} from '../utils/printModuleGenerator.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';

interface MateriIntiViewProps {
  selectedSubjectId: SubjectId;
  onSelectSubject: (id: SubjectId) => void;
  onPracticeSubject: (id: SubjectId) => void;
}

export const MateriIntiView: React.FC<MateriIntiViewProps> = ({
  selectedSubjectId,
  onSelectSubject,
  onPracticeSubject,
}) => {
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const subject = SUBJECT_MAP[selectedSubjectId] || SUBJECTS[0];
  const guide = MATERI_INTI_MAP[subject.id];
  const sasMapping = SUBJECT_SAS_MAPPING[subject.id];

  useEffect(() => {
    soundEngine.setCurrentContext(
      `Materi Inti Wajib Paham mata pelajaran ${subject.name}. ${guide.overview}. Tersedia menu print out dokumen materi siap cetak maksimal dua halaman per mapel.`,
      subject.speechLang,
      false
    );
  }, [subject.id, subject.name, subject.speechLang, guide.overview]);

  const speakChapter = (
    chapterTitle: string,
    summary: string,
    keys: string[],
    rules: string[],
    tip: string
  ) => {
    soundEngine.playBlockClick();
    const fullText = [
      chapterTitle,
      summary,
      'Konsep kunci: ' + keys.join('. '),
      'Aturan penting: ' + rules.join('. '),
      'Cara berpikir cepat: ' + tip,
    ].join('. ');
    soundEngine.speak(fullText, subject.speechLang);
  };

  const handleDownloadAll = () => {
    soundEngine.playBlockClick();
    downloadCompletePrintModule(MATERI_INTI_LIST, SUBJECTS);
    setDownloadNotice(
      `✅ 1 File Modul Lengkap (${SUBJECTS.length} Mapel, Maks 2 Halaman per Mapel) berhasil diunduh!`
    );
    setTimeout(() => setDownloadNotice(null), 4000);
  };

  const handleDownloadSingle = () => {
    soundEngine.playBlockClick();
    downloadSingleSubjectPrintModule(guide, subject);
    setDownloadNotice(
      `✅ Modul 2 Halaman untuk ${subject.name} berhasil diunduh!`
    );
    setTimeout(() => setDownloadNotice(null), 4000);
  };

  const handleDirectPrintAll = () => {
    soundEngine.playBlockClick();
    printModuleDirectly(MATERI_INTI_LIST, SUBJECTS);
  };

  const handleDirectPrintSingle = () => {
    soundEngine.playBlockClick();
    printModuleDirectly(MATERI_INTI_LIST, SUBJECTS, subject.id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Toast Notification */}
      {downloadNotice && (
        <div className="bg-[#ECFDF5] border-3 border-[#1F9D55] p-3 text-xs sm:text-sm font-bold text-[#14532D] flex items-center justify-between shadow-md animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#1F9D55] shrink-0" />
            <span>{downloadNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setDownloadNotice(null)}
            className="text-[#14532D] hover:opacity-75"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header + Actions */}
      <div className="mc-card bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-pixel text-xs bg-[#D1FAE5] text-[#065F46] px-2 py-0.5 border border-[#10B981]">
                Kurikulum Merdeka Kemendikbudristek
              </span>
              <span className="text-xs font-bold text-[#4A5248]">
                Fase A · Kelas 2 SD Sidoarjo
              </span>
            </div>
            <h1 className="font-pixel text-xl sm:text-2xl text-[#1E241E]">
              Materi Inti Wajib Paham &amp; Modul Cetak SAS
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5248] mt-0.5">
              Rangkuman standar tinggi dari buku paket resmi Kemendikbud, modul pendamping guru, dan terintegrasi penuh dengan 30 butir soal ujian.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                setShowPrintModal(true);
              }}
              className="mc-btn mc-btn-diamond px-4 py-2.5 text-xs sm:text-sm flex items-center gap-2 shrink-0"
              title="Print Out Modul Materi (1 File Terdownload)"
            >
              <Printer className="w-4 h-4 text-white" />
              <span>Print Out Materi (1 File)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onPracticeSubject(subject.id);
              }}
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-xs sm:text-sm flex items-center gap-2 shrink-0"
            >
              <Play className="w-4 h-4" />
              <span>Uji Pemahaman 30 Soal</span>
            </button>
          </div>
        </div>

        {/* Subject Selector Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t-2 border-[#E5DEC9]">
          {SUBJECTS.map((s) => {
            const active = s.id === subject.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  soundEngine.playBlockClick();
                  onSelectSubject(s.id);
                }}
                className={`mc-btn px-3 py-1.5 text-xs whitespace-nowrap shrink-0 ${
                  active ? 'mc-btn-diamond' : 'mc-btn-stone'
                }`}
              >
                {s.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subject Overview Card */}
      <div className="mc-card-oak p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="font-pixel text-base sm:text-lg text-[#1E241E]">{subject.name}</h2>
            {sasMapping && (
              <span className="text-[11px] font-bold bg-[#FAF7F0] text-[#14532D] px-2 py-0.5 border border-[#3B4239]">
                {sasMapping.curriculumCode}
              </span>
            )}
          </div>
          <p className="text-sm text-[#4A3219] leading-relaxed">{guide.overview}</p>
          {guide.cpFaseA && (
            <div className="mt-2 bg-[#FAF7F0] border-l-4 border-[#14532D] px-3 py-2 text-xs text-[#1E241E] leading-relaxed">
              <strong className="text-[#14532D]">Acuan Resmi CP Fase A:</strong>{' '}
              {guide.cpFaseA.replace(/^CP(?:\s*&\s*ATP[^:]*|\s*Fase\s*A)?:\s*/i, '')}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownloadSingle}
            className="mc-btn mc-btn-stone px-3 py-2 text-xs flex items-center gap-1.5"
            title="Unduh 2 Halaman Mapel Ini Saja"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh (2 Hal)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              soundEngine.speak(
                `Ringkasan materi ${subject.name}. ${guide.overview}`,
                subject.speechLang
              );
            }}
            className="mc-btn mc-btn-oak px-3 py-2 text-xs flex items-center gap-1.5"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Bacakan Ringkasan</span>
          </button>
        </div>
      </div>

      {/* Structured SAS 30-Question Integration & Cheat-Sheet Section */}
      {sasMapping && (
        <div className="mc-card bg-white p-5 sm:p-6 space-y-4 border-3 border-[#2D332B]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#D6D2C8] pb-3">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#14532D] shrink-0" />
              <div>
                <h3 className="font-pixel text-sm sm:text-base text-[#1E241E]">
                  PEMETAAN LENGKAP &amp; INTEGRASI 30 SOAL SAS ({subject.name})
                </h3>
                <p className="text-xs text-[#4A5248]">
                  Tabel rangkuman konsep baku untuk mempermudah siswa mengerjakan 30 butir soal simulasi SAS di sekolah.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDirectPrintSingle}
                className="mc-btn mc-btn-emerald px-3 py-1.5 text-xs flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak 2 Halaman Mapel Ini</span>
              </button>
            </div>
          </div>

          {/* Table 1: Soal No. 1-15 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#14532D]">
              <span>📋</span>
              <h4>{sasMapping.page1TableTitle}</h4>
            </div>
            <div className="overflow-x-auto border-2 border-[#2D332B]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#2D332B] text-white">
                    <th className="p-2.5 w-[14%] font-bold">{sasMapping.page1Headers[0]}</th>
                    <th className="p-2.5 w-[28%] font-bold">{sasMapping.page1Headers[1]}</th>
                    <th className="p-2.5 font-bold">{sasMapping.page1Headers[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DEC9]">
                  {sasMapping.page1Rows.map((r, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#FAF7F0]'}>
                      <td className="p-2 font-bold text-[#14532D] align-top text-center">{r[0]}</td>
                      <td className="p-2 font-bold text-[#1E241E] align-top">{r[1]}</td>
                      <td className="p-2 text-[#2D332B] leading-relaxed align-top">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Soal No. 16-30 */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7]">
              <span>📋</span>
              <h4>{sasMapping.page2TableTitle}</h4>
            </div>
            <div className="overflow-x-auto border-2 border-[#2D332B]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#1E293B] text-white">
                    <th className="p-2.5 w-[14%] font-bold">{sasMapping.page2Headers[0]}</th>
                    <th className="p-2.5 w-[28%] font-bold">{sasMapping.page2Headers[1]}</th>
                    <th className="p-2.5 font-bold">{sasMapping.page2Headers[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DEC9]">
                  {sasMapping.page2Rows.map((r, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#F0F9FF]'}>
                      <td className="p-2 font-bold text-[#0284C7] align-top text-center">{r[0]}</td>
                      <td className="p-2 font-bold text-[#1E241E] align-top">{r[1]}</td>
                      <td className="p-2 text-[#2D332B] leading-relaxed align-top">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Thinking Tips (Pola Pikir Cepat) */}
          <div className="bg-[#FFFBEB] border-2 border-[#F59E0B] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#92400E]">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <span>POLA CARA BERPIKIR CEPAT &amp; TRIK LOLOS SAS NILAI 100:</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#78350F] leading-relaxed">
              {sasMapping.essentialMnemonics.map((m, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="font-bold text-[#D97706]">•</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Chapters Detailed Study Guides */}
      <div className="space-y-5">
        {guide.chapters.map((chap) => (
          <section key={chap.id} className="mc-card bg-white overflow-hidden">
            <div className="px-5 py-4 bg-[#EAE7DF] border-b-3 border-[#3B4239] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#0284C7] shrink-0" />
                <h3 className="font-pixel text-sm sm:text-base text-[#1E241E]">{chap.title}</h3>
              </div>

              <button
                type="button"
                onClick={() =>
                  speakChapter(
                    chap.title,
                    chap.summary,
                    chap.keyConcepts,
                    chap.rulesAndFormulas,
                    chap.thinkingPattern
                  )
                }
                className="mc-btn mc-btn-emerald px-3.5 py-1.5 text-xs whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Bacakan Materi</span>
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              {chap.atpGoal && (
                <div className="bg-[#EFF6FF] border-l-4 border-[#0284C7] px-3.5 py-2 text-xs sm:text-sm text-[#0C4A6E] font-medium">
                  <strong>Alur Tujuan Pembelajaran (ATP):</strong>{' '}
                  {chap.atpGoal.replace(/^ATP:\s*/i, '')}
                </div>
              )}

              <p className="text-sm sm:text-base text-[#1E241E] leading-relaxed font-medium">
                {chap.summary}
              </p>

              {/* Structured Focus Table: Pengertian, Ciri-Ciri/Perbedaan, Contoh & Trik */}
              <div className="overflow-x-auto border-2 border-[#2D332B]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#14532D] text-white">
                      <th className="p-3 w-[18%] font-bold border-r border-[#1F9D55]">Materi / Konsep</th>
                      <th className="p-3 w-[25%] font-bold border-r border-[#1F9D55]">Pengertian (1 Tarikan Napas)</th>
                      <th className="p-3 w-[35%] font-bold border-r border-[#1F9D55]">Ciri-Ciri / Perbedaan / Kaidah</th>
                      <th className="p-3 w-[22%] font-bold">Contoh &amp; Trik Hafal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D6D2C8]">
                    {chap.conceptTable.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F0]'}>
                        <td className="p-3 font-extrabold text-[#14532D] align-top border-r border-[#E5DEC9]">
                          {row.topic}
                        </td>
                        <td className="p-3 text-[#1E241E] leading-snug align-top border-r border-[#E5DEC9] font-medium">
                          {row.definition}
                        </td>
                        <td className="p-3 text-[#1E241E] leading-snug align-top border-r border-[#E5DEC9]">
                          <div className="space-y-1">
                            {row.details.map((line, lIdx) => {
                              const isHeading = line.trim().endsWith(':');
                              const isIndented = line.startsWith('   ');
                              return (
                                <div
                                  key={lIdx}
                                  className={
                                    isHeading
                                      ? `font-extrabold text-[#074366] ${lIdx > 0 ? 'pt-1.5' : ''}`
                                      : isIndented
                                        ? 'pl-3 text-[#2D332B]'
                                        : 'text-[#1E241E]'
                                  }
                                >
                                  {line.trim()}
                                </div>
                              );
                            })}
                          </div>
                        </td>
                        <td className="p-3 text-[#78350F] bg-[#FFFBEB]/60 leading-snug align-top font-medium">
                          {row.exampleOrTip}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-[#FFFBEB] border-2 border-[#F59E0B] p-4 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div className="text-sm text-[#78350F] leading-relaxed">
                  <span className="font-extrabold">Pola Cara Berpikir Cepat: </span>
                  {chap.thinkingPattern}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Verified Official Web Sources & Textbook Citations */}
      <div className="mc-card bg-white p-5 sm:p-6 space-y-3">
        <h3 className="font-pixel text-sm sm:text-base text-[#1E241E]">
          Sumber Referensi Resmi Kemendikbudristek &amp; Modul Pendamping
        </h3>
        <p className="text-xs sm:text-sm text-[#4A5248]">
          Buku teks utama Kurikulum Merdeka Kemendikdasmen RI, modul ajar guru Sidoarjo, dan ensiklopedia aktif terpercaya:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {guide.sources.map((src) => (
            <a
              key={src.url + src.title}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-[#FAF7F0] border-2 border-[#4A5248] hover:border-[#0284C7] hover:bg-[#EFF6FF] flex items-center justify-between gap-3 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#1E241E] truncate">{src.title}</p>
                <p className="text-xs text-[#4A5248] truncate">{src.publisher}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-[#0284C7] shrink-0" />
            </a>
          ))}
        </div>
      </div>

      {/* Print Out Modal Dialog */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="mc-card bg-[#FAF7F0] border-4 border-[#2D332B] max-w-xl w-full p-6 space-y-5 animate-scale-up shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b-3 border-[#2D332B] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#14532D] text-white rounded">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-pixel text-base sm:text-lg text-[#1E241E]">
                    PRINT OUT MODUL MATERI SAS (1 FILE)
                  </h3>
                  <p className="text-xs text-[#4A5248]">
                    Format Resmi A4 · Maksimal 2 Halaman per Mata Pelajaran
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPrintModal(false)}
                className="mc-btn mc-btn-stone p-1.5 text-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs sm:text-sm text-[#1E241E] space-y-2 bg-white p-4 border-2 border-[#D6D2C8]">
              <p className="font-bold text-[#14532D]">
                💡 Standar Kualitas Tinggi Dokumen Cetak MauPintar:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-[#4A5248] leading-relaxed">
                <li>
                  <strong>Font Times New Roman 11 &amp; Spasi 1:</strong> Seluruh teks modul cetak diset presisi pada huruf Times New Roman ukuran 11 pt dengan spasi baris 1.0 agar terbaca tegas dan nyaman.
                </li>
                <li>
                  <strong>Format Tabel Terstruktur per Bab:</strong> Memuat Pengertian (1 tarikan napas), Ciri-ciri, Perbedaan tersusun rapi per baris (tidak gandeng), beserta Contoh dan Trik Hafal.
                </li>
                <li>
                  <strong>1 File Lengkap &amp; Terpadu CP/ATP:</strong> Mengacu pada CP Fase A &amp; ATP Kemendikbudristek, modul pendamping siswa/guru, serta artikel edukasi terpercaya.
                </li>
                <li>
                  <strong>Siap Cetak A4 (Hemat Kertas):</strong> File dapat langsung dibuka di HP/laptop dan dicetak ke kertas atau disimpan sebagai PDF.
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  handleDownloadAll();
                  setShowPrintModal(false);
                }}
                className="mc-btn mc-btn-emerald w-full py-3 px-4 text-xs sm:text-sm flex items-center justify-center gap-2 font-bold"
              >
                <FileDown className="w-5 h-5" />
                <span>Unduh 1 File Lengkap (Semua {SUBJECTS.length} Mapel · {SUBJECTS.length * 2} Hal)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleDirectPrintAll();
                  setShowPrintModal(false);
                }}
                className="mc-btn mc-btn-diamond w-full py-2.5 px-4 text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / Simpan PDF Langsung (Semua Mapel)</span>
              </button>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    handleDownloadSingle();
                    setShowPrintModal(false);
                  }}
                  className="mc-btn mc-btn-oak flex-1 py-2 px-3 text-xs flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh {subject.shortName} Saja (2 Hal)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPrintModal(false)}
                  className="mc-btn mc-btn-stone px-4 py-2 text-xs"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
