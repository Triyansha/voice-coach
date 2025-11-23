import React from 'react';
import { Share2, CheckCircle, Home, Copy, Twitter, Facebook } from 'lucide-react';
import { WorkoutStats } from '../types';

interface WorkoutSummaryProps {
  stats: WorkoutStats;
  type: string;
  subType?: string;
  onHome: () => void;
}

export const WorkoutSummary: React.FC<WorkoutSummaryProps> = ({ stats, type, subType, onHome }) => {
  
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const shareText = `I just crushed a ${type} session with GeminiFit! 🔥\n\n📊 Duration: ${formatTime(stats.duration)}\n💓 Avg HR: ${stats.heartRate} BPM\n🔥 Burned: ${stats.calories} kcals\n\nCan you beat my score? #GeminiFit #AIWorkout`;

  const handleShare = async (platform: 'twitter' | 'facebook' | 'copy') => {
    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, '_blank');
    } else if (platform === 'facebook') {
      // Facebook requires a URL to share mostly, so we'd link to the app home
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://geminifit.app')}&quote=${encodeURIComponent(shareText)}`, '_blank');
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        alert('Stats copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Success Badge */}
      <div className="mb-6 relative">
        <div className="absolute inset-0 bg-emerald-500 blur-2xl opacity-20 rounded-full"></div>
        <CheckCircle className="w-24 h-24 text-emerald-400 relative z-10" />
      </div>

      <h1 className="text-4xl font-black text-white mb-2 text-center tracking-tight">WORKOUT COMPLETE</h1>
      <p className="text-slate-400 text-lg mb-10">Great job! Here's how you performed.</p>

      {/* Stats Card (Visually Distinct for "Sharing" vibe) */}
      <div className="w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl mb-8 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6 border-b border-slate-700/50 pb-4">
            <div>
              <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Activity Type</div>
              <div className="text-2xl font-bold text-white">{type} {subType && <span className="text-slate-400 font-normal">| {subType}</span>}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Time</div>
              <div className="text-xl font-mono text-white">{formatTime(stats.duration)}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-slate-800/50 rounded-xl">
              <div className="text-2xl font-bold text-rose-500">{stats.heartRate}</div>
              <div className="text-xs text-slate-400 uppercase mt-1">Avg BPM</div>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-xl">
              <div className="text-2xl font-bold text-orange-500">{stats.calories}</div>
              <div className="text-xs text-slate-400 uppercase mt-1">Calories</div>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-xl">
              <div className="text-2xl font-bold text-blue-500">{stats.zone}</div>
              <div className="text-xs text-slate-400 uppercase mt-1">Peak Zone</div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Actions */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="flex gap-2">
           <button 
             onClick={() => handleShare('twitter')}
             className="flex-1 bg-sky-500 hover:bg-sky-600 text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all"
           >
             <Twitter size={18} /> Tweet
           </button>
           <button 
             onClick={() => handleShare('facebook')}
             className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all"
           >
             <Facebook size={18} /> Share
           </button>
           <button 
             onClick={() => handleShare('copy')}
             className="bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-xl flex items-center justify-center transition-all"
             title="Copy to Clipboard"
           >
             <Copy size={18} />
           </button>
        </div>
        <button 
          onClick={onHome}
          className="w-full border border-slate-600 hover:bg-slate-800 text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all"
        >
          <Home size={18} /> Return to Dashboard
        </button>
      </div>

    </div>
  );
};