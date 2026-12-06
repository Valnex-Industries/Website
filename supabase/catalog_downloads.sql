-- Catalog PDF downloads submitted through the website download gate modal.
-- Safe to run on both a fresh database and an existing `catalog_downloads` table:
-- drops the unused `reference` column, normalizes email/name casing, and indexes
-- (lower(email), lower(name)) for fast duplicate detection.

create table if not exists public.catalog_downloads (
  id                uuid primary key default gen_random_uuid(),
  downloaded_at     timestamptz not null default now(),

  name              text not null,
  email             text not null,
  catalog_filename  text not null default 'Valnex-Industries-Catalog.pdf',
  source_path       text,

  -- Internal follow-up state. Mirrors public.inquiries and public.whatsapp_inquiries.
  status            text not null default 'new'
                      check (status in ('new', 'triaged', 'answered', 'closed')),
  notes             text,

  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Upgrade existing table if created with `reference`: remove `reference` and normalize text.
alter table public.catalog_downloads
  drop column if exists reference;

update public.catalog_downloads
set email = lower(trim(email)),
    name  = trim(name)
where email <> lower(trim(email))
   or name  <> trim(name);

create index if not exists catalog_downloads_downloaded_at_idx
  on public.catalog_downloads (downloaded_at desc);
create index if not exists catalog_downloads_email_idx
  on public.catalog_downloads (email);
create index if not exists catalog_downloads_email_name_idx
  on public.catalog_downloads (lower(email), lower(name));
create index if not exists catalog_downloads_status_idx
  on public.catalog_downloads (status);

-- Row-level security: only the server action (service role key) reads/inserts.
alter table public.catalog_downloads enable row level security;

do $$
begin
  if exists (
    select 1 from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = 'set_updated_at'
  ) then
    drop trigger if exists catalog_downloads_updated_at on public.catalog_downloads;
    create trigger catalog_downloads_updated_at
      before update on public.catalog_downloads
      for each row execute function public.set_updated_at();
  end if;

  if exists (
    select 1 from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = 'is_portal_member'
  ) then
    drop policy if exists catalog_downloads_member_read on public.catalog_downloads;
    create policy catalog_downloads_member_read
      on public.catalog_downloads for select
      to authenticated
      using (public.is_portal_member());
  end if;

  if exists (
    select 1 from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = 'can_write'
  ) then
    drop policy if exists catalog_downloads_member_update on public.catalog_downloads;
    create policy catalog_downloads_member_update
      on public.catalog_downloads for update
      to authenticated
      using (public.can_write())
      with check (public.can_write());
  end if;
end
$$;
