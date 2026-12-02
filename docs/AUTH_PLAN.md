# Sign-in (authentication) — how it works

> Built and tested on a **local database only** (2 Dec 2026). The live site has no database yet, so on the live site `/admin` and `/student`
> (including their login pages) still answer "not found". Nothing here changes the live site until a database is connected.

## 1. Who can sign in

| Person | Account made by | Signs in at | Opens |
| --- | --- | --- | --- |
| **Administrator** | the `admin:create` command, on the server or your computer | `/admin/login` | everything in `/admin` |
| **Counsellor** | the same command with `--role COUNSELLOR` | `/admin/login` | leads, pipeline, follow-ups, counsellors, applications, colleges, courses, partnerships, notifications, profile. **Not** roles, settings, CMS, reports, commissions, advertisements or the college directory |
| **Student** | the student themselves at `/student/register` | `/student/login` | everything in `/student` |

Which pages a counsellor may open is one list (`ADMIN_ONLY_PREFIXES` in `src/server/auth/access.ts`). Change it there if the owner decides differently.
Staff accounts can never be created through the website. A student account can never open `/admin`, and a staff account never opens `/student`.

## 2. How a sign-in works

1. The person types email and password. The server finds the account, hashes the typed password the same way, and compares in constant time.
2. If right, the server makes a random token (32 bytes), stores only its **SHA-256 fingerprint** in the `Session` table, and gives the browser the token in a cookie.
3. On every request to `/admin` or `/student` the **proxy** (`src/proxy.ts`) looks the cookie up. No valid session → sent to the login page. Wrong role → sent to their own area.
4. Each area's layout checks again (`requireUserFor`), so one failing lock does not open the door.
5. Signing out deletes the session row, so the old cookie stops working at once.

## 3. Safety measures

* **Passwords** are never stored: only a scrypt hash with its own random salt (`src/lib/password.ts`, no extra package). Staff passwords need 12+ characters, students 8+. The 18 most common passwords, "same letter repeated", and a password equal to the email or name are refused.
* **Cookie:** `HttpOnly` (scripts cannot read it), `SameSite=Lax`, `Secure` on the live site (relaxed only on localhost).
* **Wrong passwords:** 5 in a row lock the account for 15 minutes. A locked account refuses even the right password. All failures give the **same answer**, so nobody can learn which emails have accounts. An unknown email still takes the same time to answer.
* **Rate limits:** 10 sign-in tries per visitor per 15 minutes; 300 for the whole site. 5 sign-ups per visitor per hour; 100 for the whole site. (Counted in server memory; resets on restart.)
* **Other websites cannot sign you in or out** (CSRF): a request whose Origin is not our own site is refused.
* **Session length:** staff 12 hours at most and 2 hours idle; students 14 days at most and 7 days idle. A **disabled** account is cut off on its next request.
* **Audit log:** sign-ins, failures, lock, wrong-door tries, sign-out and sign-ups are recorded (`AuditLog`), never with passwords or emails.
* Responses for these areas are marked `no-store` and `noindex`.

## 4. Making the first administrator

On your own computer (local database):

```powershell
npm run admin:create -- --email digiwaretechno@gmail.com --name "Your Name"
```

It asks for the password twice. **The typing is hidden**, and the password is not saved in any file, not placed in the command and never sent to anyone.
Lost the password? `npm run admin:create -- --email digiwaretechno@gmail.com --reset-password` sets a new one and signs out every browser.
(No "forgot password" email exists yet; it needs an email service.)

## 5. What is NOT done yet (honest list)

* **Password reset by email and email verification** need an email service (Hostinger's email can be used later). Until then a student who forgets the password must contact us, and an unverified email could be used to sign up.
* **Two-step sign-in (2FA)** for staff is not built. Recommended before real student data goes in.
* **Page data is still sample data.** Signing in shows the real name, but the dashboards, leads, applications and so on are the sample (DEMO) screens until their own phases make them read the database. They keep their DEMO notice.
* Changing your own password inside the account is not built yet.
* The rate limits are in server memory (fine for one server).
* Live use needs: a database on Hostinger, a backup, `npm run db:deploy`, and creating the first administrator there. See README section 3.
