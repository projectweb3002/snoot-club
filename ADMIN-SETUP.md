# Snoot Club Admin Studio

A private WordPress-style source and SEO management dashboard for the existing static Snoot Club website.

## Included
- `/admin/` responsive dashboard and passwordless email login UI.
- SEO checks for title, meta description, canonical, H1 count, image alt attributes and JSON-LD presence.
- Source editor for approved website source files, with GitHub commits.
- Cloudflare Worker API that validates Supabase sessions and allowlists one admin email before accessing GitHub.
- GitHub Actions workflow to run the existing `node build.mjs` generator and deploy GitHub Pages.

## Before it can go live
Set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `API_BASE` in `admin/admin.js`; deploy the Worker with its required secrets; configure GitHub Pages to use GitHub Actions. Follow `worker/README.md` step by step. The credentials are intentionally not included in this package.

## Local preview
Run `node build.mjs`, then `python -m http.server 8080` from the project root. Open `http://localhost:8080/admin/`. Login/API functions will remain unavailable until Supabase and the Worker are configured.
