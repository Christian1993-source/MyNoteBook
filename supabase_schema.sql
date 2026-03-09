create table if not exists public.school_notebooks (
  id text primary key,
  teacher_email text,
  title text not null,
  student_name text not null,
  course_name text,
  notebook_mode text not null check (notebook_mode in ('essay', 'paragraph')),
  writing_date text not null,
  status text not null check (status in ('Draft', 'Submitted')),
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  submitted_at timestamptz
);

create index if not exists idx_school_notebooks_status on public.school_notebooks(status);
create index if not exists idx_school_notebooks_updated_at on public.school_notebooks(updated_at desc);
