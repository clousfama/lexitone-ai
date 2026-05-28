'use client';

import { useState } from 'react';
import { Plus, Loader2, Sparkles } from 'lucide-react';
import { addWordSmart } from '@/app/actions/words';

interface AddWordFormProps {
  onWordAdded: () => void;
  demo?: boolean;
}

export default function AddWordForm({ onWordAdded, demo }: AddWordFormProps) {
  const [originalText, setOriginalText] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalText.trim()) return;

    if (demo) {
      setStatus('Connect Supabase to add custom words.');
      setOriginalText('');
      setTimeout(() => setStatus(null), 3000);
      return;
    }

    setLoading(true);
        setStatus('Buscando traducao e fonetica...');

    try {
      const result = await addWordSmart(originalText.trim());
      if (result) {
        setStatus(`"${result.original_text}" adicionada! Traducao: ${result.translation || '—'}`);
        setOriginalText('');
        onWordAdded();
      } else {
        setStatus('Erro ao adicionar. Voce esta logado?');
      }
    } catch {
      setStatus('Erro ao adicionar palavra.');
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 4000);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder="Digite uma palavra em ingles..."
          value={originalText}
          onChange={(e) => setOriginalText(e.target.value)}
          className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          required
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !originalText.trim()}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500 disabled:bg-slate-700"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Adicionando...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Adicionar
            </>
          )}
        </button>
      </form>
      {status && (
        <p className={`mt-2 text-sm ${status.includes('adicionada') ? 'text-emerald-400' : 'text-amber-400'}`}>
          {status}
        </p>
      )}
    </div>
  );
}
