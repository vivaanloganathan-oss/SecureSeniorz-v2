# Secure Seniorz v2

Use Node 22 or 24 and npm ci. Supply NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local or in the hosting platform before building. Use the public publishable key only. Never put privileged keys in a NEXT_PUBLIC variable.

Run npm run dev locally or npm run build followed by npm start for production. The browser sends the selected content to the existing ai-scam-detector Supabase function. Confirm the function accepts the publishable apikey, permits the preview origin and supports text, image and audio before launch. Verify privacy disclosures and retention with the provider. The local keyword fallback runs only after a failed text submission. Uploaded files have no offline analysis.

This is the first homepage milestone. Preserve the current domain until review, backend verification and migration of existing routes are complete.
