-- تحديث أمان قاعدة البيانات الحالية (قاعة الماسية)
-- شغّله مرة واحدة: Supabase > SQL Editor > الصق الملف > Run
-- لا يمسّ أي بيانات موجودة (حجوزات أو آراء أو نصوص).

create or replace function public.is_admin(p text) returns boolean language plpgsql security definer set search_path=public as $$
declare ok boolean;
begin
 select exists(select 1 from admin_cfg where pin_hash = encode(sha256(convert_to(coalesce(p,''),'utf8')),'hex')) into ok;
 if not ok then perform pg_sleep(0.5); end if; -- إبطاء محاولات تخمين الرقم السري
 return ok;
end $$;

create or replace function public.submit_booking(p_name text, p_phone text, p_date date, p_start time, p_end time, p_type text, p_guests int, p_pkg text, p_extras text, p_pin text default null, p_status text default 'pending') returns text language plpgsql security definer set search_path=public as $$
declare s timestamp; e timestamp; st text := 'pending'; adm boolean := false;
begin
 if p_name is null or p_phone is null or p_date is null or p_start is null or p_end is null then return 'invalid'; end if;
 if length(trim(p_name)) < 2 or length(p_name) > 60 or length(p_phone) < 7 or length(p_phone) > 20 then return 'invalid'; end if;
 if length(coalesce(p_type,'')) > 60 or length(coalesce(p_pkg,'')) > 60 or length(coalesce(p_extras,'')) > 600 or coalesce(p_guests,0) not between 0 and 5000 then return 'invalid'; end if;
 if p_pin is not null then adm := is_admin(p_pin); end if;
 if not adm then
  if p_date < current_date or p_date > current_date + 730 then return 'invalid'; end if;
  if (select count(*) from bookings where phone = p_phone and status = 'pending') >= 5 then return 'invalid'; end if;
  if (select count(*) from bookings where status = 'pending' and created_at > now() - interval '1 hour') >= 150 then return 'invalid'; end if;
 end if;
 if p_status = 'confirmed' and adm then st := 'confirmed'; end if;
 s := p_date + p_start;
 e := case when p_end > p_start then p_date + p_end else p_date + p_end + interval '1 day' end;
 if slot_taken(s,e) then return 'conflict'; end if;
 insert into bookings(event_date,start_at,end_at,name,phone,event_type,guests,package,extras,status) values (p_date,s,e,trim(p_name),p_phone,p_type,p_guests,p_pkg,p_extras,st);
 return 'ok';
end $$;

create or replace function public.admin_set_pin(p text, np text) returns text language plpgsql security definer set search_path=public as $$
begin if not is_admin(p) then raise exception 'denied'; end if;
 if np !~ '^[0-9]{8,12}$' then return 'invalid'; end if;
 update admin_cfg set pin_hash = encode(sha256(convert_to(np,'utf8')),'hex') where id=1; return 'ok'; end $$;

create or replace function public.can_add_review() returns boolean language sql security definer set search_path=public as $$ select (select count(*) from reviews where not approved) < 200 $$;
drop policy if exists "add pending review" on public.reviews;
create policy "add pending review" on public.reviews for insert to anon with check (can_add_review() and approved = false and char_length(name) between 2 and 40 and char_length(body) between 10 and 300 and stars between 1 and 5);
