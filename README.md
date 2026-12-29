# Secure Seniorz v2

Use Node 22 or 24 and npm ci. Supply NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local or in the hosting platform before building. Use the public publishable key only. Never put privileged keys in a NEXT_PUBLIC variable.

Run npm run dev locally or npm run build followed by npm start for production. The browser sends the selected content to the existing ai-scam-detector Supabase function. Confirm the function accepts the publishable apikey, permits the preview origin and supports text, image and audio before launch. Verify privacy disclosures and retention with the provider. The local keyword fallback runs only after a failed text submission. Uploaded files have no offline analysis.

Use node --test tests/signals.mjs with Node 24 for detector tests.

## Migrated site

The Explore section links to the presentation scheduler, educational guides, training, fraud statistics, trackers, recovery checklist, assistant, organization and community pages. Article and alerts aliases cover legacy links. /privacy and /terms contain draft text for review. Readdy scheduling loads on request on /presentation. Some original media still uses external hosting.

The /api/alerts route reads the FTC public RSS feed with a one-hour cache. If that fetch fails, the site explicitly labels the saved headlines in components/recent.json. State figures in the legacy tracker are simulated. The community and member list are browser demonstrations with sample data. Do not treat them as an authenticated service.

The /subscribers dashboard is disabled without SUBSCRIBER_ADMIN_PASSWORD. If configured it requires HTTP Basic authentication as admin over HTTPS. Keep it disabled until the existing Supabase newsletter function independently verifies administrator access. The frontend gate does not protect any external API. The legacy documentation and sample data require editorial review.

The frontend depends on existing hosted Supabase functions ai-scam-detector, chatgpt-assistant, fetch-government-scam-data, fetch-comprehensive-fraud-data, fetch-fraud-news and newsletter-subscribe. These services and DNS are not deployed by this repository. Check their CORS, authentication, privacy and data accuracy before going live.

## Detector checks

Check on this device uses message patterns, URL normalization, registrable-domain comparison, known brand checks and a local QR decoder. It does not visit submitted addresses. The optional sender, known site and QR fields are used locally only. The AI button sends the message or selected media. If the model returns LOW and local text flags are present the combined rating becomes MEDIUM with an explanation. These are heuristics and can produce both false positives and misses. Audio is evaluated by transcript, without speaker verification.

## V2 backend

The browser uses the new project's **publishable** key by default. If replacing projects, update the public defaults, local variables and edge key checks together. Only the public key belongs in the client. The AI functions require OPENAI_API_KEY in Supabase Edge Function Secrets. Each project has a shared allowance of 60 AI calls and 60 subscription attempts per hour. Tune these limits and add abuse protection before promotion. Use the Supabase Auth URL configuration to allow the deployed /account return URL.

The member center supports password authentication, newsletter enrollment, private category reports and moderated tips. No newsletter delivery service is configured. Approve tips manually after review. For subscriber access both the server password and a signed-in Supabase administrator with app_metadata.role set to admin are required. Keep the password unset until needed. The original demo remains separate. State statistics are simulated. The resources archives use static data.
