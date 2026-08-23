set local check_function_bodies = off;

drop policy "Enable read access for all users" on "public"."profiles";

drop policy "public insert" on "public"."profiles";

drop policy "update profile" on "public"."profiles";

create extension "pg_net" schema "extensions";

create policy "Enable read access for all users" on "public"."profiles"
  for select
  to PUBLIC
  using (((auth.uid() = id) AND (role = 'admin'::text)));

create policy "public insert" on "public"."profiles"
  for insert
  to PUBLIC
  with check ((auth.uid() = id));

create policy "update profile" on "public"."profiles"
  for update
  to PUBLIC
  using ((auth.uid() = id))
  with check ((auth.uid() = id));

comment on extension "pg_net" is 'Async HTTP';
