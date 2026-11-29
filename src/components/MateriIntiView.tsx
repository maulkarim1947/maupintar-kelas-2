import React, { useEffect } from 'react';
import { BookOpen, ExternalLink, Lightbulb, Play, Volume2 } from 'lucide-react';
import { MATERI_INTI_MAP } from '../content/materiInti.ts';
import { SUBJECTS, SUBJECT_MAP } from '../content/subjects.ts';
import type { SubjectId } from '../types.ts';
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
  const subject = SUBJECT_MAP[selectedSubjectId] || SUBJECTS[0];
  const guide = MATERI_INTI_MAP[subject.id];

  useEffect(() => {
    soundEngine.setCurrentContext(
      `Materi Inti Wajib Paham mata pelajaran ${subject.name}. ${guide.overview}`,
      subject.speechLang,
      false
    );
  }, [subject.id, subject.name, subject.speechLang, guide.overview]);

  const speakChapter = (chapterTitle: string, summary: string, keys: string[], rules: string[], tip: string) => {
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header + Subject Tabs */}
      <div className="mc-card bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#074366]">
              Rangkuman Soal SAS &amp; Kurikulum Merdeka Kemendikdasmen
            </p>
            <h1 className="font-pixel text-xl sm:text-2xl text-[#1E241E]">
              Materi Inti Wajib Paham
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              onPracticeSubject(subject.id);
            }}
            className="mc-btn mc-btn-emerald px-4 py-2.5 text-sm shrink-0"
          >
            <Play className="w-4 h-4" />
            <span>Uji Pemahaman {subject.shortName}</span>
          </button>
        </div>

        {/* 8-Subject Selector */}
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

      {/* Subject Overview */}
      <div className="mc-card-oak p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-pixel text-base sm:text-lg text-[#1E241E]">{subject.name}</h2>
          <p className="text-sm sm:text-base text-[#4A3219] leading-relaxed">{guide.overview}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playBlockClick();
            soundEngine.speak(
              `Ringkasan ${subject.name}. ${guide.overview}`,
              subject.speechLang
            );
          }}
          className="mc-btn mc-btn-oak px-4 py-2.5 text-xs sm:text-sm shrink-0"
        >
          <Volume2 className="w-4 h-4" />
          <span>Bacakan Ringkasan</span>
        </button>
      </div>

      {/* Chapters */}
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

            <div className="p-5 sm:p-6 space-y-5">
              <p className="text-sm sm:text-base text-[#1E241E] leading-relaxed font-medium">
                {chap.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-[#FAF7F0] border-2 border-[#D6D2C8] p-4 space-y-2.5">
                  <h4 className="text-sm font-extrabold text-[#14532D]">
                    Konsep &amp; Definisi Wajib Paham
                  </h4>
                  <ul className="space-y-2 text-sm text-[#1E241E] leading-relaxed list-disc pl-5">
                    {chap.keyConcepts.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#EFF6FF] border-2 border-[#93C5FD] p-4 space-y-2.5">
                  <h4 className="text-sm font-extrabold text-[#074366]">
                    Rumus, Aturan Bahasa &amp; Kaidah
                  </h4>
                  <ul className="space-y-2 text-sm text-[#1E241E] leading-relaxed list-disc pl-5">
                    {chap.rulesAndFormulas.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </div>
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

      {/* Verified HTTP 200 Official Web Sources */}
      <div className="mc-card bg-white p-5 sm:p-6 space-y-3">
        <h3 className="font-pixel text-sm sm:text-base text-[#1E241E]">
          Sumber Artikel Web Resmi &amp; Rujukan Aktif
        </h3>
        <p className="text-xs sm:text-sm text-[#4A5248]">
          Tautan pembelajaran Kurikulum Merdeka Kemendikdasmen, Kemenag RI, dan ensiklopedia aktif
          untuk pendalaman materi {subject.name}:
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
    </div>
  );
};
