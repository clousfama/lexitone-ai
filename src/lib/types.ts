export interface Word {
  id: string;
  user_id: string;
  original_text: string;
  translation: string | null;
  phonetic: string | null;
  mastery_score: number;
  last_failed_at: string | null;
  created_at: string;
}

export interface WordInsert {
  original_text: string;
  translation?: string;
  phonetic?: string;
  user_id?: string;
}

export interface IngestResult {
  words: Array<{
    original_text: string;
    translation: string;
  }>;
}

export type FeedbackStatus = 'success' | 'error' | 'idle' | 'listening';
