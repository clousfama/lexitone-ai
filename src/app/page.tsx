import Link from 'next/link';
import { Mic, BookOpen, Camera, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mb-6 rounded-full bg-blue-600/10 p-4">
          <Mic className="text-blue-500" size={40} />
        </div>

        <h1 className="mb-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          Pronunciation Excellence for{' '}
          <span className="text-blue-500">Tech Professionals</span>
        </h1>

        <p className="mb-8 max-w-lg text-lg text-slate-400">
          Master the pronunciation of false cognates and complex English terms
          using AI-powered real-time phonetic feedback. Built by developers, for
          developers.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/training"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            <Mic size={18} />
            Start Training
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-6 py-3 font-semibold text-slate-300 transition hover:bg-slate-700"
          >
            <BookOpen size={18} />
            View Dashboard
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl gap-6 px-6 pb-20 sm:grid-cols-3">
        <FeatureCard
          icon={<Mic size={24} />}
          title="AI Pronunciation"
          description="Listen to native TTS, record your attempt, and get instant color-coded feedback."
        />
        <FeatureCard
          icon={<Camera size={24} />}
          title="Smart Ingest"
          description="Upload photos of your notebook. GPT-4o extracts words automatically via OCR."
        />
        <FeatureCard
          icon={<TrendingUp size={24} />}
          title="Spaced Review"
          description="Algorithm prioritizes words you struggle with. Adaptive learning loop."
        />
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-600">
        LexiTone AI — MVP v1.0 — Built with Next.js + Supabase + OpenAI
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700">
      <div className="mb-3 text-blue-500">{icon}</div>
      <h3 className="mb-2 font-semibold text-white">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  );
}
