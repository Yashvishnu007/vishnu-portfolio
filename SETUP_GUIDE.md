# 🚀 Deepak Portfolio — Cloudflare Worker Email Setup
# Everything is FREE — No credit card needed!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## STEP 1 — Get Free SendGrid API Key
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Go to https://sendgrid.com → Sign Up FREE
2. Verify your email
3. Go to Settings → API Keys → Create API Key
4. Select "Full Access" → Create
5. COPY the API key (shown only once!)
   Looks like: SG.xxxxxxxxxxxxxxxxxxxxxxxxx

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## STEP 2 — Deploy Cloudflare Worker
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Go to https://workers.cloudflare.com
2. Sign Up FREE (just email needed)
3. Click "Create a Worker"
4. DELETE all default code in the editor
5. PASTE the entire code from worker.js
6. Click "Save and Deploy"
7. COPY your worker URL shown at top
   Looks like: https://deepak-portfolio-worker.yourname.workers.dev

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## STEP 3 — Add Secret Variables
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In Cloudflare Worker dashboard:
1. Go to Settings → Variables
2. Add these two variables:

   Variable Name     │ Value
   ──────────────────┼──────────────────────────────
   SENDGRID_API_KEY  │ SG.your-sendgrid-key-here
   YOUR_EMAIL        │ your-gmail@gmail.com

3. Click Save

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## STEP 4 — Update index.html
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Open index.html, find this line near the bottom:

  const WORKER_URL = "https://deepak-portfolio-worker.YOUR-NAME.workers.dev";

Replace YOUR-NAME with your Cloudflare username from Step 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## STEP 5 — Host Portfolio FREE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Option A — Netlify (easiest):
  1. Go to https://netlify.com → Sign Up
  2. Drag and drop index.html onto dashboard
  3. Done! Live URL in seconds ✅

Option B — GitHub Pages:
  1. Create GitHub account
  2. New repo → Upload index.html
  3. Settings → Pages → Enable
  4. Live at: https://yourname.github.io/repo-name ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## ✅ HOW IT WORKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
User fills form → index.html sends data to Cloudflare Worker
→ Worker calls SendGrid API → Email arrives in YOUR inbox
→ Auto-reply also sent to the person who contacted you 🎉

FREE Limits:
  • Cloudflare Worker: 100,000 requests/day FREE
  • SendGrid:          100 emails/day FREE
