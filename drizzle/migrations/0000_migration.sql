create type public.app_role as enum ('owner', 'admin');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create or replace function public.is_staff(_user_id uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id) $$;

create policy "Users see own roles, owners see all" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'owner'));

-- First account ever created becomes the project owner.
create or replace function public.assign_first_owner()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if not exists (select 1 from public.user_roles where role = 'owner') then
    insert into public.user_roles (user_id, role) values (new.id, 'owner');
  end if;
  return new;
end $$;
create trigger on_auth_user_created_assign_owner after insert on auth.users
  for each row execute function public.assign_first_owner();

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  locale text not null default 'ar',
  full_name text not null,
  client_type text not null,
  company_name text,
  phone text not null,
  email text,
  service text not null,
  location text not null,
  property_type text not null,
  area text,
  budget text,
  description text not null,
  status text not null default 'new',
  ai_score int,
  ai_summary text,
  ai_reasons text[],
  worth_call boolean,
  ai_error text
);
grant select, update, delete on public.quote_requests to authenticated;
grant all on public.quote_requests to service_role;
alter table public.quote_requests enable row level security;
create policy "Staff read requests" on public.quote_requests for select to authenticated using (public.is_staff(auth.uid()));
create policy "Staff update requests" on public.quote_requests for update to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));
create policy "Staff delete requests" on public.quote_requests for delete to authenticated using (public.is_staff(auth.uid()));

create table public.site_settings (
  id int primary key default 1 check (id = 1),
  phone text, whatsapp text, email text, facebook text, instagram text,
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "Anyone reads settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Staff update settings" on public.site_settings for update to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));
insert into public.site_settings (id, phone, whatsapp, email, facebook, instagram)
values (1, '011-4911-4444', 'https://wa.me/201149114444', 'Pitco2004@gmail.com', 'https://www.facebook.com/', 'https://www.instagram.com/');