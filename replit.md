# Corner Cafe - Home of Phat Foods

A professional, catering-first website for The Corner Cafe (cornercafe.com.au), a multi-venue food business in the Camira/Ipswich corridor, Queensland. The primary goal is to drive catering leads via an inquiry form with automated email responses, while also showcasing the cafe menu and connecting to social media.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Required env: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — email sending for inquiry form
- Required env: `ADMIN_EMAIL` — where catering inquiries are forwarded
- Required env: `ADMIN_PASSWORD` — admin panel login (hashed, bcrypt)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Frontend: React + TypeScript + Vite + Tailwind CSS + Shadcn/ui + Radix UI + Lucide icons
- Forms: React Hook Form + Zod validation
- Data fetching: TanStack Query
- Animation: Framer Motion (already in use)
- Email: Nodemailer (SMTP)

## Where things live

- `artifacts/corner-cafe/` — frontend SPA (public-facing website)
- `artifacts/api-server/` — Express API backend
- `lib/db/` — Drizzle ORM schema and DB connection
- `lib/api-spec/` — OpenAPI spec (source of truth for API contracts)
- `lib/api-client-react/` — generated React Query hooks
- `lib/api-zod/` — generated Zod schemas
- `attached_assets/` — reference screenshots from Google listing

## Architecture decisions

- Catering-first: the homepage hero and primary navigation lead with catering services. The cafe menu is secondary.
- Admin panel is a separate route group (`/admin/*`) protected by session-based auth (simple email/password login, no OAuth needed).
- Menu data is stored in the database, not hardcoded, so the owner can update pricing via the admin panel without developer intervention.
- Email automation uses SMTP (Nodemailer) for simplicity. No third-party email service required initially.
- Social media feed is embedded via Instagram's oEmbed/Basic Display API or a simple feed widget.

## Product

### Public-Facing Pages

1. **Homepage** (catering-first hero)
   - Hero section emphasising catering services ("Corporate & Event Catering" as primary CTA)
   - Secondary hero for the cafe itself
   - Catering packages overview (5 standard packages, keep it simple)
   - Cafe menu highlights (signature dishes)
   - Social proof (Google rating 4.9 stars, reviews)
   - Social media live feed (Instagram posts embedded)
   - Location info, opening hours, contact
   - Footer with social links, privacy policy, domain: cornercafe.com.au

2. **Catering Page** (`/catering`)
   - Full catering menu with pricing (editable from admin)
   - 5 standard catering packages with descriptions and per-head pricing
   - Service areas covered (Ipswich, Logan, Brisbane south-side, job sites)
   - Minimum order quantities and lead time info
   - Clear CTA to the inquiry form

3. **Catering Inquiry Form** (`/catering/enquire` or modal)
   - Fields: Name, Company/Organisation, Email, Phone, Event Date, Estimated Headcount, Package Interest (dropdown of the 5 packages + "Custom"), Message/Special Requirements
   - On submit:
     - Save to database (catering_inquiries table)
     - Send automated acknowledgement email to the customer ("Thanks for your inquiry, we'll be in touch within 24 hours")
     - Send notification email to the business owner with full inquiry details
   - Success page/toast confirmation
   - Form validation with Zod

4. **Cafe Menu Page** (`/menu`)
   - Full cafe menu with categories (Breakfast, Lunch, Drinks, Specials)
   - Each item: name, description, price, optional photo
   - Prices pulled from database (updatable via admin panel)
   - Note: 10% CPI price increase imminent, so easy editing is critical

5. **About / Our Story** (`/about`)
   - Brief business story
   - Multiple venues mentioned (The Corner Cafe Camira, food trucks, Oxley site, Logan site)
   - Team/owner introduction (optional)

6. **Contact / Find Us** (`/contact`)
   - Address: Shop 6/320 Old Logan Rd, Camira QLD 4300
   - Opening hours
   - Phone number
   - Google Maps embed
   - Link to Uber Eats for delivery orders

### Admin Panel (`/admin`)

Protected area for the business owner to self-manage content.

1. **Login** — simple email/password authentication (session-based)
2. **Menu Editor**
   - CRUD for menu items (name, description, price, category, photo URL, active/hidden toggle)
   - Bulk price update tool (e.g. "increase all prices by 10%") for the CPI adjustment
   - Drag-and-drop ordering within categories
3. **Catering Packages Editor**
   - CRUD for catering packages (name, description, price per head, minimum headcount, items included)
4. **Inquiries Dashboard**
   - Table view of all catering inquiries (date, name, company, event date, headcount, package, status)
   - Status management: New > Contacted > Quoted > Booked > Completed
   - Click to view full details
   - Quick-reply button (opens email client with pre-filled reply)
5. **Settings**
   - Business info (address, phone, hours, social links)
   - Email settings (notification recipient address)
   - Site metadata (SEO title, description)

### Email Automation

- **Customer acknowledgement** (on inquiry submit): branded HTML email confirming receipt, expected response time
- **Owner notification** (on inquiry submit): plain-text email with all inquiry details, link to admin panel
- Template-based (stored as HTML in codebase, variables injected)

### Social Media Integration

- Instagram feed embed on homepage (latest 6-9 posts in a grid)
- Links to Facebook, Instagram in header/footer
- Open Graph metadata for sharing (already have opengraph.jpg)

## Database Schema

Tables needed:

- `menu_categories` (id, name, sort_order, active)
- `menu_items` (id, category_id FK, name, description, price_cents, image_url, sort_order, active, created_at, updated_at)
- `catering_packages` (id, name, description, price_per_head_cents, min_headcount, items_included JSON, sort_order, active, created_at, updated_at)
- `catering_inquiries` (id, name, company, email, phone, event_date, headcount, package_id FK nullable, message, status enum, created_at, updated_at)
- `admin_users` (id, email, password_hash, created_at)
- `site_settings` (key, value) — key-value store for business info, hours, etc.

## User preferences

- Domain: cornercafe.com.au (purchased, ready to point)
- Owner wants SIMPLE interface. Not tech-savvy. Admin panel must be dead simple.
- Prototype deadline: Tuesday 2 June 2026
- Client is very busy for 2 weeks (new food site opening). Minimal back-and-forth.
- Photos will come from: Uber Eats page scrape + client uploads via Google Drive
- Content for menus: client will provide catering menu, pricing schedule, images
- The 10% price increase must be easy to apply (bulk update tool in admin)
- "5 packages, keep it simple" — catering packages should be straightforward
- Physical marketing materials (flyers) are separate (handled offline by Eleverity)

## Gotchas

- Do NOT use placeholder prices in production. Use realistic Australian cafe pricing ($15-30 mains, $5-7 coffees). Current placeholders ($22, $18, $28) are fine as starting points.
- The "After Dark" section (Friday/Saturday dinner service) should remain but is secondary to catering.
- Uber Eats link for delivery orders, not a built-in ordering system.
- All prices in AUD, displayed as whole dollars (no cents unless needed).
- Mobile-first responsive design is critical (tradies on job sites will view on phones).
- Social feed: if Instagram API is too complex for prototype, use a simple static grid of images that the admin can update.

## Priorities for Prototype (by Tue 2 June)

1. Homepage with catering-first messaging
2. Catering page with packages and inquiry form (form submits, emails send)
3. Cafe menu page (data from DB, editable)
4. Admin panel with menu editor and inquiry viewer
5. Bulk price update in admin
6. Mobile responsive throughout
7. Social links in header/footer
8. Contact/location page with Google Maps embed

Lower priority (post-prototype):
- Instagram live feed integration
- Advanced inquiry status workflow
- SEO optimisation
- Analytics integration

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- Current frontend has a solid design foundation (animations, typography, colour palette). Extend it, don't restart.
- The warm earthy colour palette (browns, deep reds, cream) suits the brand. Keep it.
- Font: serif for headings (established), sans for body. Keep this pattern.
