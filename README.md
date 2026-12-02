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

## 3. The database

Two databases are used, and they must never be mixed up:

| Where | Which database | How tables are made |
| --- | --- | --- |
| **Your computer** (practice) | `college_today_dev` in XAMPP (MariaDB), user `ct_dev` limited to it | `npm run db:migrate` (also needs `college_today_shadow`, a scratch copy Prisma uses to check changes) |
| **The live site** (Hostinger) | a MySQL database you create in hPanel | `npm run db:deploy`, **only after a backup and with the owner's approval** |

**On your computer.** Copy `.env.example` to `.env` and fill in `DATABASE_URL` and `SHADOW_DATABASE_URL`
(`mysql://USER:PASSWORD@127.0.0.1:3306/DATABASE_NAME`). Then `npm run db:migrate`. To let the website form send
real enquiries to this database, add `NEXT_PUBLIC_API_BASE_URL=/api` and restart. Open <http://localhost:3000/api/health>:
it should say `"database": "ok"`.

**On the live site** (do this step by step with Claude, never alone):
1. hPanel → **Databases → MySQL Databases**: create a database and a user, and note the details.
2. hPanel → your Node.js app → **Environment variables**: add `DATABASE_URL` (never in Git).
3. Take a database backup, then run `npm run db:deploy` once.
4. Only then add `NEXT_PUBLIC_API_BASE_URL=/api` and rebuild. Until it is set, the website form stays in demo mode and sends nothing.

Tables today: `User`, `Session`, `AuditLog`, `Enquiry`, `ConsentRecord` (proof of consent, one row per channel) and `College`.

**First administrator** (after the tables exist; the password is typed privately in the terminal, never in a file or in chat):
`npm run admin:create -- --email you@example.com --name "Your Name"`. Details and safety rules: `docs/AUTH_PLAN.md`.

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

- `GET /api/health` – is the app alive, is the database configured, and does it answer (`database`: `ok`, `error` or `not-configured`)?
- `POST /api/enquiries` – saves a website enquiry together with its consent records. Returns `503` until `DATABASE_URL` is set.
  Safety limits: 5 enquiries an hour per visitor and 300 an hour for the whole site (`429`), bodies over 10,000 characters are refused (`413`),
  and every field is checked on the server. The website form stays in demo mode until `NEXT_PUBLIC_API_BASE_URL` is set to `/api`.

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

- Login is built and tested locally (see `docs/AUTH_PLAN.md`). On the live site `/admin` and `/student` stay closed until a database is connected
- Password reset by email, email verification and two-step sign-in for staff
- Switching the live website form to the real database (needs the Hostinger database, a backup and your approval)
- Admin screens for leads, students, colleges and commissions
- Student portal screens
- Deployment to Hostinger (not started; do this only when you decide)
- Real photos, real office hours, and verified college details

## 9. Hosting note (Hostinger Cloud Startup)

Prisma uses a small helper program ("query engine") that must match the server's operating system.
When we deploy, we will confirm the right setting for Hostinger and add it to `schema.prisma`
(`binaryTargets`) if needed.
