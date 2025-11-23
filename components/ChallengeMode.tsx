import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, RefreshCw, Trophy, Loader2 } from 'lucide-react';
import { ChallengeConfig, CompanionPersonality, WorkoutStats, HeartRateZone } from '../types';
import { generateSpeech, generateFinalFeedback, generateGreeting } from '../services/geminiService';
import { playAudioContent } from '../services/audioService';
import { VoiceVisualizer } from './VoiceVisualizer';
import { DEFAULT_STATS } from '../constants';

interface ChallengeModeProps {
  config: ChallengeConfig;
  personality: CompanionPersonality;
  onBack: () => void;
  onComplete: (stats: WorkoutStats, subType?: string) => void;
}

export const ChallengeMode: React.FC<ChallengeModeProps> = ({ config, personality, onBack, onComplete }) => {
  const [reps, setReps] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.timeLimit);
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);

  const timerRef = useRef<number | null>(null);

  // Initialize
  useEffect(() => {
    startCountdown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const speak = async (text: string) => {
    setIsSpeaking(true);
    const audio = await generateSpeech(text, personality.voiceName);
    if (audio) await playAudioContent(audio);
    setIsSpeaking(false);
  };

  const startCountdown = async () => {
    // Generate a dynamic greeting for the specific challenge type
    const challengeName = `${config.exercise} Challenge`;
    const greeting = await generateGreeting(challengeName, personality);
    await speak(greeting);

    setCountdown(3);
    await speak("3");
    setCountdown(2);
    await speak("2");
    setCountdown(1);
    await speak("1");
    setCountdown(null);
    setIsActive(true);
    await speak("Begin!");
  };

  // Timer Logic
  useEffect(() => {
    if (isActive && timeLeft > 0 && !isCompleted) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
           if (prev <= 1) {
             finishChallenge(false);
             return 0;
           }
           // Audio cues for time
           if (prev === 10) speak("Ten seconds left, push it!");
           // Random push
           if (prev === Math.floor(config.timeLimit / 2)) speak("Halfway there, don't give up now!");
           return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, isCompleted]);

  // Rep Logic (Tap to count mainly, simulating motion sensor)
  const handleRep = () => {
    if (!isActive || isCompleted) return;
    
    const newReps = reps + 1;
    setReps(newReps);

    if (newReps >= config.targetReps) {
      finishChallenge(true);
    }
  };

  const finishChallenge = async (success: boolean) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsActive(false);
    setIsCompleted(true);
    setShowConfetti(success);
    
    if (success) {
      await speak(`Goal hit! ${config.targetReps} reps done.`);
    } else {
      await speak("Time's up!");
    }
  };

  const handleViewSummary = async () => {
    setIsFinishing(true);
    
    // Construct fake stats
    const summaryStats: WorkoutStats = {
        ...DEFAULT_STATS,
        duration: config.timeLimit - timeLeft,
        calories: reps * 0.5 + (config.timeLimit - timeLeft) * 0.1,
        heartRate: 145,
        zone: HeartRateZone.CARDIO
    };

    // Final tip
    const challengeName = `${config.exercise} Challenge`;
    const tip = await generateFinalFeedback(summaryStats, personality, challengeName);
    await speak(tip);

    onComplete(summaryStats, config.exercise);
  };

  const getProgressColor = () => {
    const p = reps / config.targetReps;
    if (p < 0.5) return 'bg-blue-500';
    if (p < 0.8) return 'bg-orange-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="flex flex-col h-full items-center relative w-full max-w-lg mx-auto">
      {/* Overlay for Countdown */}
      {countdown !== null && (
        <div className="absolute inset-0 z-50 bg-slate-900/90 flex items-center justify-center backdrop-blur-sm">
          <div className="text-9xl font-black text-emerald-400 animate-pulse">{countdown}</div>
        </div>
      )}

      {/* Header */}
      <div className="w-full flex justify-between items-center mb-8">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400">
          <ArrowLeft />
        </button>
        <div className="text-center">
          <h2 className="text-xl font-bold text-white uppercase tracking-widest">{config.exercise} Challenge</h2>
          <p className="text-sm text-slate-500">{config.difficulty} • Target: {config.targetReps}</p>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Main Counter UI */}
      {!isCompleted ? (
        <div className="flex-grow flex flex-col items-center justify-center w-full">
          {/* Progress Ring / Circle */}
          <button 
            onClick={handleRep}
            className="relative group w-64 h-64 rounded-full bg-slate-800 border-8 border-slate-700 flex items-center justify-center shadow-2xl active:scale-95 transition-transform cursor-pointer select-none"
          >
            <div className={`absolute inset-0 rounded-full opacity-20 ${getProgressColor()} transition-colors duration-500`} />
            
            <div className="text-center z-10">
              <div className="text-8xl font-black text-white">{reps}</div>
              <div className="text-slate-400 font-medium uppercase tracking-wider mt-2">REPS</div>
            </div>
            
            {/* Ripple effect hint */}
            <div className="absolute inset-0 rounded-full border border-white/10 animate-ping" />
          </button>
          
          <p className="mt-6 text-slate-500 text-sm animate-pulse">Tap circle to count rep</p>
        </div>
      ) : (
        <div className="flex-grow flex flex-col items-center justify-center w-full text-center animate-in fade-in zoom-in duration-500">
          {showConfetti ? (
            <Trophy className="text-yellow-400 w-32 h-32 mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
          ) : (
            <RefreshCw className="text-slate-400 w-24 h-24 mb-6" />
          )}
          <h2 className="text-4xl font-bold text-white mb-2">{showConfetti ? 'CHALLENGE CRUSHED!' : 'TIME UP'}</h2>
          <p className="text-slate-400 mb-8 text-lg">
            You completed {reps} reps in {config.timeLimit - timeLeft} seconds.
          </p>
          <button 
            onClick={handleViewSummary}
            disabled={isFinishing}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-12 rounded-full shadow-lg transition-all transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isFinishing ? (
               <>
                 <Loader2 className="animate-spin" /> Saving...
               </>
            ) : (
              'Finish & Share'
            )}
          </button>
        </div>
      )}

      {/* Footer Stats */}
      {!isCompleted && (
        <div className="w-full bg-slate-800 rounded-2xl p-6 mb-6 flex justify-between items-center border border-slate-700">
          <div className="text-center w-1/2 border-r border-slate-700">
            <div className="text-xs text-slate-500 uppercase mb-1">Time Left</div>
            <div className={`text-3xl font-mono font-bold ${timeLeft < 10 ? 'text-rose-500' : 'text-white'}`}>
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </div>
          </div>
           <div className="text-center w-1/2 flex flex-col items-center justify-center">
             {isSpeaking && <VoiceVisualizer isActive={true} />}
             <div className="text-xs text-slate-500 uppercase mt-1">Companion Active</div>
           </div>
        </div>
      )}
    </div>
  );
};