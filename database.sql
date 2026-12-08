create table categories (
    id bigint generated always as identity primary key,
    name text not null
);

create table tasks_extended (
    id bigint generated always as identity primary key,
    title text not null,
    description text,
    completed boolean default false,
    category_id bigint references categories(id)
);
