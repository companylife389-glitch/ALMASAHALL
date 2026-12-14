-- قاعدة بيانات موقع قاعة الماسية (Supabase / Postgres) — للتوثيق وإعادة الإنشاء
-- الرقم السري الابتدائي أدناه 000000: غيّره من لوحة التحكم (الإعدادات) فور الدخول (8 إلى 12 رقما).

create table public.site_content(key text primary key, value text not null, updated_at timestamptz not null default now());
alter table public.site_content enable row level security;
create policy "public read content" on public.site_content for select to anon using (true);

create table public.reviews(id bigint generated always as identity primary key, name text not null check (char_length(name) between 1 and 40), stars int not null check (stars between 1 and 5), body text not null check (char_length(body) between 1 and 300), created_at timestamptz not null default now(), approved boolean not null default false);
alter table public.reviews enable row level security;
create policy "read approved reviews" on public.reviews for select to anon using (approved);
create function public.can_add_review() returns boolean language sql security definer set search_path=public as $$ select (select count(*) from reviews where not approved) < 200 $$;
create policy "add pending review" on public.reviews for insert to anon with check (can_add_review() and approved = false and char_length(name) between 2 and 40 and char_length(body) between 10 and 300 and stars between 1 and 5);

create table public.bookings(id bigint generated always as identity primary key, event_date date not null, start_at timestamp not null, end_at timestamp not null, name text not null, phone text not null, event_type text, guests int, package text, extras text, status text not null default 'pending' check (status in ('pending','confirmed','rejected')), created_at timestamptz not null default now());
alter table public.bookings enable row level security;

create table public.admin_cfg(id int primary key default 1, pin_hash text not null);
alter table public.admin_cfg enable row level security;
insert into public.admin_cfg values (1, encode(sha256(convert_to('000000','utf8')),'hex'));

create function public.is_admin(p text) returns boolean language plpgsql security definer set search_path=public as $$
declare ok boolean;
begin
 select exists(select 1 from admin_cfg where pin_hash = encode(sha256(convert_to(coalesce(p,''),'utf8')),'hex')) into ok;
 if not ok then perform pg_sleep(0.5); end if; -- إبطاء محاولات تخمين الرقم السري
 return ok;
end $$;
create function public.slot_taken(s timestamp, e timestamp, skip bigint default 0) returns boolean language sql security definer set search_path=public as $$ select exists(select 1 from bookings where status='confirmed' and id<>skip and start_at < e and end_at > s) $$;
create function public.public_slots() returns table(event_date date, start_at timestamp, end_at timestamp) language sql security definer set search_path=public as $$ select b.event_date, b.start_at, b.end_at from bookings b where b.status='confirmed' and b.event_date >= current_date - 1 order by b.start_at $$;

create function public.submit_booking(p_name text, p_phone text, p_date date, p_start time, p_end time, p_type text, p_guests int, p_pkg text, p_extras text, p_pin text default null, p_status text default 'pending') returns text language plpgsql security definer set search_path=public as $$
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

create function public.admin_bookings(p text) returns setof public.bookings language plpgsql security definer set search_path=public as $$
begin if not is_admin(p) then raise exception 'denied'; end if; return query select * from bookings order by start_at desc; end $$;
create function public.admin_set_booking(p text, bid bigint, st text) returns text language plpgsql security definer set search_path=public as $$
declare r bookings;
begin if not is_admin(p) then raise exception 'denied'; end if;
 select * into r from bookings where id=bid; if not found then return 'missing'; end if;
 if st='confirmed' and slot_taken(r.start_at,r.end_at,bid) then return 'conflict'; end if;
 if st='delete' then delete from bookings where id=bid; else update bookings set status=st where id=bid; end if;
 return 'ok'; end $$;
create function public.admin_set_content(p text, items jsonb) returns void language plpgsql security definer set search_path=public as $$
declare k text; v text;
begin if not is_admin(p) then raise exception 'denied'; end if;
 for k, v in select key, value from jsonb_each_text(items) loop
  if v is null or v = '' then delete from site_content where key=k; else insert into site_content(key,value) values (k,v) on conflict (key) do update set value=excluded.value, updated_at=now(); end if;
 end loop; end $$;
create function public.admin_del_review(p text, rid bigint) returns void language plpgsql security definer set search_path=public as $$
begin if not is_admin(p) then raise exception 'denied'; end if; delete from reviews where id=rid; end $$;
create function public.admin_reviews(p text) returns setof public.reviews language plpgsql security definer set search_path=public as $$
begin if not is_admin(p) then raise exception 'denied'; end if; return query select * from reviews order by id desc; end $$;
create function public.admin_set_review(p text, rid bigint, ok boolean) returns void language plpgsql security definer set search_path=public as $$
begin if not is_admin(p) then raise exception 'denied'; end if; update reviews set approved=ok where id=rid; end $$;
create function public.admin_reset_content(p text) returns void language plpgsql security definer set search_path=public as $$
begin if not is_admin(p) then raise exception 'denied'; end if; delete from site_content; end $$;
create function public.admin_set_pin(p text, np text) returns text language plpgsql security definer set search_path=public as $$
begin if not is_admin(p) then raise exception 'denied'; end if;
 if np !~ '^[0-9]{8,12}$' then return 'invalid'; end if;
 update admin_cfg set pin_hash = encode(sha256(convert_to(np,'utf8')),'hex') where id=1; return 'ok'; end $$;
