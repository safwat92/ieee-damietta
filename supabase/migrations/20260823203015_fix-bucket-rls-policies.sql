set local check_function_bodies = off;

drop policy "Enable delete for users based on user_id" on "public"."events";

drop policy "Enable insert for authenticated users only" on "public"."events";

drop policy "Enable read access for all users" on "public"."profiles";

drop policy "update profile" on "public"."profiles";

create or replace function public.is_admin()
  returns boolean
  language sql
  security definer
  AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() 
      AND LOWER(role) IN ('admin', 'administrator')
  );
$function$;

create policy "Enable delete for users based on user_id" on "public"."events"
  for delete
  to PUBLIC
  using (public.is_admin());

create policy "Enable insert for authenticated users only" on "public"."events"
  for insert
  to "authenticated"
  with check (public.is_admin());

create policy "Enable read access for all users" on "public"."profiles"
  for select
  to PUBLIC
  using (((auth.uid() = id) or public.is_admin()));

create policy "Policy with table joins" on "public"."profiles"
  for update
  to PUBLIC
  using (true);

create policy "delete profile" on "public"."profiles"
  for delete
  to PUBLIC
  using (((auth.uid() = id) or public.is_admin()));

create policy "update profile" on "public"."profiles"
  for update
  to PUBLIC
  using (((auth.uid() = id) or public.is_admin()))
  with check (((auth.uid() = id) OR public.is_admin()));

grant execute on function "public"."is_admin"() to public, "postgres";
