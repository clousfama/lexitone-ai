import { TrendingUp, AlertCircle, Target, Flame } from 'lucide-react';
import type { Word } from '@/lib/types';

interface MasteryStatsProps {
  words: Omit<Word, 'user_id' | 'created_at'>[];
}

export default function MasteryStats({ words }: MasteryStatsProps) {
  if (words.length === 0) {
    return (
      <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-center">
        <p className="text-slate-400">Add words to see your stats</p>
      </div>
    );
  }

  const avgMastery = words.reduce((acc, w) => acc + w.mastery_score, 0) / words.length;
  const reviewQueue = words.filter((w) => w.mastery_score < 50).length;
  const mastered = words.filter((w) => w.mastery_score >= 80).length;
  const accuracy = avgMastery.toFixed(1);

  const stats = [
    {
      label: 'Global Accuracy',
      value: `${accuracy}%`,
      icon: Target,
      color: 'text-blue-400',
    },
    {
      label: 'Review Queue',
      value: `${reviewQueue}`,
      subtitle: 'words',
      icon: AlertCircle,
      color: 'text-rose-400',
    },
    {
      label: 'Mastered',
      value: `${mastered}`,
      subtitle: 'words',
      icon: TrendingUp,
      color: 'text-emerald-400',
    },
    {
      label: 'Total Words',
      value: `${words.length}`,
      icon: Flame,
      color: 'text-amber-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(({ label, value, subtitle, icon: Icon, color }) => (
        <div
          key={label}
          className="rounded-lg border border-slate-800 bg-slate-900 p-4"
        >
          <div className="flex items-center gap-2">
            <Icon className={`${color}`} size={14} />
            <span className="text-xs font-bold uppercase text-slate-500">
              {label}
            </span>
          </div>
          <div className={`mt-1 font-mono text-2xl ${color}`}>
            {value}
            {subtitle && (
              <span className="ml-1 text-xs text-slate-500">{subtitle}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
