CREATE TABLE public.form_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kind TEXT NOT NULL CHECK (kind IN ('contact', 'custom')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT,
  notes TEXT,
  garment TEXT,
  color TEXT,
  graphic TEXT,
  custom_text TEXT,
  placement TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT ALL ON public.form_requests TO service_role;

ALTER TABLE public.form_requests ENABLE ROW LEVEL SECURITY;
-- No public policies: rows are written only by the server and read in the backend view.