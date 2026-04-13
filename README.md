# Elite Auto Center (Next.js + Tailwind)

Production-ready website for Elite Auto Center with a premium landing page, booking flow, contact form, saved customers, and outreach tools.

Getting Started

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

Build for Production

```bash
npm run build
npm start
```

Deployment

- This app is a server-rendered Next.js project with API routes, so it needs a Node.js host.
- You can run it on any provider that supports Node.js processes and environment variables.
- If you move away from Vercel, keep your domain DNS pointed at the new host and keep the mail-related DNS records unchanged if email stays with STRATO.

Notes
- Uses Next.js + Tailwind + Framer Motion for subtle motion.
- Edit components in `components/` and styles in `styles/globals.css` to tune the brand.

Contact Questions Setup

1. Copy `.env.example` to `.env.local` and add your Supabase values.
2. Run the SQL in `supabase/contact_messages.sql` inside your Supabase SQL editor.
3. The homepage question form posts to `POST /api/contact-questions` and stores messages in the `contact_messages` table.
4. The backend expects a service role key on the server so inserts stay private to the API route.

Outreach Campaign Setup

1. Run the SQL in `supabase/outreach_campaign.sql` inside Supabase.
2. Add the Resend values in `.env.local`, especially `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_RECEIVING_DOMAIN`, and `RESEND_WEBHOOK_SECRET`.
3. Open `/outreach` to add leads manually, remove them, update status, and run automation on demand.
4. `POST /api/leads` creates a lead. In `OUTREACH_AUTOMATION_MODE=immediate`, the first email is sent right away.
5. `GET /api/outreach/run` is safe for cron use. Trigger it from your hosting provider's scheduler or any external cron service every hour, and the route will only send during the configured local send window.
6. `POST /api/outreach/webhooks/resend` handles Resend events and updates `sent`, `opened`, and `replied` states.
7. Follow-ups are automatic after 2-3 days, capped at 2 reminders per lead.

Hero Image

- For a premium cinematic result, place a high-resolution workshop or automotive photo at `public/hero.jpg`.
- The image should be dark with dramatic lighting, realistic and premium.
- The app will use `/hero.jpg` for the hero; replace it with your licensed image.
