# Project Overview — College Today

> Planning document. Describes the project; it is not application code.

## 1. What College Today is

**College Today** (`collegetoday.in`) helps students across India find suitable colleges and courses,
and guides them through admission. Tagline: *Your Dream College, Our Guidance!*

Office (real, supplied by the owner): 3rd Floor, Sudama Bhawan, Opp. AMS Park, Boring Road, Chauhara, Patna - 1.
Email: collegetodaypatna@gmail.com. Phones: 72800 20073 to 72800 20077. *(Office hours are still a placeholder.)*

## 2. Business model

| Revenue / value | How it works | Key rule |
| --- | --- | --- |
| Admission counselling | Students book a free first session; further paid services as the owner decides | Never promise guaranteed admission |
| College commissions | Earned when a student takes admission, **only** under a written agreement with that college | Track against the signed agreement; "received" only when money is actually received |
| College discovery | Search and compare colleges to attract students | Show only verified or clearly sourced facts |
| Lead generation | Enquiry forms create leads for counsellors | Contact only with recorded consent |
| Future | Student portal, mobile app (PWA, then Android) | Reuse the same API |

## 3. Who it serves

- **Students** (16-24), often on mobile phones, many first-generation applicants.
- **Parents**, who need clear and trustworthy information.
- **Staff**: counsellors and admins managing leads and students.
- **Owner**: a beginner; every technical step must be explained simply.

## 4. Scope by stage

| Stage | Contents | State |
| --- | --- | --- |
| Public website | Home, About, Colleges, Courses, Admission Process, Contact | Built |
| Foundation | Route groups, API skeleton, draft database schema, README | Built (no database connected) |
| Skill system + docs | `CLAUDE.md`, 12 skills, planning documents | This setup |
| Remaining frontend | College detail/comparison, search, legal pages, portal screens with mock data | Planned |
| Backend and database | Store enquiries, authentication, admin and student features | Planned, **after frontend approval** |
| Commission tracking | Agreements, applications, payments | Planned |
| Mobile | PWA, then Android | Future |

## 5. Current data

- 442 universities imported from the UGC "State Universities" list (as on 16.11.2022). These are **unverified, source-labelled**
  listings with no fees, courses, rankings or photos.
- Original sample colleges (fictional) remain in `src/data/colleges.ts` and must be labelled **DEMO** if ever shown.
- Testimonials on the site are **DEMO** content.

## 6. Business rules (apply everywhere)

1. Never invent college rankings, recognition, accreditation, placement statistics, fees, admission dates or partnerships.
2. Label sample college data clearly as DEMO.
3. Do not promise guaranteed admission.
4. Sponsored listings must be clearly identified.
5. Student personal information must be protected.
6. Student contact requires appropriate consent.
7. Student documents must remain private.
8. College commission is tracked against actual written agreements.
9. Never mark commission as received until payment is actually received.
10. Public college information is verified before publication.

## 7. Success measures (to be agreed with the owner)

Enquiries per month, response time to new leads, counselling-to-application rate, applications-to-admission rate,
verified college pages published, commission invoiced versus received. No targets are set yet; none are assumed.

## 8. Related documents

`CLAUDE.md`, `TECHNICAL_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `DATABASE_PLAN.md`, `SEO_STRATEGY.md`,
`SECURITY_POLICY.md`, `DEVELOPMENT_ROADMAP.md`, `DEPLOYMENT_PLAN.md`.
