'use client';

import { useState, useEffect, useCallback } from 'react';
import { getWords } from '@/app/actions/words';
import { DEMO_WORDS } from '@/lib/demo-data';
import MasteryStats from '@/components/MasteryStats';
import WordList from '@/components/WordList';
import AddWordForm from '@/components/AddWordForm';
import ImageUploader from '@/components/ImageUploader';
import type { Word } from '@/lib/types';

export default function DashboardPage() {
  const [words, setWords] = useState<Omit<Word, 'user_id' | 'created_at'>[]>([]);
  const [isDemo, setIsDemo] = useState(true);
  const [showIngest, setShowIngest] = useState(false);

  const loadWords = useCallback(async () => {
    try {
      const data = await getWords();
      if (data && data.length > 0) {
        const cleaned = data.map(({ user_id, created_at, ...rest }) => rest);
        setWords(cleaned);
        setIsDemo(false);
      } else if (data && data.length === 0) {
        setIsDemo(true);
        setWords(DEMO_WORDS);
      }
    } catch {
      setIsDemo(true);
      setWords(DEMO_WORDS);
    }
  }, []);

  useEffect(() => {
    loadWords();
  }, [loadWords]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-white">Dashboard</h1>
        {isDemo ? (
          <p className="text-sm text-amber-400">
            Demo mode — Connect Supabase to persist your progress. Using {words.length}{' '}
            pre-loaded tech words.
          </p>
        ) : (
          <p className="text-sm text-slate-400">
            Your vocabulary progress at a glance.
          </p>
        )}
      </div>

      <div className="mb-8">
        <MasteryStats words={words} />
      </div>

      <div className="mb-6">
        <AddWordForm onWordAdded={loadWords} demo={isDemo} />
      </div>

      <div className="mb-6">
        <button
          onClick={() => setShowIngest(!showIngest)}
          className="text-sm text-blue-400 hover:text-blue-300 transition"
        >
          {showIngest ? 'Hide' : 'Show'} Smart Ingest (OCR)
        </button>
        {showIngest && (
          <div className="mt-3">
            <ImageUploader onComplete={loadWords} />
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-white">
          Vocabulary ({words.length})
        </h2>
        <WordList words={words} onRefresh={loadWords} demo={isDemo} />
      </div>
    </div>
  );
}
