
export type TuningKey = 'DADGAD' | 'DADF#AD' | 'CGDGAD' | 'CGDF#AD';
export type SweetenMode = 'None' | 'Classic' | 'Lemniscate';
export type SoundType = 'Pure Sine' | 'Acoustic Pluck' | 'Warm Triangle' | 'Brite Saw';

export interface TuningConfig {
  key: TuningKey;
  capo: number;
  centsManual: number;
  sweetenMode: SweetenMode;
  soundType: SoundType;
}

export interface StringState {
  index: number;
  note: string;
  freq: number;
  midi: number;
  offset: number;
}
