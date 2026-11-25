# College Today

All India college discovery and admission counselling platform.
Domain: **collegetoday.in** · Tagline: *Your Dream College, Our Guidance!*

Built with Next.js (App Router), TypeScript, Tailwind CSS, Lucide icons, Prisma and MySQL.

> **Status:** Task 1 (foundation). The public website is built. The admin console, student
> portal and database features are placeholders that are filled in by later tasks.

---

## 1. What you need installed

| Tool | Check with | Needed version |
| --- | --- | --- |
| Node.js | `node -v` | 20.9 or newer (24 works) |
| npm | `npm -v` | comes with Node |
| Git | `git --version` | any recent version |
| MySQL | only when you start using the database | 8.x (Hostinger provides it) |

## 2. Run the website on your computer

Open a terminal inside this folder, then:

```bash
npm install        # downloads the libraries (first time only)
npm run dev        # starts the website
```

Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the terminal to stop.

The public website works **without any database**. You do not need a `.env` file yet.

### Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the site for development (updates as you edit) |
| `npm run build` | Make the production version (also checks for errors) |
| `npm start` | Run the production version (run `npm run build` first) |
| `npm run typecheck` | Check the TypeScript code for mistakes |
| `npm run import:colleges` | Load colleges from `data/colleges.csv` into the site |

## 3. Set up the database (do this later, when you are ready)

1. Create a MySQL database (on Hostinger: **hPanel → Databases → MySQL Databases**).
2. Copy the template: `copy .env.example .env` (Windows) or `cp .env.example .env` (Mac/Linux).
3. Open `.env` and replace `DATABASE_URL` with your real details:
   `mysql://USERNAME:PASSWORD@HOST:3306/DATABASE_NAME`
4. Create the tables: `npm run db:migrate` (while developing) or `npm run db:deploy` (on the server).
5. Check it: start the site and open <http://localhost:3000/api/health>. It should say
   `"databaseConfigured": true`.

**Never commit `.env` to Git or share it.** It is already listed in `.gitignore`.

## 4. Folder structure

```
College_Today/
├── prisma/
│   └── schema.prisma          Database tables (User, Enquiry, College)
├── public/                    Images and icons served as-is
├── data/                      CSV files for importing colleges
├── scripts/                   Helper scripts (college importer)
└── src/
    ├── app/
    │   ├── layout.tsx         Fonts + global settings only
    │   ├── globals.css        Design system (colours, fonts, animations)
    │   ├── manifest.ts        PWA manifest (installable app info)
    │   ├── (public)/          The public website  ->  /, /about, /colleges ...
    │   ├── (admin)/admin/     Staff console       ->  /admin       (placeholder)
    │   ├── (student)/student/ Student portal      ->  /student     (placeholder)
    │   └── api/               Backend endpoints   ->  /api/health, /api/enquiries
    ├── components/
    │   ├── ui/                Reusable pieces: Button, Card, Badge, Field, Section ...
    │   ├── layout/            Navbar, Footer, Logo, PortalShell
    │   ├── sections/          Big page sections (Hero, FAQ ...)
    │   └── forms/             Forms (EnquiryForm)
    ├── data/                  Website content and college data
    ├── lib/                   Shared helpers (db.ts, api-response.ts, validation.ts)
    ├── server/                Backend logic (see below)
    └── types/                 Shared TypeScript types
```

The folder names in round brackets, like `(public)`, are **route groups**. They organise code and
give each area its own layout, but they do **not** appear in the web address.

## 5. How the backend is organised

Every request flows in one direction, which keeps the code tidy and easy to change:

```
Browser / future mobile app
        │
   src/app/api/.../route.ts      receives the request, sends the reply
        │
   src/server/validators/        checks the data is valid (never trust the browser)
        │
   src/server/services/          business rules (e.g. assign a lead to a counsellor)
        │
   src/server/repositories/      the only code that talks to the database (Prisma)
        │
      MySQL
```

All API replies use the same shape (see `src/lib/api-response.ts`):

```json
{ "ok": true,  "data": { } }
{ "ok": false, "error": { "code": "BAD_REQUEST", "message": "...", "fields": { } } }
```

Current endpoints:

- `GET /api/health` – is the app alive, and is the database configured?
- `POST /api/enquiries` – saves a website enquiry. Returns `503` until `DATABASE_URL` is set.
  The website form keeps working in demo mode until you connect it (set
  `NEXT_PUBLIC_API_BASE_URL` to `/api`, a later task).

## 6. Design system

Colours are defined once in `src/app/globals.css`:

- **Navy** `#102B5C` (`navy-900`) · **Royal blue** `#246BCE` (`navy-500`) · **Orange** `#FF8A24` (`saffron-500`)
- Off-white `#F5F8FC` (`navy-50`) · Soft blue `#DCE8F7` (`navy-100`)
- Fonts: Manrope (headings) and Plus Jakarta Sans (body)

## 7. Business rules built into the code

- A college is only shown as a "partner" when College Today has a **written agreement** with it
  (`College.hasAgreement` in the database). Until then, listings come from public sources such as
  the UGC and are labelled with their source.
- Testimonials and sample listings are clearly marked as demo content.
- Never invent accreditation, rankings, placement numbers or fees.

## 8. Not done yet / pending

- Login for admin and students (Task 2 and later)
- Saving enquiries to the database from the website form (needs your MySQL details)
- Admin screens for leads, students, colleges and commissions
- Student portal screens
- Deployment to Hostinger (not started; do this only when you decide)
- Real photos, real office hours, and verified college details

## 9. Hosting note (Hostinger Cloud Startup)

Prisma uses a small helper program ("query engine") that must match the server's operating system.
When we deploy, we will confirm the right setting for Hostinger and add it to `schema.prisma`
(`binaryTargets`) if needed.
