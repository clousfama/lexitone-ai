create table if not exists words (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  original_text text not null,
  translation text,
  phonetic text,
  mastery_score int default 0,
  last_failed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table words enable row level security;

create policy "Users can only access their own words"
  on words for all
  using (auth.uid() = user_id);

create or replace view priority_review_list as
select *
from words
order by
  mastery_score asc,
  last_failed_at desc nulls last,
  created_at desc;

create or replace function update_word_progress(p_word_id uuid, p_was_correct boolean)
returns void as $$
begin
  if p_was_correct then
    update words
    set mastery_score = least(mastery_score + 10, 100)
    where id = p_word_id;
  else
    update words
    set mastery_score = greatest(mastery_score - 15, 0),
        last_failed_at = now()
    where id = p_word_id;
  end if;
end;
$$ language plpgsql security definer;

insert into words (original_text, translation, phonetic) values
  ('Data', 'Dados', '/ˈdætə/'),
  ('Deception', 'Engano/Fraude', '/dɪˈsɛpʃən/'),
  ('Pretend', 'Fingir', '/prɪˈtɛnd/'),
  ('Push', 'Empurrar', '/pʊʃ/'),
  ('Archive', 'Arquivo', '/ˈɑːrkaɪv/'),
  ('Cache', 'Cache', '/kæʃ/'),
  ('Library', 'Biblioteca', '/ˈlaɪbrɛri/'),
  ('Variable', 'Variável', '/ˈvɛriəbəl/'),
  ('Resume', 'Currículo/Continuar', '/ˈrɛzʊmeɪ/'),
  ('Actually', 'Na verdade', '/ˈæktʃuəli/'),
  ('Recipe', 'Receita', '/ˈrɛsəpi/'),
  ('Parents', 'Pais', '/ˈpɛrənts/'),
  ('Expertise', 'Especialização', '/ˌɛkspɜːrˈtiːz/'),
  ('Policy', 'Política/Regra', '/ˈpɒlɪsi/'),
  ('Collaboration', 'Colaboração', '/kəˌlæbəˈreɪʃən/');
