import React from 'react';
import { Trophy, Activity } from 'lucide-react';
import { ViewState } from '../types';

interface DashboardProps {
  onSelectWorkoutType: (type: 'WORKOUT' | 'CHALLENGE') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  onSelectWorkoutType,
}) => {
  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full justify-center py-10">
      {/* Hero Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-white tracking-tight mb-4">
          Welcome to Gemini<span className="text-emerald-400">Fit</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-md mx-auto">
          Your intelligent fitness companion. Select a mode below to begin your training session.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mx-auto">
        <button 
          onClick={() => onSelectWorkoutType('WORKOUT')}
          className="group relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-8 text-left transition-all hover:shadow-2xl hover:shadow-emerald-900/40 border border-transparent hover:border-emerald-400/30 transform hover:-translate-y-1"
        >
          <div className="relative z-10 flex flex-col h-full">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform backdrop-blur-sm">
              <Activity className="text-white" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Open Workout</h3>
            <p className="text-emerald-100 text-sm leading-relaxed opacity-90">
              Free-form tracking with adaptive AI coaching. Perfect for running, cycling, or gym sessions.
            </p>
          </div>
          <Activity className="absolute -right-6 -bottom-6 text-white/5 w-48 h-48 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
        </button>

        <button 
          onClick={() => onSelectWorkoutType('CHALLENGE')}
          className="group relative overflow-hidden bg-gradient-to-br from-violet-600 to-indigo-700 rounded-3xl p-8 text-left transition-all hover:shadow-2xl hover:shadow-violet-900/40 border border-transparent hover:border-violet-400/30 transform hover:-translate-y-1"
        >
           <div className="relative z-10 flex flex-col h-full">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform backdrop-blur-sm">
              <Trophy className="text-white" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Challenge Mode</h3>
            <p className="text-violet-100 text-sm leading-relaxed opacity-90">
              Structured rep counting and timed objectives. Test your limits with pushups, squats, and more.
            </p>
          </div>
          <Trophy className="absolute -right-6 -bottom-6 text-white/5 w-48 h-48 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
        </button>
      </div>
    </div>
  );
};