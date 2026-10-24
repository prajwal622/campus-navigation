-- Campus Navigator: Supabase / PostgreSQL schema, RLS and demo data
create extension if not exists pg_trgm;
create extension if not exists pgcrypto;
create type app_role as enum ('user','admin');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text, email text unique,
  role app_role not null default 'user',
  created_at timestamptz not null default now());

create table categories (
  id serial primary key, name text unique not null, icon text, color text);

create table locations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null check (char_length(name) between 2 and 120),
  category_id int not null references categories(id) on delete restrict,
  building text, floor text, description text, keywords text,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  opening_time time, closing_time time, accessibility text,
  is_junction boolean not null default false,   -- routing-only node, hidden on the map
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());

create table graph_edges (
  id uuid primary key default gen_random_uuid(),
  source_location_id uuid not null references locations(id) on delete cascade,
  destination_location_id uuid not null references locations(id) on delete cascade,
  distance_m numeric not null check (distance_m > 0),
  walking_time_s int not null check (walking_time_s > 0),
  accessible boolean not null default true,
  created_at timestamptz not null default now(),
  check (source_location_id <> destination_location_id),
  unique (source_location_id, destination_location_id));

create table favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  location_id uuid not null references locations(id) on delete cascade,
  label text, created_at timestamptz not null default now(),
  unique (user_id, location_id));

create index on locations (category_id);
create index locations_name_trgm on locations using gin (name gin_trgm_ops);
create index locations_kw_trgm on locations using gin (keywords gin_trgm_ops);
create index on graph_edges (source_location_id);
create index on graph_edges (destination_location_id);
create index on favorites (user_id);

-- ---------- helpers & triggers ----------
create function is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from profiles where id = auth.uid() and role = 'admin') $$;

create function touch_updated_at() returns trigger language plpgsql as
$$ begin new.updated_at = now(); return new; end $$;
create trigger locations_touch before update on locations for each row execute function touch_updated_at();

-- Every sign-up becomes a plain 'user'; the role is never taken from client input.
create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as
$$ begin
  insert into profiles (id, email, name) values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name',''));
  return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- Only admins (or the SQL editor / service role, where auth.uid() is null) may change a role.
create function guard_role_change() returns trigger language plpgsql as
$$ begin
  if new.role <> old.role and auth.uid() is not null and not is_admin() then
    raise exception 'Not allowed to change role'; end if;
  return new; end $$;
create trigger profiles_guard_role before update on profiles for each row execute function guard_role_change();

-- ---------- row level security ----------
alter table profiles enable row level security;
alter table categories enable row level security;
alter table locations enable row level security;
alter table graph_edges enable row level security;
alter table favorites enable row level security;

create policy "own profile or admin" on profiles for select using (id = auth.uid() or is_admin());
create policy "update own profile" on profiles for update using (id = auth.uid() or is_admin());

create policy "public read" on categories for select using (true);
create policy "public read" on locations for select using (true);
create policy "public read" on graph_edges for select using (true);
create policy "admin write" on categories for all using (is_admin()) with check (is_admin());
create policy "admin write" on locations for all using (is_admin()) with check (is_admin());
create policy "admin write" on graph_edges for all using (is_admin()) with check (is_admin());

create policy "own favorites" on favorites for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- demo data (replace with your real campus) ----------
insert into categories (name, icon, color) values
 ('Academic','graduation-cap','#2563eb'),('Library','book-open','#7c3aed'),('Laboratory','monitor','#0891b2'),
 ('Administration','building-2','#475569'),('Food','utensils','#ea580c'),('Medical','heart-pulse','#dc2626'),
 ('Sports','trophy','#16a34a'),('Parking','car','#64748b'),('Entrance','door-open','#0f766e'),
 ('Emergency','siren','#b91c1c'),('Hostel','bed','#9333ea'),('Restroom','toilet','#0d9488'),('Junction','circle','#999999');

-- slug, name, category, building, floor, x, y, open, close, description, keywords (x,y = demo map grid)
create temp table seed (slug text, name text, cat text, building text, floor text, x int, y int, o time, c time, d text, k text);
insert into seed values
 ('gate','Main Gate','Entrance','Entrance','Ground',70,320,'00:00','23:59','Primary campus entrance with visitor desk.','entry visitor'),
 ('sec','Security Office','Emergency','Gate Block','Ground',90,210,'00:00','23:59','Campus security and lost & found.','security guard'),
 ('j1','Junction 1','Junction',null,null,210,320,null,null,null,null),
 ('adm','Administration Block','Administration','Admin Block','1',210,180,'09:00','17:00','Principal office, admissions, accounts, hostel office.','principal office admission accounts'),
 ('park','Parking Area','Parking','Open lot','Ground',200,480,'06:00','20:00','Two- and four-wheeler parking.','parking vehicle'),
 ('j2','Junction 2','Junction',null,null,420,320,null,null,null,null),
 ('exam','Examination Cell','Administration','Admin Block II','Ground',420,180,'10:00','16:00','Exam schedules, hall tickets and results.','exam results hall ticket'),
 ('cs','Computer Science Block','Academic','CS Block','1-3',420,460,'08:00','18:00','Classrooms and faculty rooms of the CS department.','room 204 department classroom'),
 ('lab1','Computer Lab 1','Laboratory','CS Block','2',560,520,'09:00','17:00','60-seat programming lab.','computer lab'),
 ('lab2','Computer Lab 2','Laboratory','CS Block','2',600,440,'09:00','17:00','Networking and systems lab.','computer lab'),
 ('fire','Fire Safety Point','Emergency','Main Corridor','Ground',530,320,'00:00','23:59','Extinguishers and fire alarm.','fire extinguisher'),
 ('j3','Junction 3','Junction',null,null,650,320,null,null,null,null),
 ('lib','Central Library','Library','Library','1-2',650,180,'08:00','20:00','Reading halls, reference and digital library.','books study reading'),
 ('aud','Auditorium','Academic','Auditorium','Ground',830,180,'09:00','21:00','800-seat hall for events.','hall seminar events'),
 ('j4','Junction 4','Junction',null,null,820,320,null,null,null,null),
 ('can','College Canteen','Food','Canteen','Ground',820,450,'08:00','18:00','Meals, snacks and tea.','cafeteria food lunch'),
 ('med','Medical Room','Medical','Health Centre','Ground',930,320,'09:00','17:00','First aid and visiting doctor.','doctor first aid health'),
 ('spo','Sports Ground','Sports','Grounds','Ground',880,560,'06:00','19:00','Football, cricket and track.','play football cricket');

-- Placeholder GPS: replace latitude/longitude with real coordinates from your campus.
insert into locations (slug,name,category_id,building,floor,description,keywords,latitude,longitude,opening_time,closing_time,is_junction)
select s.slug,s.name,c.id,s.building,s.floor,s.d,s.k,
       12.9700 + (310 - s.y) * 0.000009, 77.5900 + (s.x - 500) * 0.0000092, s.o, s.c, s.cat = 'Junction'
from seed s join categories c on c.name = s.cat;

create temp table seed_edges (a text, b text, acc boolean);
insert into seed_edges values
 ('gate','j1',true),('sec','gate',true),('sec','j1',true),('j1','adm',true),('j1','park',true),('j1','j2',true),
 ('j2','exam',true),('adm','exam',true),('j2','cs',true),('cs','lab1',true),('cs','lab2',false),('lab1','lab2',true),
 ('j2','fire',true),('fire','j3',true),('j3','lib',true),('lib','aud',true),('j3','j4',true),('j4','aud',true),
 ('j4','can',true),('j4','med',true),('can','spo',true);

-- Edges are stored once and treated as two-way by the router. Distance comes from the demo grid (0.45 m per unit).
insert into graph_edges (source_location_id,destination_location_id,distance_m,walking_time_s,accessible)
select la.id, lb.id, d.m, round(d.m / 1.3), e.acc
from seed_edges e
join seed sa on sa.slug = e.a join seed sb on sb.slug = e.b
join locations la on la.slug = e.a join locations lb on la.slug = e.a and lb.slug = e.b
cross join lateral (select round(sqrt(power(sa.x - sb.x,2) + power(sa.y - sb.y,2)) * 0.45) as m) d;

-- Promote your first admin after signing up:
--   update profiles set role = 'admin' where email = 'you@college.edu';
