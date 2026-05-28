'use server';

import { createClient } from '@/lib/supabase/server';
import type { Word } from '@/lib/types';

interface WordDetails {
  translation: string;
  phonetic: string;
}

async function fetchWordDetails(word: string): Promise<WordDetails> {
  const details: WordDetails = { translation: '', phonetic: '' };

  try {
    const dictRes = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
      { signal: AbortSignal.timeout(5000) }
    );

    if (dictRes.ok) {
      const data = await dictRes.json();
      const entry = data[0];
      if (entry?.phonetic) {
        details.phonetic = entry.phonetic;
      } else if (entry?.phonetics) {
        const withText = entry.phonetics.find((p: { text?: string }) => p.text);
        if (withText) details.phonetic = withText.text;
      }
    }
  } catch {
    // dictionary API unavailable
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (apiKey) {
    try {
      const aiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'Voce e um especialista em falsos cognatos entre ingles e portugues brasileiro. Para cada palavra, priorize o significado que confunde falantes de portugues (ex: "kind" = "tipo/especie", nao "gentil"; "data" = "dados/informacoes", nao "data"; "pretend" = "fingir", nao "pretender"). Liste TODOS os significados possiveis separados por barra.',
            },
            {
              role: 'user',
              content: `Traduza a palavra inglesa "${word}" para portugues brasileiro, priorizando falsos cognatos e significados que confundem brasileiros. Tambem forneça a transcrição fonetica IPA. Retorne APENAS JSON valido: {"translation": "traducao com todos os significados", "phonetic": "/fonetica/"}`,
            },
          ],
          response_format: { type: 'json_object' },
          max_tokens: 150,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (aiRes.ok) {
        const aiData = await aiRes.json();
        const parsed = JSON.parse(aiData.choices[0].message.content || '{}');
        if (parsed.translation) details.translation = parsed.translation;
        if (parsed.phonetic && !details.phonetic) details.phonetic = parsed.phonetic;
      }
    } catch {
      // OpenAI unavailable
    }
  }

  return details;
}

export async function getWords(): Promise<Word[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from('words')
    .select('*')
    .eq('user_id', user.id)
    .order('mastery_score', { ascending: true });

  if (error) {
    console.error('Error fetching words:', error);
    return [];
  }

  return data as Word[];
}

export async function addWordSmart(originalText: string): Promise<Word | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const details = await fetchWordDetails(originalText.trim());

  const { data, error } = await supabase
    .from('words')
    .insert({
      original_text: originalText.trim(),
      translation: details.translation || null,
      phonetic: details.phonetic || null,
      user_id: user.id,
      mastery_score: 0,
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding word:', error);
    return null;
  }

  return data as Word;
}

export async function addWord(word: { original_text: string; translation?: string; phonetic?: string; user_id?: string }): Promise<Word | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('words')
    .insert({ ...word, user_id: user.id })
    .select()
    .single();

  if (error) {
    console.error('Error adding word:', error);
    return null;
  }

  return data as Word;
}

export async function deleteWord(wordId: string): Promise<boolean> {
  const supabase = await createClient();
  if (!supabase) return false;

  const { error } = await supabase
    .from('words')
    .delete()
    .eq('id', wordId);

  if (error) {
    console.error('Error deleting word:', error);
    return false;
  }

  return true;
}
