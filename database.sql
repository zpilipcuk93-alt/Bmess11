-- BMess FULL DB
create table profiles(
id uuid primary key,
username text unique,
premium boolean default false
);

create table chats(
id uuid default gen_random_uuid(),
type text,
name text
);

create table chat_members(
chat_id uuid,
user_id uuid
);

create table messages(
id uuid default gen_random_uuid(),
chat_id uuid,
sender uuid,
content text
);
