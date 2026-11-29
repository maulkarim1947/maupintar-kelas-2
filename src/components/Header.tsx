import React from 'react';
import type { StudentProfile } from '../types.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';

export type ActiveTab = 'mapel' | 'materi' | 'guru';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  student: StudentProfile | null;
  onEditStudent: () => void;
  examLocked: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  student,
  onEditStudent,
  examLocked,
}) => {
  const handleTab = (tab: ActiveTab) => {
    if (examLocked) return;
    soundEngine.playBlockClick();
    onSelectTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F3EFE6]/95 backdrop-blur-sm border-b-4 border-[#2D332B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Transparent Logo + Wordmark */}
        <button
          type="button"
          onClick={() => handleTab('mapel')}
          disabled={examLocked}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left cursor-pointer disabled:cursor-default"
        >
          <img
            src="/logo-maupintar.png"
            alt="Logo Bimbel MauPintar"
            className="w-10 h-10 sm:w-11 sm:h-11 object-contain drop-shadow-sm"
            referrerPolicy="no-referrer"
          />
          <span className="font-pixel text-base sm:text-lg text-[#1E241E] tracking-tight">
            MauPintar
          </span>
        </button>

        {/* Zone 2: Minimalist 3-Link Nav */}
        <nav
          aria-label="Menu Utama"
          className="flex items-center gap-2 sm:gap-6 overflow-x-auto"
        >
          <button
            type="button"
            disabled={examLocked}
            onClick={() => handleTab('mapel')}
            className={`px-2 py-1.5 text-sm font-bold whitespace-nowrap shrink-0 border-b-3 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'mapel'
                ? 'border-[#1F9D55] text-[#14532D]'
                : 'border-transparent text-[#4A5248] hover:text-[#1E241E]'
            }`}
          >
            Pilih Mapel
          </button>
          <button
            type="button"
            disabled={examLocked}
            onClick={() => handleTab('materi')}
            className={`px-2 py-1.5 text-sm font-bold whitespace-nowrap shrink-0 border-b-3 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'materi'
                ? 'border-[#0284C7] text-[#074366]'
                : 'border-transparent text-[#4A5248] hover:text-[#1E241E]'
            }`}
          >
            Materi Inti
          </button>
          <button
            type="button"
            disabled={examLocked}
            onClick={() => handleTab('guru')}
            className={`px-2 py-1.5 text-sm font-bold whitespace-nowrap shrink-0 border-b-3 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'guru'
                ? 'border-[#B47B44] text-[#5C3A1B]'
                : 'border-transparent text-[#4A5248] hover:text-[#1E241E]'
            }`}
          >
            Panel Guru
          </button>
        </nav>

        {/* Zone 3: Single Primary Identity Action */}
        <div className="shrink-0">
          {student ? (
            <button
              type="button"
              disabled={examLocked}
              onClick={() => {
                soundEngine.playBlockClick();
                onEditStudent();
              }}
              title="Ganti Nama atau Kelas"
              className="mc-btn mc-btn-stone px-3 py-1.5 text-xs sm:text-sm whitespace-nowrap shrink-0 max-w-[170px]"
            >
              <span className="truncate">
                {student.name} · {student.className}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onEditStudent();
              }}
              className="mc-btn mc-btn-emerald px-3.5 py-1.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              Masuk Siswa
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
