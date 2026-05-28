'use client';

import { useState, useCallback } from 'react';
import { Play, Mic, CheckCircle2, XCircle, SkipForward, RotateCcw } from 'lucide-react';
import { submitProgress } from '@/app/actions/progress';
import type { Word, FeedbackStatus } from '@/lib/types';

interface TrainingLabProps {
  words: Omit<Word, 'user_id' | 'created_at'>[];
  demo?: boolean;
}

export default function TrainingLab({ words, demo }: TrainingLabProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackStatus>('idle');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [score, setScore] = useState(0);

  const word = words[currentIndex];

  const speak = useCallback(() => {
    if (!word) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word.original_text);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }, [word]);

  const startListening = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      alert('Browser does not support speech recognition. Use Chrome or Edge.');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognitionAPI as any)();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    recognition.onstart = () => {
      setIsRecording(true);
      setFeedback('listening');
      setTranscript('');
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const results = event.results[0];
      const spoken = results[0].transcript.toLowerCase().trim();
      const expected = word.original_text.toLowerCase().trim();
      setTranscript(spoken);

      let matched = spoken === expected;
      if (!matched) {
        for (let i = 1; i < results.length; i++) {
          if (results[i].transcript.toLowerCase().trim() === expected) {
            matched = true;
            break;
          }
        }
      }

      if (matched) {
        setFeedback('success');
        setScore((s) => s + 10);
        if (!demo) {
          submitProgress(word.id, true).catch(console.error);
        }
      } else {
        setFeedback('error');
        if (!demo) {
          submitProgress(word.id, false).catch(console.error);
        }
      }
    };

    recognition.onerror = () => {
      setIsRecording(false);
      setFeedback('error');
    };

    recognition.start();
  }, [word, demo]);

  const nextWord = () => {
    setFeedback('idle');
    setTranscript('');
    setCurrentIndex((i) => (i + 1) % words.length);
  };

  const resetSession = () => {
    setCurrentIndex(0);
    setFeedback('idle');
    setTranscript('');
    setScore(0);
  };

  if (!word) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
        <p className="text-slate-400">No words available. Add some words to start training!</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl max-w-md w-full text-center">
      <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
        <span>
          {currentIndex + 1} / {words.length}
        </span>
        <span className="font-mono text-blue-400">Score: {score}</span>
      </div>

      <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-1.5 rounded-full bg-blue-600 transition-all duration-500"
          style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
        />
      </div>

      <h2 className="mb-2 text-4xl font-bold tracking-tight text-white">
        {word.original_text}
      </h2>
      {word.phonetic && (
        <p className="mb-1 font-mono text-sm text-blue-400">{word.phonetic}</p>
      )}
      {word.translation && (
        <p className="mb-6 italic text-slate-400">{word.translation}</p>
      )}

      <div className="mb-6 flex justify-center gap-4">
        <button
          onClick={speak}
          className="rounded-full bg-blue-600 p-4 shadow-lg shadow-blue-900/20 transition hover:bg-blue-500"
          title="Listen to pronunciation"
        >
          <Play className="fill-white text-white" size={24} />
        </button>

        <button
          onClick={startListening}
          disabled={isRecording}
          className={`rounded-full p-4 shadow-lg transition ${
            isRecording
              ? 'animate-pulse bg-red-600'
              : 'bg-slate-700 hover:bg-slate-600'
          }`}
          title="Record your pronunciation"
        >
          <Mic className="text-white" size={24} />
        </button>
      </div>

      {transcript && (
        <p className="mb-4 text-sm text-slate-500">
          You said: <span className="text-white">&quot;{transcript}&quot;</span>
        </p>
      )}

      {feedback === 'success' && (
        <div className="flex animate-bounce items-center justify-center gap-2 text-emerald-400">
          <CheckCircle2 size={20} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Perfect Pronunciation!
          </span>
        </div>
      )}
      {feedback === 'error' && (
        <div className="flex items-center justify-center gap-2 text-rose-400">
          <XCircle size={20} />
          <span className="text-sm font-semibold uppercase tracking-wider">Try Again</span>
        </div>
      )}
      {feedback === 'listening' && (
        <div className="flex items-center justify-center gap-2 text-amber-400">
          <Mic size={20} className="animate-pulse" />
          <span className="text-sm font-semibold uppercase tracking-wider">Listening...</span>
        </div>
      )}

      <div className="mt-6 flex justify-center gap-2">
        <button
          onClick={nextWord}
          className="flex items-center gap-1 rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-700"
        >
          <SkipForward size={14} /> Next
        </button>
        <button
          onClick={resetSession}
          className="flex items-center gap-1 rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-700"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </div>
  );
}
