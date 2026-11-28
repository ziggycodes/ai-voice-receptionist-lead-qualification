# AI Voice Receptionist — Lead Qualification Prototype

A prototype that automates lead qualification for a sales/service business with a simulated AI voice receptionist. No real telephony is used: a public form submission is turned into a simulated call transcript, sent to an AI summarizer endpoint (real OpenAI if a key is provided, otherwise a built-in mock), and the result is shown to the user and to an admin dashboard.

## Features

- **Public lead form** — name, phone number, interest description, preferred contact time
- **Simulated call + AI summary** — on submission the input becomes a call transcript and is sent to `POST /api/ai/summarize`, which returns:
  - a call greeting
  - the lead's interest restated in one sentence
  - the detected date/time preference
  - an assigned interest type (e.g. Tax Consultation, Fashion Reselling, Pricing Enquiry, Booking, Sales Enquiry, Support, General Enquiry)
  - a combined AI summary string
- **Thank-you page** — shows the user what the AI receptionist understood
- **Admin dashboard** — hard-coded login, lead table, filters, detail view, status changes, follow-up trigger, CSV download
- **In-memory persistence** — leads persist for the server session and reset when the server restarts. All data access is isolated in `lib/store.ts` so it can be swapped for a real database (Prisma/SQLite/Postgres) without changing the UI or API routes.

## Tech stack

- Frontend: React + Next.js (App Router) + Tailwind CSS
- Backend: Next.js API routes
- LLM: OpenAI (`gpt-4o-mini` by default) if `OPENAI_API_KEY` is set, otherwise a deterministic mock in `lib/ai.ts`

## Setup

Requirements: Node.js 18 or newer.

```bash
npm install
cp .env.example .env.local   # optional: add OPENAI_API_KEY here for real LLM summaries
npm run dev
```

Open http://localhost:3000

Production build:

```bash
npm run build
npm start
```

Without an `OPENAI_API_KEY` the app works fully in mock mode — no key is required to run or assess it.

## How to use

### 1. Submit a lead (public user)

1. Open http://localhost:3000
2. Fill in name, phone, interest description and preferred contact time, e.g.
   - Name: Amara Osei
   - Phone: +234 800 123 4567
   - Interest: I need help filing my taxes and want a consultation
   - Preferred contact time: Tomorrow afternoon
3. Submit. You are redirected to a thank-you page showing the greeting, the one-sentence interest summary, the detected contact time and the assigned interest type.

### 2. Review leads (admin)

1. Open http://localhost:3000/admin (or use the Admin dashboard link on the home page)
2. Log in with the assessment-only credentials:
   - Username: `admin`
   - Password: `admin123`
3. In the dashboard you can:
   - See all leads in a table: name, phone, interest, submitted date/time, AI summary, interest type, status
   - Filter by submission date and by AI-assigned interest type
   - Click **View** on a lead for full details: full simulated call transcript, AI summary and contact info
   - Change a lead's status to **Unreviewed**, **Qualified** or **Rejected** (shown in both table and detail view)
   - Click **Follow-up** to simulate sending a follow-up message — an in-app notification confirms it, the event is logged to the server console, and a follow-up timestamp is saved on the lead
   - Click **Download CSV** to download the currently filtered leads as `leads-YYYY-MM-DD.csv`

## How to test

1. Submit the example lead above and confirm the thank-you page shows interest type **Tax Consultation**.
2. Submit a second lead with interest "I want to start reselling fashion items" and confirm it is classified **Fashion Reselling**.
3. Log in as admin and confirm both leads appear in the table.
4. Filter by today's date and by each interest type — only matching leads should show.
5. Open a lead, change its status to Qualified, and confirm the table updates.
6. Trigger a follow-up and confirm the notification appears.
7. Download the CSV and confirm it contains both leads with their transcripts and summaries.

## API reference

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ai/summarize` | Body: `{ name, phone, interest, preferredContactTime }`. Returns greeting, summarySentence, detectedTime, interestType, aiSummary and transcript. Uses OpenAI if configured, otherwise the mock. |
| POST | `/api/leads` | Creates a lead: builds the transcript, calls the summarizer, stores the lead with status `unreviewed`. Returns the created lead (201). |
| GET | `/api/leads?date=YYYY-MM-DD&interestType=Tax%20Consultation&status=qualified` | Lists leads, optionally filtered. All query params are optional. |
| GET | `/api/leads/:id` | Returns one lead with its full transcript and AI summary. |
| PATCH | `/api/leads/:id` | Body: `{ "status": "qualified" }` — status must be `unreviewed`, `qualified` or `rejected`. |
| POST | `/api/leads/:id/follow-up` | Simulates a follow-up: logs to console, stamps `followUpAt`, returns a confirmation message. |
| GET | `/api/leads/export?date=&interestType=` | Downloads leads as CSV, respecting the same filters. |

Example:

```bash
curl -X POST http://localhost:3000/api/ai/summarize \
  -H "Content-Type: application/json" \
  -d '{"name":"Amara Osei","phone":"+234 800 123 4567","interest":"I need help filing my taxes","preferredContactTime":"Tomorrow afternoon"}'
```

## Project structure

```
app/
  page.tsx                    Public lead form page
  thank-you/[id]/page.tsx     Thank-you / AI summary page
  admin/page.tsx              Admin login + dashboard (table, filters, CSV download)
  api/
    ai/summarize/route.ts     LLM / mock summarizer endpoint
    leads/route.ts            List (GET) and create (POST) leads
    leads/[id]/route.ts       Get (GET) and update status (PATCH)
    leads/[id]/follow-up/route.ts  Simulate follow-up (POST)
    leads/export/route.ts     CSV export (GET)
components/
  LeadForm.tsx  LeadDetail.tsx  StatusBadge.tsx  Toast.tsx
lib/
  types.ts    Lead, AiSummary and status types
  store.ts    In-memory store — swap this file for a real database
  ai.ts       Transcript builder, mock summarizer, OpenAI integration
  csv.ts      Leads-to-CSV conversion
```

## Swapping in a real database

Replace the array in `lib/store.ts` with database calls (e.g. Prisma) while keeping the exported functions — `createLead`, `listLeads`, `getLead`, `updateStatus`, `markFollowUp` — with the same signatures. No other file needs to change.

## Notes / limitations (by design for this assessment)

- No real telephony or voice: the "call" is a simulated text transcript.
- Admin login is hard-coded (`admin` / `admin123`) for assessment only — do not use in production.
- Leads are stored in memory only and are lost when the server restarts.
- Mobile responsiveness and production hosting are out of scope.
