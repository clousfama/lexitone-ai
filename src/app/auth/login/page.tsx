'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Mail, Lock, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    const supabase = createClient();
    if (!supabase) {
      setError('Supabase nao configurado. Verifique as variaveis de ambiente.');
      setLoading(false);
      return;
    }

    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (signUpError) throw signUpError;
        setMessage('Conta criada! Verifique seu email para confirmar.');
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        window.location.href = '/dashboard';
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro na autenticacao';
      if (msg.includes('Invalid login')) {
        setError('Email ou senha incorretos.');
      } else if (msg.includes('already registered')) {
        setError('Este email ja esta cadastrado. Faca login.');
      } else if (msg.includes('Email not confirmed')) {
        setError('Email nao confirmado. Verifique sua caixa de entrada.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <h1 className="mb-2 text-center text-2xl font-bold text-white">
          {isSignUp ? 'Criar Conta' : 'Entrar'}
        </h1>
        <p className="mb-6 text-center text-sm text-slate-400">
          {isSignUp
            ? 'Crie sua conta para salvar seu progresso'
            : 'Acesse seu perfil de estudos'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              size={16}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div className="relative">
            <Lock
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              size={16}
            />
            <input
              type="password"
              placeholder="Senha (minimo 6 caracteres)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              required
              minLength={6}
            />
          </div>

          {error && <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-400">{error}</p>}
          {message && <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 font-medium text-white transition hover:bg-blue-500 disabled:bg-slate-700"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={16} />
            ) : isSignUp ? (
              'Criar Conta'
            ) : (
              'Entrar'
            )}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-slate-400">
          {isSignUp ? (
            <>
              Ja tem conta?{' '}
              <button
                onClick={() => { setIsSignUp(false); setError(null); setMessage(null); }}
                className="text-blue-400 hover:text-blue-300"
              >
                Entrar
              </button>
            </>
          ) : (
            <>
              Nao tem conta?{' '}
              <button
                onClick={() => { setIsSignUp(true); setError(null); setMessage(null); }}
                className="text-blue-400 hover:text-blue-300"
              >
                Criar Conta
              </button>
            </>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-slate-500 hover:text-slate-400"
          >
            Voltar ao inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
