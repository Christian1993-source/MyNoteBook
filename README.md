# School Writing Notebook

General academic notebook for writing courses. Students can write essays or focused paragraphs, save drafts, and download the final document in PDF format.

## Main Features

- Writing modes:
  - `Essay Mode`: introduction, content, conclusion
  - `Paragraph Mode`: one complete paragraph
- Required student information and topic data
- Anti copy-paste restrictions on the notebook
- Autosave:
  - local browser backup
  - draft save to backend when available
- Branded hero section with author photo and LinkedIn link
- Final PDF generation
- Optional Supabase persistence with in-memory fallback

## Local Setup

```bash
cd School-Notebook
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

- `PORT`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_TABLE` default: `school_notebooks`

## Database

Run the SQL in [supabase_schema.sql](/Users/christianmercado/Documents/New project/School-Notebook/supabase_schema.sql) to create the table in Supabase.
