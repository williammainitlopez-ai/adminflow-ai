-- AdminFlow AI: first database structure.
-- Every table belongs to an organization, and row level security (RLS) makes sure
-- people only see data from organizations they are members of.

create schema if not exists private;

create type public.member_role as enum ('owner', 'admin', 'member');
create type public.task_status as enum ('open', 'in_progress', 'done');
create type public.task_priority as enum ('low', 'normal', 'high');
create type public.integration_provider as enum ('microsoft', 'google');
create type public.integration_status as enum ('connected', 'needs_attention', 'disconnected');

-- Tables ---------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organization_members (
  organization_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role public.member_role not null default 'member',
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);
create index organization_members_user_id_idx on public.organization_members (user_id);

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, name),
  unique (organization_id, id)
);

-- The two-column links below stop a task from pointing at a department or person
-- in a different organization.
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  department_id uuid,
  assignee_id uuid,
  created_by uuid default auth.uid() references public.profiles (id) on delete set null,
  title text not null check (char_length(trim(title)) between 1 and 300),
  notes text not null default '',
  status public.task_status not null default 'open',
  priority public.task_priority not null default 'normal',
  due_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (organization_id, department_id)
    references public.departments (organization_id, id) on delete set null (department_id),
  foreign key (organization_id, assignee_id)
    references public.organization_members (organization_id, user_id)
    on delete set null (assignee_id)
);
create index tasks_organization_status_due_idx on public.tasks (organization_id, status, due_on);
create index tasks_department_idx on public.tasks (organization_id, department_id);
create index tasks_assignee_idx on public.tasks (organization_id, assignee_id);
create index tasks_created_by_idx on public.tasks (created_by);

-- Records which accounts are connected. Access tokens must never be stored here,
-- because signed-in people can read their own rows. Tokens will go in encrypted,
-- server-only storage when the integrations are built.
create table public.integration_connections (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null,
  user_id uuid not null,
  provider public.integration_provider not null,
  account_email text not null,
  status public.integration_status not null default 'connected',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, user_id, provider, account_email),
  foreign key (organization_id, user_id)
    references public.organization_members (organization_id, user_id) on delete cascade
);

-- Helper functions -----------------------------------------------------------

create function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_updated_at before update on public.profiles
  for each row execute function private.set_updated_at();
create trigger set_updated_at before update on public.organizations
  for each row execute function private.set_updated_at();
create trigger set_updated_at before update on public.departments
  for each row execute function private.set_updated_at();
create trigger set_updated_at before update on public.tasks
  for each row execute function private.set_updated_at();
create trigger set_updated_at before update on public.integration_connections
  for each row execute function private.set_updated_at();

-- Gives every new account a profile.
create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

-- These run with extra rights so that the membership rules don't check themselves in a loop.
create function private.is_member(org uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.organization_members m
    where m.organization_id = org and m.user_id = (select auth.uid())
  );
$$;

create function private.is_admin(org uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.organization_members m
    where m.organization_id = org
      and m.user_id = (select auth.uid())
      and m.role in ('owner', 'admin')
  );
$$;

create function private.shares_organization(other_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_members mine
    join public.organization_members theirs using (organization_id)
    where mine.user_id = (select auth.uid()) and theirs.user_id = other_user
  );
$$;

-- Creates an organization and makes the signed-in person its owner, in one step.
create function public.create_organization(organization_name text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_id uuid;
begin
  if auth.uid() is null then
    raise exception 'You must be signed in to create an organization';
  end if;
  insert into public.organizations (name) values (trim(organization_name)) returning id into new_id;
  insert into public.organization_members (organization_id, user_id, role)
  values (new_id, auth.uid(), 'owner');
  return new_id;
end;
$$;

-- Row level security ---------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.departments enable row level security;
alter table public.tasks enable row level security;
alter table public.integration_connections enable row level security;

create policy "Read own and colleagues' profiles" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or private.shares_organization(id));
create policy "Update own profile" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "Members read their organization" on public.organizations
  for select to authenticated using (private.is_member(id));
create policy "Admins update their organization" on public.organizations
  for update to authenticated using (private.is_admin(id)) with check (private.is_admin(id));

-- Adding, changing and removing members is left out on purpose. It arrives with
-- invitations, which need rules such as "an admin can't make themselves the owner".
create policy "Members read the member list" on public.organization_members
  for select to authenticated using (private.is_member(organization_id));

create policy "Members read departments" on public.departments
  for select to authenticated using (private.is_member(organization_id));
create policy "Admins add departments" on public.departments
  for insert to authenticated with check (private.is_admin(organization_id));
create policy "Admins update departments" on public.departments
  for update to authenticated
  using (private.is_admin(organization_id)) with check (private.is_admin(organization_id));
create policy "Admins delete departments" on public.departments
  for delete to authenticated using (private.is_admin(organization_id));

create policy "Members read tasks" on public.tasks
  for select to authenticated using (private.is_member(organization_id));
create policy "Members add tasks as themselves" on public.tasks
  for insert to authenticated
  with check (private.is_member(organization_id) and created_by = (select auth.uid()));
create policy "Members update tasks" on public.tasks
  for update to authenticated
  using (private.is_member(organization_id)) with check (private.is_member(organization_id));
create policy "Creators and admins delete tasks" on public.tasks
  for delete to authenticated
  using (
    private.is_member(organization_id)
    and (created_by = (select auth.uid()) or private.is_admin(organization_id))
  );

-- The server creates and updates connections after a sign-in with the provider.
create policy "Read own connections" on public.integration_connections
  for select to authenticated using (user_id = (select auth.uid()));

-- Permissions ----------------------------------------------------------------
-- Start from nothing, then allow only what the rules above cover. Signed-out
-- visitors get no access. Columns such as created_by can't be changed later.

revoke all on all tables in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
revoke execute on all functions in schema private from public, anon, authenticated;

grant usage on schema public, private to authenticated;
grant execute on function private.is_member(uuid) to authenticated;
grant execute on function private.is_admin(uuid) to authenticated;
grant execute on function private.shares_organization(uuid) to authenticated;
grant execute on function public.create_organization(text) to authenticated;

grant select, update (full_name) on public.profiles to authenticated;
grant select, update (name) on public.organizations to authenticated;
grant select on public.organization_members to authenticated;
grant select, insert, update (name), delete on public.departments to authenticated;
grant select, insert, delete on public.tasks to authenticated;
grant update (title, notes, status, priority, due_on, department_id, assignee_id)
  on public.tasks to authenticated;
grant select on public.integration_connections to authenticated;

grant all on public.profiles, public.organizations, public.organization_members,
  public.departments, public.tasks, public.integration_connections to service_role;
