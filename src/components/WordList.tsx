'use client';

import { Trash2, Volume2 } from 'lucide-react';
import { deleteWord } from '@/app/actions/words';
import type { Word } from '@/lib/types';

interface WordListProps {
  words: Omit<Word, 'user_id' | 'created_at'>[];
  onRefresh: () => void;
  demo?: boolean;
}

function getScoreColor(score: number): string {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 50) return 'bg-yellow-500';
  if (score > 0) return 'bg-orange-500';
  return 'bg-slate-600';
}

function getScoreLabel(score: number): string {
  if (score >= 80) return 'Mastered';
  if (score >= 50) return 'Learning';
  if (score > 0) return 'Review';
  return 'New';
}

export default function WordList({ words, onRefresh, demo }: WordListProps) {
  const handleDelete = async (id: string) => {
    if (demo) return;
    await deleteWord(id);
    onRefresh();
  };

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  if (words.length === 0) {
    return (
      <div className="rounded-lg border border-slate-800 bg-slate-900 p-8 text-center">
        <p className="text-slate-400">No words yet. Start adding your vocabulary!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {words.map((word) => (
        <div
          key={word.id}
          className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 p-3 transition hover:border-slate-700"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">{word.original_text}</span>
              <button
                onClick={() => speak(word.original_text)}
                className="text-slate-500 transition hover:text-blue-400"
              >
                <Volume2 size={14} />
              </button>
            </div>
            <p className="truncate text-sm text-slate-400">{word.translation}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs font-medium text-slate-400">
                {getScoreLabel(word.mastery_score)}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all ${getScoreColor(word.mastery_score)}`}
                    style={{ width: `${word.mastery_score}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {word.mastery_score}%
                </span>
              </div>
            </div>

            {!demo && (
              <button
                onClick={() => handleDelete(word.id)}
                className="text-slate-600 transition hover:text-rose-400"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
