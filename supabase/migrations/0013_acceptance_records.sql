-- CivicKettle database step 13: keep a record of who agreed to the Terms and when.
-- Safe to run more than once.

begin;

-- Each workspace: when its coordinator ticked the agreement box, which
-- wording they agreed to, and the email of the account that did it.
alter table public.organizations add column if not exists terms_accepted_at timestamptz;
alter table public.organizations add column if not exists terms_version     text;
alter table public.organizations add column if not exists terms_accepted_by text;

-- Each sign-up: which wording was shown, and for a volunteer under 18, when
-- the parent or guardian ticked the consent box.
alter table public.signups add column if not exists terms_version       text;
alter table public.signups add column if not exists guardian_consent_at timestamptz;

-- Creating a workspace now records the agreement in the same step. The old
-- three-part version is removed first so there is only ever one.
drop function if exists public.create_organization(text, text, text);
create or replace function public.create_organization(p_name text, p_slug text, p_time_zone text default 'America/Los_Angeles', p_terms_version text default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_org uuid;
  v_name text := btrim(coalesce(p_name, ''));
  v_zone text := coalesce(nullif(btrim(coalesce(p_time_zone, '')), ''), 'America/Los_Angeles');
  v_email text;
begin
  if auth.uid() is null then
    raise exception 'Sign in first';
  end if;
  if exists (select 1 from public.memberships m where m.user_id = auth.uid()) then
    raise exception 'This account already has a workspace';
  end if;
  if char_length(v_name) < 2 or char_length(v_name) > 80 then
    raise exception 'Give the organization a name between 2 and 80 characters';
  end if;
  if p_slug is null or char_length(p_slug) > 60 or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    raise exception 'That web address is not valid';
  end if;
  if char_length(v_zone) > 64 or v_zone !~ '^[A-Za-z0-9_+/-]+$' then
    raise exception 'That time zone is not valid';
  end if;
  if p_terms_version is not null and char_length(p_terms_version) > 80 then
    raise exception 'That agreement record is not valid';
  end if;
  select email into v_email from auth.users where id = auth.uid();
  insert into public.organizations (name, slug, time_zone, contact_email, terms_accepted_at, terms_version, terms_accepted_by)
  values (v_name, p_slug, v_zone, v_email,
          case when p_terms_version is not null then now() end, p_terms_version,
          case when p_terms_version is not null then v_email end)
  returning id into v_org;
  insert into public.memberships (org_id, user_id, role) values (v_org, auth.uid(), 'owner');
  return v_org;
end;
$$;
revoke execute on function public.create_organization(text, text, text, text) from public, anon;
grant execute on function public.create_organization(text, text, text, text) to authenticated;

-- A coordinator cannot edit the agreement record afterwards: step 10 already
-- limits which organization columns a signed-in member can change, and these
-- new ones are not on that list.

commit;

select 'Step 13 finished. Nothing else to do here.' as result;
