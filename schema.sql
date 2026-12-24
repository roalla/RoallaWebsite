-- Roalla Internal Hub schema (product app DB — not auth hub)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'contractor',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS users_email_idx ON users(email);

CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  stage TEXT NOT NULL DEFAULT 'lead',
  journey_pillar TEXT,
  service_line TEXT NOT NULL DEFAULT 'digital',
  primary_contact TEXT NOT NULL DEFAULT '',
  primary_email TEXT NOT NULL DEFAULT '',
  owner_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS customers_stage_idx ON customers(stage);
CREATE INDEX IF NOT EXISTS customers_owner_idx ON customers(owner_id);

CREATE TABLE IF NOT EXISTS customer_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  activity_type TEXT NOT NULL DEFAULT 'note',
  summary TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS customer_activities_customer_idx ON customer_activities(customer_id);

CREATE TABLE IF NOT EXISTS engagements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  service_line TEXT NOT NULL DEFAULT 'digital',
  status TEXT NOT NULL DEFAULT 'active',
  owner_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS engagements_customer_idx ON engagements(customer_id);
CREATE INDEX IF NOT EXISTS engagements_status_idx ON engagements(status);

CREATE TABLE IF NOT EXISTS playbook_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  engagement_id UUID REFERENCES engagements(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  template_id TEXT NOT NULL,
  title TEXT NOT NULL,
  checklist JSONB NOT NULL DEFAULT '[]'::jsonb,
  owner_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS playbook_runs_engagement_idx ON playbook_runs(engagement_id);
CREATE INDEX IF NOT EXISTS playbook_runs_customer_idx ON playbook_runs(customer_id);

CREATE TABLE IF NOT EXISTS customer_assignments (
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (customer_id, user_id)
);

CREATE TABLE IF NOT EXISTS lessons_learned (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  context TEXT NOT NULL DEFAULT '',
  what_happened TEXT NOT NULL DEFAULT '',
  what_worked TEXT NOT NULL DEFAULT '',
  what_didnt_work TEXT NOT NULL DEFAULT '',
  root_cause TEXT NOT NULL DEFAULT '',
  recommendation TEXT NOT NULL DEFAULT '',
  additional_recommendations JSONB NOT NULL DEFAULT '[]'::jsonb,
  recommendations JSONB NOT NULL DEFAULT '[]'::jsonb,
  impact TEXT NOT NULL DEFAULT 'medium',
  category TEXT NOT NULL DEFAULT 'general',
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  service_line TEXT,
  author_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS context TEXT NOT NULL DEFAULT '';
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS what_happened TEXT NOT NULL DEFAULT '';
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS what_worked TEXT NOT NULL DEFAULT '';
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS what_didnt_work TEXT NOT NULL DEFAULT '';
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS root_cause TEXT NOT NULL DEFAULT '';
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS recommendation TEXT NOT NULL DEFAULT '';
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS impact TEXT NOT NULL DEFAULT 'medium';
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS additional_recommendations JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE lessons_learned ADD COLUMN IF NOT EXISTS recommendations JSONB NOT NULL DEFAULT '[]'::jsonb;

CREATE INDEX IF NOT EXISTS lessons_learned_category_idx ON lessons_learned(category);
CREATE INDEX IF NOT EXISTS lessons_learned_customer_idx ON lessons_learned(customer_id);
CREATE INDEX IF NOT EXISTS lessons_learned_updated_idx ON lessons_learned(updated_at DESC);

CREATE TABLE IF NOT EXISTS partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  organization TEXT NOT NULL DEFAULT '',
  contact_name TEXT NOT NULL DEFAULT '',
  contact_email TEXT NOT NULL DEFAULT '',
  contact_phone TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active',
  notes TEXT NOT NULL DEFAULT '',
  owner_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS partners_status_idx ON partners(status);
CREATE INDEX IF NOT EXISTS partners_updated_idx ON partners(updated_at DESC);

-- Marketing consultation leads (soft discovery reminder queue)
CREATE TABLE IF NOT EXISTS consultation_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id TEXT NOT NULL UNIQUE,
  intent TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  locale TEXT NOT NULL DEFAULT '',
  discovery_url TEXT NOT NULL DEFAULT '',
  remind_at TIMESTAMPTZ NOT NULL,
  reminder_sent_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS consultation_leads_remind_due_idx
  ON consultation_leads (remind_at)
  WHERE reminder_sent_at IS NULL AND cancelled_at IS NULL;

CREATE INDEX IF NOT EXISTS consultation_leads_email_idx ON consultation_leads(email);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  locale TEXT NOT NULL DEFAULT 'en',
  source_page TEXT NOT NULL DEFAULT '',
  consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  unsubscribed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS header_insight_selection (
  position SMALLINT PRIMARY KEY CHECK (position BETWEEN 1 AND 5),
  slug TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ask ROALLA reviewed knowledge (admin-edited; visitors only see published rows)
CREATE TABLE IF NOT EXISTS ask_roalla_sources (
  id TEXT PRIMARY KEY,
  title_en TEXT NOT NULL DEFAULT '',
  title_fr TEXT NOT NULL DEFAULT '',
  answer_en TEXT NOT NULL DEFAULT '',
  answer_fr TEXT NOT NULL DEFAULT '',
  href JSONB NOT NULL DEFAULT '""'::jsonb,
  route TEXT,
  phrases TEXT[] NOT NULL DEFAULT '{}',
  is_industry BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_by TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ask_roalla_sources_status_idx ON ask_roalla_sources(status);
CREATE INDEX IF NOT EXISTS ask_roalla_sources_sort_idx ON ask_roalla_sources(sort_order ASC, id ASC);

CREATE TABLE IF NOT EXISTS ask_roalla_route_phrases (
  route_id TEXT PRIMARY KEY,
  phrases TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_by TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ask_roalla_route_phrases_sort_idx ON ask_roalla_route_phrases(sort_order ASC);

CREATE TABLE IF NOT EXISTS ask_roalla_unresolved (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en',
  page_path TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'drafted', 'dismissed', 'published')),
  source_id TEXT REFERENCES ask_roalla_sources(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ask_roalla_unresolved_status_idx ON ask_roalla_unresolved(status, created_at DESC);
CREATE INDEX IF NOT EXISTS ask_roalla_unresolved_question_idx ON ask_roalla_unresolved(question);
