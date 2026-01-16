
import React, { useState, useEffect } from 'react';
import { TuningConfig, StringState } from '../types';
import { TUNINGS, CLASSIC_OFFSETS, LEMNISCATE_OFFSETS, getNoteName } from '../constants';
import { audioEngine } from '../services/audioEngine';

interface GuitarStringsProps {
  config: TuningConfig;
}

const GuitarStrings: React.FC<GuitarStringsProps> = ({ config }) => {
  const [strings, setStrings] = useState<StringState[]>([]);
  const [activeString, setActiveString] = useState<number | null>(null);

  useEffect(() => {
    const baseMidis = TUNINGS[config.key];
    const newStrings: StringState[] = baseMidis.map((baseMidi, i) => {
      let offset = config.centsManual;
      if (config.sweetenMode === 'Classic') {
        offset += CLASSIC_OFFSETS[i];
      } else if (config.sweetenMode === 'Lemniscate') {
        offset += LEMNISCATE_OFFSETS[i];
      }

      const targetPitch = baseMidi + config.capo + (offset / 100);
      const freq = 440 * Math.pow(2, (targetPitch - 69) / 12);
      const note = getNoteName(targetPitch);

      return {
        index: i,
        note,
        freq,
        midi: targetPitch,
        offset
      };
    });
    setStrings(newStrings);
  }, [config]);

  const handlePluck = (s: StringState) => {
    setActiveString(s.index);
    audioEngine.play(s.freq, config.soundType);
    setTimeout(() => setActiveString(null), 300);
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full justify-center">
      <div className="bg-slate-900 rounded-2xl p-8 border-l-8 border-slate-700 shadow-inner min-h-[500px] flex flex-col justify-between relative overflow-hidden">
        {/* Visual Fret Background Effect */}
        <div className="absolute inset-0 flex">
           {[...Array(5)].map((_, i) => (
             <div key={i} className="flex-1 border-r border-slate-800/50" />
           ))}
        </div>

        {strings.map((s, idx) => {
          // Visual string thickness - 6th string is thickest
          const thickness = (6 - idx) * 0.7 + 1.5;
          const isVibrating = activeString === idx;

          return (
            <div key={idx} className="relative z-10 flex items-center gap-6 group cursor-pointer" onClick={() => handlePluck(s)}>
              {/* String Label */}
              <div className="w-16 flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase tracking-tighter">String {idx + 1}</span>
                <span className={`text-xl font-black ${isVibrating ? 'text-sky-400' : 'text-slate-300'} transition-colors`}>
                  {s.note}
                </span>
              </div>

              {/* The Physical String Visual */}
              <div className="flex-1 relative h-6 flex items-center">
                <div 
                  className={`w-full transition-all duration-75 rounded-full ${isVibrating ? 'bg-sky-400 string-vibrate' : 'bg-gradient-to-r from-slate-600 via-slate-400 to-slate-600 group-hover:from-sky-500 group-hover:to-sky-500'}`}
                  style={{ height: `${thickness}px`, boxShadow: isVibrating ? '0 0 10px rgba(56, 189, 248, 0.5)' : 'none' }}
                />
              </div>

              {/* Data Display */}
              <div className="w-32 hidden md:flex flex-col items-end opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-slate-500 font-mono">{s.freq.toFixed(2)} Hz</span>
                <span className={`text-[10px] font-mono ${s.offset > 0 ? 'text-emerald-400' : s.offset < 0 ? 'text-rose-400' : 'text-slate-500'}`}>
                  {s.offset > 0 ? '+' : ''}{s.offset.toFixed(1)} cents
                </span>
              </div>
            </div>
          );
        })}

        {/* Info Footer inside guitar box */}
        <div className="mt-8 text-center text-xs text-slate-600 border-t border-slate-800 pt-4 z-10">
          Click any string to pluck.
        </div>
      </div>
    </div>
  );
};

export default GuitarStrings;
