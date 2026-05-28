'use server';

import { createClient } from '@/lib/supabase/server';
import type { Word } from '@/lib/types';

export async function ingestNotebookImage(formData: FormData): Promise<Word[]> {
  const supabase = await createClient();
  if (!supabase) throw new Error('Supabase not configured');

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authorized');

  const file = formData.get('image') as File;
  if (!file) throw new Error('No image provided');

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const base64 = buffer.toString('base64');
  const mimeType = file.type;
  const dataUrl = `data:${mimeType};base64,${base64}`;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OpenAI API key not configured');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Extract English words and their Portuguese translations from this image. Return ONLY valid JSON in this format: {"words": [{"original_text": "word", "translation": "tradução"}]}. If you cannot read any words, return {"words": []}.',
            },
            {
              type: 'image_url',
              image_url: { url: dataUrl },
            },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 1000,
    }),
  });

  const result = await response.json();
  const content = JSON.parse(result.choices[0].message.content || '{"words":[]}');

  const wordsToInsert = content.words.map((w: { original_text: string; translation: string }) => ({
    ...w,
    user_id: user.id,
    mastery_score: 0,
  }));

  const { data, error } = await supabase
    .from('words')
    .insert(wordsToInsert)
    .select();

  if (error) throw error;
  return data as Word[];
}
