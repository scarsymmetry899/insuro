-- Insuro · Supabase schema (see docs/04_DATA_MODEL.md)
-- Embedding dimension: 768 is the default here. If the chosen embedding model outputs a
-- different size, change vector(768) below AND the match_clauses() signature to match.

create extension if not exists vector;
create extension if not exists pgcrypto;

-- ---------- enums ----------
do $$ begin
  create type policy_category as enum ('health','motor','life','travel','accident','home','shop','cyber');
exception when duplicate_object then null; end $$;
do $$ begin
  create type clause_type as enum ('benefit','red_flag','fine_print','other');
exception when duplicate_object then null; end $$;
do $$ begin
  create type severity_level as enum ('high','medium','low');
exception when duplicate_object then null; end $$;

-- ---------- library ----------
create table if not exists insurers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  short_name text,
  segment text,                         -- life / general / standalone health (as listed by IRDAI)
  irdai_registration_no text,
  website text,
  created_at timestamptz default now()
);

create table if not exists policies (
  id uuid primary key default gen_random_uuid(),
  insurer_id uuid references insurers(id) on delete set null,
  name text not null,
  display_name text,                    -- optional short name used in the demo UI
  category policy_category not null,
  sub_category text,                    -- e.g. family_floater, two_wheeler_comprehensive
  uin text,                             -- IRDAI Unique Identification Number, if printed
  sum_insured_options numeric[],
  default_sum_insured numeric,
  premium_from numeric,
  claim_settlement_ratio numeric,       -- only if sourced
  claim_settlement_ratio_source text,
  source_url text,
  storage_path text,
  fetched_at timestamptz,
  version text,
  page_count int,
  clause_count int,
  insuro_score int check (insuro_score between 0 and 100),
  score_breakdown jsonb,                -- {coverage_breadth, red_flag_weight, value_for_money, claim_ease}
  verdict text,
  is_demo_fictional boolean default false,
  status text default 'ready',          -- queued / processing / ready / failed
  created_at timestamptz default now()
);

create table if not exists policy_clauses (
  id uuid primary key default gen_random_uuid(),
  policy_id uuid not null references policies(id) on delete cascade,
  clause_no text,
  heading text,
  page int,
  text text not null,
  embedding vector(768),
  type clause_type default 'other',
  group_name text,                      -- e.g. hospitalisation, waiting_period, room_rent
  severity severity_level,              -- for red flags
  title text,                           -- short label, e.g. "Room-rent cap: 1% / day"
  quote text,                           -- exact excerpt shown in UI (must be substring of text)
  explain_en text,
  explain_hi text,
  explain_te text,
  why_it_matters text,
  params jsonb,                         -- structured values, e.g. {"room_rent_pct":1} or {"copay_pct":20,"min_age":61}
  sort_order int,
  created_at timestamptz default now()
);
create index if not exists policy_clauses_policy_idx on policy_clauses(policy_id);
create index if not exists policy_clauses_embedding_idx on policy_clauses using hnsw (embedding vector_cosine_ops);

create table if not exists scenarios (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,             -- cataract, knee, dengue, heart, bike, trip_delay
  label text not null,
  category policy_category,
  sample_bill numeric,
  notes text
);

create table if not exists cover_value_results (
  id uuid primary key default gen_random_uuid(),
  policy_id uuid not null references policies(id) on delete cascade,
  scenario_id uuid references scenarios(id) on delete cascade,
  sum_insured numeric,
  bill_amount numeric,
  effective_payout numeric,
  breakdown jsonb,                      -- [{label, amount, clause_no, page}]
  is_sample_estimate boolean default true,
  created_at timestamptz default now()
);

-- ---------- users ----------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  city text,
  preferred_language text default 'en', -- en / hi / te
  protection_score int,
  is_demo boolean default false,
  created_at timestamptz default now()
);

create table if not exists consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  purpose text not null,                -- policy_analysis / claim_documents / voice
  granted boolean not null,
  granted_at timestamptz default now()
);

create table if not exists family_members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  name text,
  relation text,
  age int,
  is_nominee boolean default false
);

create table if not exists user_policies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  policy_id uuid references policies(id) on delete set null,
  nickname text,
  sum_insured numeric,
  premium numeric,
  start_date date,
  renewal_date date,
  insured_members uuid[],
  upload_path text,
  created_at timestamptz default now()
);

-- ---------- buy ----------
create table if not exists quotes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  transcript text,
  language text,
  needs jsonb,
  recommended_policy_id uuid references policies(id),
  base_price numeric,
  gst numeric,
  final_price numeric,
  locked_until timestamptz,
  created_at timestamptz default now()
);

-- ---------- claims ----------
create table if not exists claims (
  id uuid primary key default gen_random_uuid(),
  claim_no text unique,                 -- e.g. CLM-2048
  user_id uuid references profiles(id) on delete cascade,
  user_policy_id uuid references user_policies(id) on delete set null,
  family_member_id uuid references family_members(id),
  description text,
  language text,
  claim_type text,                      -- cashless / reimbursement
  ai_assessment jsonb,                  -- covered, payout estimate, included, excluded, watchouts, steps, citations
  estimated_payout numeric,
  status text default 'draft',
  created_at timestamptz default now()
);

create table if not exists claim_steps (
  id uuid primary key default gen_random_uuid(),
  claim_id uuid not null references claims(id) on delete cascade,
  step_no int not null,
  title text not null,
  owner_initials text,
  owner_role text,
  due_date date,
  status text default 'pending',        -- done / current / pending / action_needed
  note text
);

create table if not exists claim_documents (
  id uuid primary key default gen_random_uuid(),
  claim_id uuid references claims(id) on delete cascade,
  kind text,                            -- discharge_summary / final_bill / rejection_letter ...
  storage_path text,
  required boolean default true,
  check_status text default 'pending',  -- passed / fix_needed / pending
  check_issues jsonb,                   -- [{type:'blurry'|'date_mismatch'|..., detail}]
  created_at timestamptz default now()
);

-- ---------- advocate ----------
create table if not exists regulations (
  id uuid primary key default gen_random_uuid(),
  authority text default 'IRDAI',
  title text not null,
  reference text,                       -- circular / regulation number if known
  excerpt text,
  source_url text,
  published_on date
);

create table if not exists advocate_letters (
  id uuid primary key default gen_random_uuid(),
  claim_id uuid references claims(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  letter_type text,                     -- claim_notice / query_reply / grievance / bima_bharosa / ombudsman / rejection_reply
  tone text,                            -- polite / firm / formal
  language text,
  input_letter_path text,
  extracted_reasons jsonb,
  arguments jsonb,                      -- [{reason, rebuttal, strength, citations:[{clause_no,page}|{regulation_id}], evidence_needed:[]}]
  subject text,
  body text,
  status text default 'draft',          -- draft / reviewed (never "sent by Insuro")
  created_at timestamptz default now()
);

-- ---------- renewals, merchants ----------
create table if not exists mandates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  user_policy_id uuid references user_policies(id) on delete cascade,
  amount numeric,
  frequency text,
  max_amount numeric,
  next_debit date,
  masked_id text,
  status text default 'active',         -- active / paused / cancelled
  recheck jsonb,                        -- red-flag re-check result
  debit_history jsonb default '[]',
  is_simulated boolean default true
);

create table if not exists merchants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  shop_name text,
  city text,
  staff_count int,
  verified boolean default false,
  covers jsonb,                         -- {fire_stock:true, burglary:true, upi_fraud:false, cash:true}
  monthly_premium numeric
);

-- ---------- assistant, logs ----------
create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  module text,                          -- ask / quote / claim_helper / advocate
  language text,
  transcript jsonb,                     -- [{role, text, at}]
  citations jsonb,
  created_at timestamptz default now()
);

create table if not exists ai_logs (
  id uuid primary key default gen_random_uuid(),
  feature text,
  model text,
  input_summary text,
  output jsonb,
  citations_verified boolean,
  latency_ms int,
  error text,
  created_at timestamptz default now()
);

-- ---------- retrieval ----------
create or replace function match_clauses(
  query_embedding vector(768),
  match_count int default 8,
  filter_policy_ids uuid[] default null
) returns table (id uuid, policy_id uuid, clause_no text, page int, text text, type clause_type, similarity float)
language sql stable as $$
  select c.id, c.policy_id, c.clause_no, c.page, c.text, c.type,
         1 - (c.embedding <=> query_embedding) as similarity
  from policy_clauses c
  where c.embedding is not null
    and (filter_policy_ids is null or c.policy_id = any(filter_policy_ids))
  order by c.embedding <=> query_embedding
  limit match_count;
$$;

-- ---------- RLS ----------
-- Enable RLS on user-owned tables. Library tables are publicly readable.
alter table policies enable row level security;
alter table policy_clauses enable row level security;
alter table insurers enable row level security;
alter table regulations enable row level security;
drop policy if exists "library read policies" on policies;
create policy "library read policies" on policies for select using (true);
drop policy if exists "library read clauses" on policy_clauses;
create policy "library read clauses" on policy_clauses for select using (true);
drop policy if exists "library read insurers" on insurers;
create policy "library read insurers" on insurers for select using (true);
drop policy if exists "read regulations" on regulations;
create policy "read regulations" on regulations for select using (true);

alter table profiles enable row level security;
alter table user_policies enable row level security;
alter table claims enable row level security;
alter table advocate_letters enable row level security;
drop policy if exists "own profile" on profiles;
create policy "own profile" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "own user_policies" on user_policies;
create policy "own user_policies" on user_policies for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own claims" on claims;
create policy "own claims" on claims for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own letters" on advocate_letters;
create policy "own letters" on advocate_letters for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- For the demo, server routes may use the service-role key (server only) with a seeded demo user.
