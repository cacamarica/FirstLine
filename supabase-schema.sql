-- Run this in Supabase dashboard > SQL editor

-- Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  plan text not null default 'free',
  credits integer not null default 25,
  stripe_customer_id text,
  created_at timestamptz default now()
);

-- Auto-create profile on signup with 25 free credits
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Atomic credit deduction (prevents going negative)
create or replace function public.deduct_credit(user_id uuid)
returns void language plpgsql security definer
as $$
begin
  update public.profiles
  set credits = credits - 1
  where id = user_id and credits > 0;
end;
$$;

-- RLS
alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);
