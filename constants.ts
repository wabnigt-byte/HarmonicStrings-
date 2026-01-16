
import { TuningKey } from './types';

export const TUNINGS: Record<TuningKey, number[]> = {
  'DADGAD':   [38, 45, 50, 55, 57, 62],
  'DADF#AD':  [38, 45, 50, 54, 57, 62],
  'CGDGAD':   [36, 43, 50, 55, 57, 62],
  'CGDF#AD':  [36, 43, 50, 54, 57, 62]
};

export const STRING_NAMES = ['6 (Low)', '5', '4', '3', '2', '1 (High)'];

export const CLASSIC_OFFSETS = [-12, -10, -8, -4, -6, -3];

// Lemniscate constants
const lemniscateRatio = 2.6220575542 / 2;
const s_l = Math.pow(lemniscateRatio, 1/5);
const semitoneStd = Math.pow(2, 1/12);
const lemniscateUnit = 1200 * Math.log2(s_l / semitoneStd);
const lemniscateMultipliers = [3, 1, 0, 0, 1, 3];

export const LEMNISCATE_OFFSETS = lemniscateMultipliers.map((m, i) => 
  (i < 3 ? -1 : 1) * m * Math.abs(lemniscateUnit)
);

export const MIDI_NOTE_NAMES = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
];

export const getNoteName = (midi: number): string => {
  const name = MIDI_NOTE_NAMES[Math.round(midi) % 12];
  const octave = Math.floor(Math.round(midi) / 12) - 1;
  return `${name}${octave}`;
};
