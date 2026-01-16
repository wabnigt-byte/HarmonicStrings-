
import React from 'react';
import { TuningKey, SweetenMode, SoundType, TuningConfig } from '../types';
import { TUNINGS } from '../constants';

interface ControlPanelProps {
  config: TuningConfig;
  onChange: (newConfig: TuningConfig) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ config, onChange }) => {
  const handleChange = (key: keyof TuningConfig, value: any) => {
    onChange({ ...config, [key]: value });
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl border border-slate-700 flex flex-col gap-6">
      <h2 className="text-xl font-bold text-sky-400 border-b border-slate-700 pb-2">Configuration</h2>
      
      {/* Tuning Selection */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-400">Tuning Preset</label>
        <select 
          className="bg-slate-900 border border-slate-600 rounded-md p-2 focus:ring-2 focus:ring-sky-500 outline-none"
          value={config.key}
          onChange={(e) => handleChange('key', e.target.value as TuningKey)}
        >
          {Object.keys(TUNINGS).map(key => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>

      {/* Capo */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium text-slate-400">Capo Position</label>
          <span className="text-xs font-mono text-sky-400 bg-sky-900/30 px-2 py-0.5 rounded">Fret {config.capo}</span>
        </div>
        <input 
          type="range" min="0" max="12" step="1" 
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
          value={config.capo}
          onChange={(e) => handleChange('capo', parseInt(e.target.value))}
        />
      </div>

      {/* Manual Cents */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium text-slate-400">Fine Tune (Manual)</label>
          <span className="text-xs font-mono text-sky-400 bg-sky-900/30 px-2 py-0.5 rounded">{config.centsManual > 0 ? '+' : ''}{config.centsManual} cents</span>
        </div>
        <input 
          type="range" min="-50" max="50" step="1" 
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
          value={config.centsManual}
          onChange={(e) => handleChange('centsManual', parseInt(e.target.value))}
        />
      </div>

      {/* Sweetening Mode */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-400">Sweetening Method</label>
        <div className="grid grid-cols-3 gap-2">
          {(['None', 'Classic', 'Lemniscate'] as SweetenMode[]).map(mode => (
            <button
              key={mode}
              onClick={() => handleChange('sweetenMode', mode)}
              className={`text-xs py-2 rounded border transition-all ${
                config.sweetenMode === mode 
                ? 'bg-sky-600 border-sky-400 text-white shadow-lg' 
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Sound Selection */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-400">Sound Profile</label>
        <select 
          className="bg-slate-900 border border-slate-600 rounded-md p-2 focus:ring-2 focus:ring-sky-500 outline-none"
          value={config.soundType}
          onChange={(e) => handleChange('soundType', e.target.value as SoundType)}
        >
          <option value="Acoustic Pluck">Acoustic Pluck (Warm)</option>
          <option value="Pure Sine">Pure Sine (Digital)</option>
          <option value="Warm Triangle">Warm Triangle</option>
          <option value="Brite Saw">Brite Sawtooth</option>
        </select>
      </div>
    </div>
  );
};

export default ControlPanel;
