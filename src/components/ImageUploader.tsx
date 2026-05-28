'use client';

import { useState, useRef } from 'react';
import { Camera, Loader2, Sparkles, Upload } from 'lucide-react';
import { ingestNotebookImage } from '@/app/actions/ingest';

export default function ImageUploader({ onComplete }: { onComplete: () => void }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const words = await ingestNotebookImage(formData);
      setResult(`${words.length} words extracted successfully!`);
      onComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleFileSelect(file);
    }
  };

  return (
    <div
      className="rounded-xl border-2 border-dashed border-slate-700 bg-slate-900/50 p-6"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="rounded-full bg-slate-800 p-4 text-blue-400">
          <Camera size={32} />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-white">
            Sync Physical Notebook
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Upload a photo of your word list for AI extraction
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileSelect(file);
          }}
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition hover:bg-blue-500 disabled:bg-slate-700"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Analyzing Handwriting...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Start Smart Ingest
            </>
          )}
        </button>

        <p className="text-xs text-slate-500">
          Or drag and drop an image here
        </p>

        {result && (
          <p className="text-sm font-medium text-emerald-400">{result}</p>
        )}
        {error && (
          <p className="text-sm text-rose-400">{error}</p>
        )}
      </div>
    </div>
  );
}
