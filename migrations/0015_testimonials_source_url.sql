-- Migration 0015: Link zur Original-Rezension bei Kundenstimmen
ALTER TABLE testimonials ADD COLUMN source_url TEXT DEFAULT '';
