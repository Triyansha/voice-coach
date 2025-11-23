import React from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { CompanionPersonality } from '../types';
import { COMPANION_PERSONALITIES } from '../constants';

interface CompanionSelectionProps {
  onSelect: (personality: CompanionPersonality) => void;
  onBack: () => void;
  selectedId?: string;
}

export const CompanionSelection: React.FC<CompanionSelectionProps> = ({ onSelect, onBack, selectedId }) => {
  const [localSelected, setLocalSelected] = React.useState<CompanionPersonality>(
    COMPANION_PERSONALITIES.find(c => c.id === selectedId) || COMPANION_PERSONALITIES[0]
  );

  const handleConfirm = () => {
    onSelect(localSelected);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors">
          <ArrowLeft />
        </button>
        <h1 className="text-2xl font-bold text-white">Choose Your Companion</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {COMPANION_PERSONALITIES.map((companion) => (
          <button
            key={companion.id}
            onClick={() => setLocalSelected(companion)}
            className={`relative p-6 rounded-2xl border text-left transition-all hover:scale-[1.02] ${
              localSelected.id === companion.id 
                ? 'bg-slate-800 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xl shadow-emerald-900/20' 
                : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className={`font-bold text-lg ${localSelected.id === companion.id ? 'text-emerald-400' : 'text-white'}`}>
                {companion.name}
              </div>
              {localSelected.id === companion.id && (
                <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
              )}
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{companion.description}</p>
          </button>
        ))}
      </div>

      <div className="mt-auto">
        <button
          onClick={handleConfirm}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 text-lg transition-all transform active:scale-[0.99]"
        >
          <Play fill="currentColor" size={20} />
          Start Workout with {localSelected.name}
        </button>
      </div>
    </div>
  );
};