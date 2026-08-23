drop policy "Enable read access for all users" on "public"."profiles";

create policy "Enable read access for all users" on "public"."profiles"
  for select
  to PUBLIC
  using ((role = 'admin'::text));
