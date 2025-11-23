import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, Square, Activity, Flame, Heart, Timer, Loader2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { WorkoutStats, CompanionPersonality, HeartRateZone } from '../types';
import { DEFAULT_STATS } from '../constants';
import { simulateStatsUpdate } from '../services/mockHealthKit';
import { generateCoachingTip, generateFinalFeedback, generateSpeech, generateGreeting } from '../services/geminiService';
import { playAudioContent } from '../services/audioService';
import { StatsCard } from './StatsCard';
import { VoiceVisualizer } from './VoiceVisualizer';

interface ActiveWorkoutProps {
  personality: CompanionPersonality;
  onComplete: (stats: WorkoutStats) => void;
}

export const ActiveWorkout: React.FC<ActiveWorkoutProps> = ({ personality, onComplete }) => {
  const [stats, setStats] = useState<WorkoutStats>(DEFAULT_STATS);
  const [isPaused, setIsPaused] = useState(false);
  const [history, setHistory] = useState<{ time: string; hr: number }[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastTipTime, setLastTipTime] = useState(0);
  const [isEnding, setIsEnding] = useState(false);
  const WORKOUT_TYPE = "Open Workout";
  
  // Refs for intervals to clear them properly
  const workoutInterval = useRef<number | null>(null);

  // Format duration
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const speakTip = useCallback(async (tipText: string) => {
    setIsSpeaking(true);
    try {
      const audioData = await generateSpeech(tipText, personality.voiceName);
      if (audioData) {
        await playAudioContent(audioData);
      }
    } finally {
      setIsSpeaking(false);
    }
  }, [personality.voiceName]);

  // Check for milestones or "giving up" signs
  const checkTriggers = useCallback(async (currentStats: WorkoutStats) => {
    if (isEnding || isPaused) return;
    
    const now = currentStats.duration;
    
    // Don't speak too often (min 30s gap for longer prompts)
    if (now - lastTipTime < 30) return;

    let shouldTrigger = false;
    let context = "";

    // "Giving Up" / Slacking Detection (Simulated)
    const isSlacking = currentStats.duration > 60 && currentStats.heartRate < 100 && Math.random() > 0.8;

    if (isSlacking) {
      shouldTrigger = true;
      context = "The user seems to be slowing down significantly. They might be giving up. Gently but firmly motivate them to get back into it.";
    }
    // Trigger 2: Zone Change to Peak
    else if (currentStats.zone === HeartRateZone.PEAK && Math.random() > 0.8) {
      shouldTrigger = true;
      context = "User just entered the high intensity Peak zone. This is the hardest part. Encourage them to hold on.";
    }
    // Trigger 3: Time intervals
    else if (now > 0 && now % 60 === 0) {
       shouldTrigger = true;
       context = `User has reached the ${Math.floor(now / 60)} minute mark. Keep them engaged with an interesting observation about the workout.`;
    }

    if (shouldTrigger) {
      setLastTipTime(now);
      const tip = await generateCoachingTip(currentStats, personality, WORKOUT_TYPE, context);
      await speakTip(tip);
    }
  }, [lastTipTime, personality, speakTip, isEnding, isPaused]);

  // Main Workout Loop
  useEffect(() => {
    if (isPaused || isEnding) return;

    workoutInterval.current = window.setInterval(() => {
      setStats(prev => {
        const next = simulateStatsUpdate(prev, true); 
        
        // Update chart history (keep last 20 points)
        if (next.duration % 2 === 0) {
          setHistory(h => [...h.slice(-19), { time: formatTime(next.duration), hr: next.heartRate }]);
        }
        
        checkTriggers(next);
        return next;
      });
    }, 1000);

    return () => {
      if (workoutInterval.current) clearInterval(workoutInterval.current);
    };
  }, [isPaused, isEnding, checkTriggers]);

  // Initial greeting - Dynamic
  useEffect(() => {
    const startGreeting = async () => {
       await new Promise(r => setTimeout(r, 1000)); // slight delay
       // Generate a real-time greeting based on workout type
       const greeting = await generateGreeting(WORKOUT_TYPE, personality);
       await speakTip(greeting);
    };
    startGreeting();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFinish = async () => {
    setIsEnding(true);
    setIsPaused(true); // Stop stats
    
    // Generate final tip
    const finalTip = await generateFinalFeedback(stats, personality, WORKOUT_TYPE);
    await speakTip(finalTip);

    onComplete(stats);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Activity className="text-emerald-400" />
              {WORKOUT_TYPE}
            </h2>
            <p className="text-slate-400 text-sm mt-1">Companion: {personality.name}</p>
        </div>
        <div className="bg-slate-800 px-4 py-2 rounded-full border border-slate-700 flex items-center gap-3">
           {isSpeaking && <VoiceVisualizer isActive={true} />}
           <span className="text-emerald-400 font-mono font-bold text-xl">{formatTime(stats.duration)}</span>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatsCard 
          title="Heart Rate" 
          value={stats.heartRate} 
          subtitle="BPM" 
          icon={Heart} 
          colorClass="text-rose-500" 
        />
        <StatsCard 
          title="Calories" 
          value={stats.calories} 
          subtitle="KCALS" 
          icon={Flame} 
          colorClass="text-orange-500" 
        />
        <StatsCard 
          title="Zone" 
          value={stats.zone} 
          subtitle="INTENSITY" 
          icon={Activity} 
          colorClass="text-blue-500" 
        />
        <StatsCard 
          title="Steps" 
          value={stats.steps} 
          subtitle="TOTAL" 
          icon={Timer} 
          colorClass="text-purple-500" 
        />
      </div>

      {/* Chart */}
      <div className="flex-grow bg-slate-800 rounded-xl border border-slate-700 p-4 mb-6 min-h-[250px]">
        <h3 className="text-slate-400 text-sm font-medium mb-4">LIVE HEART RATE</h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history}>
              <defs>
                <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis domain={[60, 200]} stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="hr" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorHr)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-6 mt-auto mb-8">
         {!isEnding && (
           <button 
             onClick={() => setIsPaused(!isPaused)}
             className="flex items-center justify-center w-16 h-16 rounded-full bg-slate-700 hover:bg-slate-600 text-white transition-all"
           >
             {isPaused ? <Play size={32} fill="currentColor" /> : <Pause size={32} fill="currentColor" />}
           </button>
         )}
         
         <button 
           onClick={handleFinish}
           disabled={isEnding}
           className="flex items-center justify-center w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
         >
           {isEnding ? <Loader2 className="animate-spin" size={28} /> : <Square size={28} fill="currentColor" />}
         </button>
      </div>
      {isEnding && <p className="text-center text-slate-400 animate-pulse">Your companion is preparing final thoughts...</p>}
    </div>
  );
};