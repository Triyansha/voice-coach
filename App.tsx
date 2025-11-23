import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ActiveWorkout } from './components/ActiveWorkout';
import { ChallengeMode } from './components/ChallengeMode';
import { HistoryView } from './components/HistoryView';
import { WorkoutSummary } from './components/WorkoutSummary';
import { CompanionSelection } from './components/CompanionSelection';
import { ViewState, CompanionPersonality, ChallengeConfig, WorkoutStats } from './types';
import { COMPANION_PERSONALITIES, DEFAULT_STATS } from './constants';
import { Activity, Mic, Calendar } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [companion, setCompanion] = useState<CompanionPersonality>(COMPANION_PERSONALITIES[0]); 
  const [challengeConfig, setChallengeConfig] = useState<ChallengeConfig>({
    exercise: 'Pushup',
    targetReps: 20,
    timeLimit: 60,
    difficulty: 'Intermediate'
  });
  
  // State to track which mode we are setting up
  const [pendingMode, setPendingMode] = useState<'WORKOUT' | 'CHALLENGE' | null>(null);
  
  const [lastWorkoutStats, setLastWorkoutStats] = useState<WorkoutStats>(DEFAULT_STATS);
  const [lastWorkoutType, setLastWorkoutType] = useState<string>('Workout');
  const [lastWorkoutSubType, setLastWorkoutSubType] = useState<string | undefined>(undefined);

  const handleSelectWorkoutType = (type: 'WORKOUT' | 'CHALLENGE') => {
    setPendingMode(type);
    setView(ViewState.COMPANION_SELECTION);
  };

  const handleCompanionSelected = (selectedCompanion: CompanionPersonality) => {
    setCompanion(selectedCompanion);
    if (pendingMode === 'WORKOUT') {
      setView(ViewState.ACTIVE_WORKOUT);
    } else {
      setView(ViewState.CHALLENGE_ACTIVE);
    }
  };

  const handleWorkoutComplete = (stats: WorkoutStats, subType?: string) => {
    setLastWorkoutStats(stats);
    setLastWorkoutType('Open Workout');
    setLastWorkoutSubType(undefined);
    setView(ViewState.SUMMARY);
  };

  const handleChallengeComplete = (stats: WorkoutStats, subType?: string) => {
    setLastWorkoutStats(stats);
    setLastWorkoutType('Challenge');
    setLastWorkoutSubType(subType);
    setView(ViewState.SUMMARY);
  };

  // Render active view
  const renderContent = () => {
    switch (view) {
      case ViewState.COMPANION_SELECTION:
        return (
          <CompanionSelection 
            onSelect={handleCompanionSelected}
            onBack={() => setView(ViewState.DASHBOARD)}
            selectedId={companion.id}
          />
        );
      case ViewState.ACTIVE_WORKOUT:
        return (
          <ActiveWorkout 
            personality={companion} 
            onComplete={handleWorkoutComplete} 
          />
        );
      case ViewState.CHALLENGE_ACTIVE:
        return (
          <ChallengeMode 
            config={challengeConfig} 
            personality={companion}
            onBack={() => setView(ViewState.DASHBOARD)}
            onComplete={handleChallengeComplete}
          />
        );
      case ViewState.HISTORY:
        return (
          <HistoryView 
            onBack={() => setView(ViewState.DASHBOARD)}
          />
        );
      case ViewState.SUMMARY:
        return (
           <WorkoutSummary 
             stats={lastWorkoutStats}
             type={lastWorkoutType}
             subType={lastWorkoutSubType}
             onHome={() => setView(ViewState.DASHBOARD)}
           />
        );
      case ViewState.DASHBOARD:
      default:
        return (
          <Dashboard 
            onSelectWorkoutType={handleSelectWorkoutType}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-emerald-500/30">
      {/* Top Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView(ViewState.DASHBOARD)}>
            <div className="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Activity size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Gemini<span className="text-emerald-400">Fit</span></span>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Active Indicator */}
            {(view === ViewState.ACTIVE_WORKOUT || view === ViewState.CHALLENGE_ACTIVE) && (
              <div className="flex items-center gap-1 text-xs text-slate-500 bg-slate-800 py-1 px-2 rounded-full border border-slate-700 mr-2">
                <Mic size={12} className="text-emerald-400 animate-pulse" />
                <span>Active</span>
              </div>
            )}

            {/* History Button (Top Right) */}
            <button 
              onClick={() => setView(ViewState.HISTORY)}
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-emerald-400 transition-colors"
              title="History"
            >
              <Calendar size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="p-4 md:p-6 max-w-4xl mx-auto min-h-[calc(100vh-64px)] flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;