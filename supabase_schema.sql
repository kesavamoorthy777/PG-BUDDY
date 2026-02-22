-- Create Profile table (extends auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade not null primary key,
  email text,
  full_name text,
  avatar_url text,
  phone_number text,
  role text default 'user', -- 'user' or 'owner'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Properties Table
create table public.properties (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references public.profiles(id),
  title text not null,
  description text,
  price integer not null,
  deposit integer,
  location text not null,
  city text,
  amenities text[], -- Array of strings e.g. ['WiFi', 'AC']
  images text[], -- Array of image URLs
  is_verified boolean default false,
  beds_available integer default 1,
  rating numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.properties enable row level security;

-- Policies
-- Profiles: Anyone can view, User can update own
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert their own profile" on public.profiles for insert with check (auth.uid() = id);

-- Properties: Anyone can view, Authenticated users can create
create policy "Properties are viewable by everyone" on public.properties for select using (true);
create policy "Authenticated users can insert properties" on public.properties for insert with check (auth.role() = 'authenticated');
