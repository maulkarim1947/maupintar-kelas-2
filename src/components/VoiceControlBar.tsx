import React, { useEffect, useState } from 'react';
import { Play, Square, Volume2, VolumeX, Gauge, Radio } from 'lucide-react';
import { soundEngine } from '../utils/soundAndSpeech.ts';

export const VoiceControlBar: React.FC = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    return soundEngine.subscribe(() => setTick((t) => t + 1));
  }, []);

  const handlePlay = () => {
    soundEngine.playBlockClick();
    soundEngine.speak();
  };

  const handleStop = () => {
    soundEngine.playBlockClick();
    soundEngine.stopSpeech();
  };

  const handleToggleAuto = () => {
    soundEngine.playBlockClick();
    soundEngine.setAutoDubbing(!soundEngine.autoDubbing);
  };

  const handleToggleSpeed = () => {
    soundEngine.playBlockClick();
    soundEngine.setSpeed(soundEngine.speed === 'normal' ? 'pelan' : 'normal');
  };

  const handleToggleMute = () => {
    const nextMuted = !soundEngine.sfxMuted;
    soundEngine.setSfxMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.playBlockClick();
    }
  };

  return (
    <div className="bg-[#E5DEC9] border-b-3 border-[#6E4726]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#4A3219]">
          <Radio className="w-4 h-4 text-[#1F9D55] shrink-0" />
          <span>Suara Pemandu</span>
          {soundEngine.isSpeaking && (
            <span className="text-[#14532D] font-semibold">· Sedang Membacakan</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePlay}
            className="mc-btn mc-btn-emerald px-3 py-1 text-xs whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Putar</span>
          </button>

          <button
            type="button"
            onClick={handleStop}
            className="mc-btn mc-btn-redstone px-3 py-1 text-xs whitespace-nowrap shrink-0"
          >
            <Square className="w-3.5 h-3.5" />
            <span>Hentikan</span>
          </button>

          <button
            type="button"
            onClick={handleToggleAuto}
            className={`mc-btn px-3 py-1 text-xs whitespace-nowrap shrink-0 ${
              soundEngine.autoDubbing ? 'mc-btn-diamond' : 'mc-btn-stone'
            }`}
          >
            <span>Dubbing Otomatis: {soundEngine.autoDubbing ? 'Aktif' : 'Mati'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSpeed}
            className="mc-btn mc-btn-oak px-3 py-1 text-xs whitespace-nowrap shrink-0"
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>Kecepatan: {soundEngine.speed === 'normal' ? 'Normal' : 'Pelan'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            className="mc-btn mc-btn-stone px-3 py-1 text-xs whitespace-nowrap shrink-0"
            aria-label={soundEngine.sfxMuted ? 'Aktifkan Efek Suara' : 'Bisukan Efek Suara'}
          >
            {soundEngine.sfxMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>Efek Bisu</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#1F9D55]" />
                <span>Efek Suara</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
