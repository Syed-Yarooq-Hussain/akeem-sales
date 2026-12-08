# Public backend integration

The existing Next.js static export now uses the centralized NestJS public API for careers, applications and contact enquiries. Existing languages, service selection and independent WhatsApp links remain available.

## Local development

Copy `.env.example` to `.env.development.local`:

```dotenv
NEXT_PUBLIC_WEBSITE_SLUG=blackmeridian-global
NEXT_PUBLIC_API_BASE_URL=http://localhost:3002/api
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
```

Run the backend on port 3002 and `npm run dev -- --port 5173`. Open `http://127.0.0.1:5173`; this exact origin is already in the local backend CORS allowlist. Local CAPTCHA must remain disabled on the backend when the public key is empty. No secrets belong in `NEXT_PUBLIC_*` variables.

Careers is available at `/en/careers/` and each existing language prefix. Details use `/en/careers/job/?jobId=<UUID>` so new backend jobs work without rebuilding the static website. API calls always use the UUID, never the job slug. Job descriptions and requirements render as text with line breaks; HTML is not interpreted. Individual query-based detail pages are excluded from indexing and the sitemap.

## Production deployment: pending

The deployed HTTPS API URL and public Turnstile site key have not been supplied. Do not deploy the integration until both are configured and verified. Set the three public variables in the build environment, then rebuild using `npm run build` and deploy `out/`. Public Next.js variables are embedded at build time: changing hosting environment variables after a build is insufficient.

The build rejects a configured HTTP or localhost production API URL. An unset API produces a safe configuration error in the interface, not a localhost fallback; this permits build verification but is not a deployment-ready configuration.

The backend CORS allowlist must include the frontend's exact HTTPS origin. Expose `Retry-After` with the backend CORS `exposedHeaders` option so browsers can read rate-limit deadlines. Without a readable header, the UI waits 30 seconds. Do not use `no-cors`, cookies or admin credentials for these public endpoints.

Configure Turnstile's allowed hostnames and the backend website domain consistently. The existing backend record uses `www.blackmeridian-global.com`, and its current hostname validation is an exact comparison. If the bare domain is also served, align backend hostname validation/configuration or redirect to the configured www domain. Do not bypass validation. Verify actions `contact` and `apply` on the deployed domain. Secrets stay exclusively on the backend.

## Submission behavior

Contact submits only name, email, optional phone, subject, message and configured captchaToken. Existing service, company and working-model selections are included inside the message. Applications use browser-generated multipart boundaries and only applicantName, email, optional phone/coverLetter, cv and configured captchaToken. PDF, DOC and DOCX files must be nonempty and at most 5 MiB; server validation remains authoritative.

Both forms prevent repeated pending submissions and do not retry POST requests automatically. Turnstile resets after submission attempts. HTTP 400, 404, 413, 429, server and network failures have distinct states; NestJS string/array validation messages render as text. A lost response may mean the server already accepted a submission, so the interface advises against duplicate retries.

## Verification

```sh
node --test scripts/public-api.test.cjs
node scripts/public-integration-qa.mjs
npm run build
```

Browser verification defaults to the local frontend on port 5173 and backend on 3002. Set `QA_BASE` to use another existing preview (the verification run used `http://127.0.0.1:3000`). It reads the real jobs list directly, then intercepts browser requests for deterministic UI checks including multipart application/contact success, safe text, pagination links, all 12 languages, four viewport widths and careers accessibility. Direct requests do not verify browser CORS; a preview outside the backend allowlist still needs its exact origin configured before live browser submissions. It does not create live applications, contacts or notification emails. Unit tests exercise error codes, exact payloads, CV validation, omitted credentials, no POST retries and Retry-After handling. The older `npm run qa` script contains a historical WhatsApp wizard expectation; use `npm run qa:public-api` for the new submission flow.

Live successful contact persistence, CV storage/scanning and application notifications still require an end-to-end backend acceptance test with an actual published job. Real Turnstile verification requires the pending site key and matching domain. The current backend has no published jobs, so the real careers page correctly displays the empty state.
