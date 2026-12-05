-- ==============================================================================
-- Website Simulasi KPR Gen Z — Rumah Madyopuro Rp 497 Juta
-- Migration: 0001_initial_schema.sql
-- Prinsip: Pemisahan ketat Zona PII (Terenkripsi) vs Zona Riset Anonim (NO FK)
-- Keamanan: Row Level Security (RLS) DENY ALL untuk anon & authenticated
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ------------------------------------------------------------------------------
-- 1. ZONA PII TERENKRIPSI
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wa_number_encrypted TEXT NOT NULL,
    wa_number_hash VARCHAR(64) NOT NULL,
    full_name_encrypted TEXT,
    persona_code VARCHAR(32) NOT NULL CHECK (persona_code IN ('single_berjuang', 'duo_dual_income', 'dibantu_ortu', 'default')),
    employment_status VARCHAR(32) NOT NULL CHECK (employment_status IN ('karyawan_tetap', 'kontrak', 'freelance', 'wirausaha')),
    result_category VARCHAR(24) NOT NULL CHECK (result_category IN ('layak', 'mepet', 'belum_layak')),
    dsr_percent NUMERIC(6,2) NOT NULL,
    dp_amount BIGINT NOT NULL CHECK (dp_amount >= 0),
    tenor_years INT NOT NULL CHECK (tenor_years IN (10, 15, 20, 25)),
    interest_rate NUMERIC(5,2) NOT NULL,
    monthly_installment BIGINT NOT NULL,
    gap_amount BIGINT NOT NULL DEFAULT 0,
    wa_redirect_clicked BOOLEAN NOT NULL DEFAULT FALSE,
    config_version VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_wa_hash ON public.leads (wa_number_hash);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_encrypted TEXT NOT NULL,
    contact_hash VARCHAR(64) NOT NULL UNIQUE,
    contact_channel VARCHAR(16) NOT NULL CHECK (contact_channel IN ('email', 'whatsapp')),
    persona_code VARCHAR(32) NOT NULL DEFAULT 'default',
    result_category VARCHAR(24) NOT NULL DEFAULT 'belum_layak' CHECK (result_category IN ('layak', 'mepet', 'belum_layak')),
    status VARCHAR(24) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
    unsubscribe_token VARCHAR(64) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    unsubscribed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_newsletter_token ON public.newsletter_subscribers (unsubscribe_token);

CREATE TABLE IF NOT EXISTS public.consent_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_type VARCHAR(24) NOT NULL CHECK (subject_type IN ('lead', 'newsletter')),
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    subscriber_id UUID REFERENCES public.newsletter_subscribers(id) ON DELETE SET NULL,
    consent_purpose VARCHAR(64) NOT NULL CHECK (consent_purpose IN ('wa_consultation', 'newsletter_reminder')),
    policy_version VARCHAR(32) NOT NULL,
    consent_given BOOLEAN NOT NULL,
    ip_hash VARCHAR(64) NOT NULL,
    user_agent TEXT,
    consented_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    revoked_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_consent_lead ON public.consent_logs (lead_id);
CREATE INDEX IF NOT EXISTS idx_consent_subscriber ON public.consent_logs (subscriber_id);

-- ------------------------------------------------------------------------------
-- 2. ZONA RISET ANONIM (TERISOLASI TOTAL — TIDAK ADA FOREIGN KEY KE TABEL PII)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.anonymous_simulations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    persona_code VARCHAR(32) NOT NULL,
    employment_status VARCHAR(32) NOT NULL,
    income_bracket VARCHAR(32) NOT NULL CHECK (income_bracket IN ('under_5m', '5_7m', '7_10m', '10_15m', 'above_15m')),
    has_existing_debt BOOLEAN NOT NULL DEFAULT FALSE,
    dp_percent_bracket VARCHAR(24) NOT NULL CHECK (dp_percent_bracket IN ('under_10', '10_19', '20_29', '30_plus')),
    tenor_years INT NOT NULL CHECK (tenor_years IN (10, 15, 20, 25)),
    interest_rate_used NUMERIC(5,2) NOT NULL,
    dsr_bracket VARCHAR(24) NOT NULL CHECK (dsr_bracket IN ('lte_30', '31_35', '36_45', 'above_45')),
    result_category VARCHAR(24) NOT NULL CHECK (result_category IN ('layak', 'mepet', 'belum_layak')),
    is_resimulation BOOLEAN NOT NULL DEFAULT FALSE,
    config_version VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_anon_sim_created ON public.anonymous_simulations (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_anon_sim_result ON public.anonymous_simulations (result_category, persona_code);

-- ------------------------------------------------------------------------------
-- 3. ROW LEVEL SECURITY (RLS) — DENY ALL UNTUK ANON & AUTHENTICATED
--    Akses database hanya diizinkan melalui backend API memakai service_role key
-- ------------------------------------------------------------------------------

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consent_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anonymous_simulations ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.leads FROM anon, authenticated;
REVOKE ALL ON public.newsletter_subscribers FROM anon, authenticated;
REVOKE ALL ON public.consent_logs FROM anon, authenticated;
REVOKE ALL ON public.anonymous_simulations FROM anon, authenticated;
