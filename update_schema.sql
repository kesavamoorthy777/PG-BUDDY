-- Create Bookings Table
create table if not exists public.bookings (
  id uuid default gen_random_uuid() primary key,
  property_id uuid references public.properties(id) not null,
  user_id uuid references public.profiles(id) not null,
  status text default 'pending', -- pending, confirmed, cancelled
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Saved Properties Table
create table if not exists public.saved_properties (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  property_id uuid references public.properties(id) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, property_id)
);

-- Enable RLS
alter table public.bookings enable row level security;
alter table public.saved_properties enable row level security;

-- Policies for Bookings
create policy "Users can view own bookings" on public.bookings for select using (auth.uid() = user_id);
create policy "Users can insert own bookings" on public.bookings for insert with check (auth.uid() = user_id);

-- Policies for Saved Properties
create policy "Users can view own saved properties" on public.saved_properties for select using (auth.uid() = user_id);
create policy "Users can insert own saved properties" on public.saved_properties for insert with check (auth.uid() = user_id);
create policy "Users can delete own saved properties" on public.saved_properties for delete using (auth.uid() = user_id);
