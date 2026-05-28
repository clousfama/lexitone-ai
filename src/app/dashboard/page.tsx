'use client';

import { useState, useEffect, useCallback } from 'react';
import { getWords } from '@/app/actions/words';
import { DEMO_WORDS } from '@/lib/demo-data';
import { createClient } from '@/lib/supabase/client';
import MasteryStats from '@/components/MasteryStats';
import WordList from '@/components/WordList';
import AddWordForm from '@/components/AddWordForm';
import ImageUploader from '@/components/ImageUploader';
import { LogIn, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import type { Word } from '@/lib/types';

export default function DashboardPage() {
  const [words, setWords] = useState<Omit<Word, 'user_id' | 'created_at'>[]>([]);
  const [isDemo, setIsDemo] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showIngest, setShowIngest] = useState(false);

  const loadWords = useCallback(async () => {
    const supabase = createClient();
    if (supabase) {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setIsLoggedIn(true);
      }
    }

    try {
      const data = await getWords();
      if (data && data.length > 0) {
        const cleaned = data.map(({ user_id, created_at, ...rest }: Word) => rest);
        setWords(cleaned);
        setIsDemo(false);
        setIsLoggedIn(true);
      } else if (isLoggedIn) {
        setIsDemo(true);
        setWords(DEMO_WORDS);
      } else {
        setIsDemo(true);
        setWords(DEMO_WORDS);
      }
    } catch {
      setIsDemo(true);
      setWords(DEMO_WORDS);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    loadWords();
  }, [loadWords]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-white">Dashboard</h1>
        {isDemo && !isLoggedIn && (
          <div className="flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
            <AlertTriangle className="mt-0.5 shrink-0 text-amber-400" size={18} />
            <div>
              <p className="text-sm text-amber-300">
                Voce esta no modo demonstracao. Faca login para salvar palavras e progresso.
              </p>
              <Link
                href="/auth/login"
                className="mt-2 inline-flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-blue-500"
              >
                <LogIn size={14} />
                Entrar / Criar Conta
              </Link>
            </div>
          </div>
        )}
        {isDemo && isLoggedIn && (
          <p className="text-sm text-slate-400">
            Suas palavras aparecerao aqui. Adicione a primeira!
          </p>
        )}
        {!isDemo && (
          <p className="text-sm text-slate-400">
            Seu progresso de vocabulario.
          </p>
        )}
      </div>

      <div className="mb-8">
        <MasteryStats words={words} />
      </div>

      {isLoggedIn && (
        <div className="mb-6">
          <AddWordForm onWordAdded={loadWords} demo={false} />
        </div>
      )}

      {isLoggedIn && (
        <div className="mb-6">
          <button
            onClick={() => setShowIngest(!showIngest)}
            className="text-sm text-blue-400 hover:text-blue-300 transition"
          >
            {showIngest ? 'Fechar' : 'Abrir'} Smart Ingest (OCR)
          </button>
          {showIngest && (
            <div className="mt-3">
              <ImageUploader onComplete={loadWords} />
            </div>
          )}
        </div>
      )}

      <div>
        <h2 className="mb-3 text-lg font-semibold text-white">
          Vocabulario ({words.length})
        </h2>
        <WordList words={words} onRefresh={loadWords} demo={isDemo} />
      </div>
    </div>
  );
}
