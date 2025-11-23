import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  colorClass: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, subtitle, icon: Icon, colorClass }) => {
  return (
    <div className={`bg-slate-800 rounded-xl p-5 border border-slate-700 relative overflow-hidden group`}>
      <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${colorClass}`}>
        <Icon size={64} />
      </div>
      <div className="flex items-center mb-2">
        <div className={`p-2 rounded-lg bg-slate-900 ${colorClass} mr-3`}>
          <Icon size={20} />
        </div>
        <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
      </div>
      <div className="relative z-10">
        <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        {subtitle && <div className="text-slate-500 text-xs mt-1">{subtitle}</div>}
      </div>
    </div>
  );
};