-- Run once in Supabase > SQL Editor
create table categories(
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (length(trim(name))>0),
  description text,
  created_at timestamptz not null default now());
create table products(
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name))>0),
  description text not null default '',
  extra_info text,
  image_url text,
  category_id uuid references categories(id) on delete set null,
  price numeric(12,2) check (price>=0),
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create index on products(category_id);
create table admins(user_id uuid primary key references auth.users(id) on delete cascade);

create function is_admin() returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from admins where user_id=auth.uid()) $$;
create function touch() returns trigger language plpgsql as $$ begin new.updated_at=now(); return new; end $$;
create trigger products_touch before update on products for each row execute function touch();

alter table categories enable row level security;
alter table products enable row level security;
alter table admins enable row level security;  -- no policies: nobody can edit it from the website
create policy "read categories" on categories for select using (true);
create policy "admin categories" on categories for all to authenticated using (is_admin()) with check (is_admin());
create policy "read published" on products for select using (is_published);
create policy "admin products" on products for all to authenticated using (is_admin()) with check (is_admin());
grant select on categories, products to anon, authenticated;
grant insert, update, delete on categories, products to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('products','products',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy "admin images" on storage.objects for all to authenticated
using (bucket_id='products' and is_admin()) with check (bucket_id='products' and is_admin());

insert into categories(name) values ('Business Cards'),('Brochures'),('Flyers'),('Posters'),
('Banners and Flex Printing'),('Stickers and Labels'),('Certificates'),('Invitation Cards'),
('Office Branding'),('Corporate Printing'),('Digital Printing'),('Offset Printing'),
('Graphic Design'),('Other Products');
