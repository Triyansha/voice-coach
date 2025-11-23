import React, { useState } from 'react';
import { ArrowLeft, Calendar, Trophy, Flame, Timer, ChevronRight } from 'lucide-react';
import { MOCK_HISTORY, MOCK_PERSONAL_BESTS } from '../constants';
import { WorkoutHistoryEntry } from '../types';

interface HistoryViewProps {
  onBack: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ onBack }) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Helpers for calendar generation
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getDay(); // 0 = Sun

  // Create array for calendar grid
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const dateObj = new Date(today.getFullYear(), today.getMonth(), day);
    const dateStr = dateObj.toISOString().split('T')[0];
    const hasWorkout = MOCK_HISTORY.some(h => h.date === dateStr);
    return { day, dateStr, hasWorkout };
  });

  const selectedWorkouts = MOCK_HISTORY.filter(h => h.date === selectedDate);

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    return `${m} min`;
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors">
          <ArrowLeft />
        </button>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Calendar className="text-emerald-400" />
          Workout History
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Calendar */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
          <div className="text-white font-bold text-lg mb-4 text-center">
            {today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </div>
          
          <div className="grid grid-cols-7 gap-2 text-center mb-2">
            {['S','M','T','W','T','F','S'].map(d => (
              <div key={d} className="text-xs text-slate-500 font-medium">{d}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}
            {calendarDays.map(({ day, dateStr, hasWorkout }) => (
              <button
                key={day}
                onClick={() => setSelectedDate(dateStr)}
                className={`
                  h-10 w-10 rounded-lg flex flex-col items-center justify-center relative transition-all
                  ${selectedDate === dateStr ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/50' : 'text-slate-300 hover:bg-slate-700'}
                `}
              >
                <span className="text-sm">{day}</span>
                {hasWorkout && (
                  <span className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${selectedDate === dateStr ? 'bg-white' : 'bg-emerald-400'}`}></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Middle Column: Daily Log */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg md:col-span-2 flex flex-col">
           <h3 className="text-slate-400 text-sm uppercase tracking-widest font-semibold mb-4 border-b border-slate-700 pb-2">
             {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
           </h3>
           
           <div className="flex-grow overflow-y-auto space-y-3 pr-2 custom-scrollbar">
             {selectedWorkouts.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-40 text-slate-500">
                 <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center mb-3 opacity-50">
                   <Calendar size={20} />
                 </div>
                 <p>No workouts recorded on this day.</p>
               </div>
             ) : (
               selectedWorkouts.map(workout => (
                 <div key={workout.id} className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition-colors border border-slate-600/50">
                   <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-bold text-white text-lg">{workout.type}</div>
                        <div className="text-emerald-400 text-sm">{workout.subType || 'Free Training'}</div>
                      </div>
                      <div className="text-right">
                         <div className="text-white font-mono">{formatDuration(workout.stats.duration)}</div>
                         <div className="text-xs text-slate-400">{workout.stats.calories} kcal</div>
                      </div>
                   </div>
                   
                   {/* Tags / Achievements */}
                   <div className="flex flex-wrap gap-2 mt-3">
                      {workout.reps && (
                         <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-600">
                           {workout.reps} Reps
                         </span>
                      )}
                      <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-600">
                        Avg HR: {workout.stats.heartRate}
                      </span>
                      {workout.achievements?.map(a => (
                        <span key={a} className="text-xs bg-amber-500/10 text-amber-400 px-2 py-1 rounded border border-amber-500/20 flex items-center gap-1">
                          <Trophy size={10} /> {a}
                        </span>
                      ))}
                   </div>
                 </div>
               ))
             )}
           </div>
        </div>
      </div>

      {/* Bottom Section: Personal Bests */}
      <div className="mt-6">
        <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <Trophy className="text-yellow-400" size={20} />
          Personal Records
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {MOCK_PERSONAL_BESTS.map((pb, idx) => (
            <div key={idx} className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center gap-4 group hover:border-slate-500 transition-all">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                {pb.icon === 'flame' && <Flame className="text-orange-500" />}
                {pb.icon === 'timer' && <Timer className="text-blue-500" />}
                {pb.icon === 'trophy' && <Trophy className="text-yellow-500" />}
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase font-bold">{pb.label}</div>
                <div className="text-xl font-bold text-white">{pb.value}</div>
                <div className="text-xs text-slate-600">{pb.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};