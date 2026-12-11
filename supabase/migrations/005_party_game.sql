-- HitPay Christmas Party: live phone answers for the solo games
create table if not exists public.party_state (
  id int primary key default 1 check (id = 1),
  question_id text,
  open boolean not null default false,
  updated_at timestamptz not null default now()
);
insert into public.party_state (id) values (1) on conflict (id) do nothing;

create table if not exists public.party_answers (
  id bigserial primary key,
  question_id text not null,
  email text not null,
  name text not null,
  answer text not null,
  points int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (question_id, email)
);
create index if not exists party_answers_q on public.party_answers (question_id);

-- Only the server (service role) touches these tables
alter table public.party_state enable row level security;
alter table public.party_answers enable row level security;
