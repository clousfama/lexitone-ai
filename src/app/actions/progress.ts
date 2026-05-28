'use server';

import { createClient } from '@/lib/supabase/server';

export async function submitProgress(wordId: string, wasCorrect: boolean) {
  const supabase = await createClient();
  if (!supabase) return;

  const { error } = await supabase.rpc('update_word_progress', {
    p_word_id: wordId,
    p_was_correct: wasCorrect,
  });

  if (error) {
    console.error('Error updating progress:', error);
  }
}
