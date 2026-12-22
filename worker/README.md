# Snoot Club Admin API — deployment setup

The admin page is `/admin/` on GitHub Pages. Supabase sends a passwordless email OTP/magic link. The Worker verifies each access token by calling Supabase Auth's `/auth/v1/user` endpoint and enforces one exact `ADMIN_EMAIL`. Only then can it read or commit files to the configured GitHub repository.

## 1. Supabase (email login)
1. Create a Supabase project at https://supabase.com/dashboard.
2. In Authentication → URL Configuration, add `https://projectweb3002.github.io/snoot-club/admin/` to Redirect URLs.
3. In Authentication → Providers → Email, enable email OTP/magic link.
4. Copy the Project URL and publishable/anon key. Put them in `admin/admin.js` as `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
5. Only the exact email configured as `ADMIN_EMAIL` in the Worker is allowed to use the API. Do not rely on hiding the admin URL.

## 2. Cloudflare Worker
1. Install Wrangler (`npm i -g wrangler`) and authenticate (`wrangler login`).
2. From this `worker/` folder run `wrangler secret put SUPABASE_URL`, then enter the project URL.
3. Run `wrangler secret put SUPABASE_ANON_KEY`, `wrangler secret put ADMIN_EMAIL`, and `wrangler secret put GITHUB_TOKEN`.
4. Create a GitHub fine-grained personal access token restricted to `projectweb3002/snoot-club`, with **Contents: Read and write**. Keep it only as the Worker secret; never add it to the website.
5. Check `wrangler.toml`: repository owner/name, branch and `ALLOWED_ORIGIN` must match the real deployment.
6. Run `wrangler deploy`. Copy the resulting `https://….workers.dev` URL into `API_BASE` in `admin/admin.js`, then commit and push.

## 3. GitHub Pages deployment
The included `.github/workflows/deploy-pages.yml` runs `node build.mjs` and deploys the generated site. In GitHub → repository Settings → Pages, set **Build and deployment → Source: GitHub Actions**. Ensure the configured branch in `wrangler.toml` matches the branch receiving these commits.

## 4. Important operating notes
- The dashboard audits generated HTML, but edits should normally be made in source files (`js/data.js`, `content/*.mjs`, `templates/*.mjs`, `build.mjs`). Generated `.html` pages can be overwritten by the next build.
- The editor commits one file at a time. Each commit triggers the workflow above.
- The SEO scan is a starter audit (title, description, canonical, H1, image alt and JSON-LD presence). It does not crawl the live site, check Core Web Vitals, verify schema validity, inspect redirect chains, or measure Google indexation.
- Keep the Worker token scoped to this repository and Contents read/write. Do not enable broad organisation access.
- The admin page is marked `noindex`, but `noindex` and an unlinked URL are not access controls. Supabase + Worker email allowlisting is the security boundary.
