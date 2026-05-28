'use client';

import { useState, useEffect, useCallback } from 'react';
import TrainingLab from '@/components/TrainingLab';
import { getWords } from '@/app/actions/words';
import { DEMO_WORDS } from '@/lib/demo-data';
import { LogIn } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import type { Word } from '@/lib/types';

export default function TrainingPage() {
  const [words, setWords] = useState<Omit<Word, 'user_id' | 'created_at'>[]>([]);
  const [isDemo, setIsDemo] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const loadWords = useCallback(async () => {
    const supabase = createClient();
    if (supabase) {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) setIsLoggedIn(true);
    }

    try {
      const data = await getWords();
      if (data && data.length > 0) {
        const cleaned = data.map(({ user_id, created_at, ...rest }: Word) => rest);
        setWords(cleaned);
        setIsDemo(false);
        setIsLoggedIn(true);
      } else if (isLoggedIn) {
        setWords(DEMO_WORDS);
        setIsDemo(true);
      } else {
        setWords(DEMO_WORDS);
        setIsDemo(true);
      }
    } catch {
      setWords(DEMO_WORDS);
      setIsDemo(true);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    loadWords();
  }, [loadWords]);

  return (
    <div className="flex flex-col items-center px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-white">
          Treino de Pronuncia
        </h1>
        <p className="text-sm text-slate-400">
          Clique no alto-falante para ouvir, depois no microfone para gravar.
          <br />
          Funciona melhor no <span className="text-blue-400">Chrome</span> ou{' '}
          <span className="text-blue-400">Edge</span>.
        </p>
        {isDemo && !isLoggedIn && (
          <Link
            href="/auth/login"
            className="mt-3 inline-flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            <LogIn size={14} />
            Faca login para treinar suas palavras
          </Link>
        )}
        {!isDemo && (
          <p className="mt-2 text-xs text-emerald-400">
            Treinando {words.length} palavras do seu vocabulario
          </p>
        )}
      </div>

      <TrainingLab words={words} demo={isDemo} />
    </div>
  );
}
