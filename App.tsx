
import React, { useState } from 'react';
import { TuningConfig } from './types';
import ControlPanel from './components/ControlPanel';
import GuitarStrings from './components/GuitarStrings';

const App: React.FC = () => {
  const [config, setConfig] = useState<TuningConfig>({
    key: 'DADGAD',
    capo: 0,
    centsManual: 0,
    sweetenMode: 'None',
    soundType: 'Acoustic Pluck'
  });

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-6xl mb-8 flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent">
            HarmonicStrings
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Professional Tuned Fork with Sweetened Resonance.
          </p>
        </div>
        <div className="flex gap-4 mt-4 md:mt-0 text-xs text-slate-500 font-mono">
          <div className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            SR: 44.1kHz
          </div>
          <div className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            Mode: {config.sweetenMode}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Controls */}
        <div className="lg:col-span-4 sticky top-8">
          <ControlPanel config={config} onChange={setConfig} />
          
          {/* Quick Tips Box */}
          <div className="mt-6 p-4 bg-sky-900/10 border border-sky-900/20 rounded-xl text-xs text-sky-200/60 leading-relaxed">
            <strong className="text-sky-400 block mb-1">Sweetened Tuning Guide</strong>
            <p className="mb-2"><strong>Classic:</strong> Mimics vintage strobe offsets to reduce harmonic interference on higher strings.</p>
            <p><strong>Lemniscate:</strong> A custom mathematical curve based on the Lemniscate ratio for balanced open-chord resonance.</p>
          </div>
        </div>

        {/* Right: Visualization & Plucking */}
        <div className="lg:col-span-8">
          <GuitarStrings config={config} />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl mt-12 mb-8 text-center text-slate-600 text-[10px] tracking-widest uppercase">
        Developed with Precision Frequency Modeling &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
