# Smart Guide chat (free) — how it works and how to grow it

> Built after the owner asked for a **free** chat. It is **not an AI model**. It costs nothing, needs no API key and sends nothing
> to any outside service. It runs entirely in the visitor's browser.

## 1. What it does

A small chat button ("Ask the guide", bottom left on every public page; WhatsApp stays bottom right). The visitor types a question in
English, Hindi (Devanagari) or Hinglish. The guide matches words in the question to a fixed list of topics and answers **only from facts already on this website**:

| Topic | Answers from |
| --- | --- |
| Admission steps (UG, PG, Diploma) | `src/data/admission.ts` |
| Documents | the UG admission guide and the documents checklist post |
| Entrance exams (JEE, NEET, CUET, CLAT, CAT, GATE) | `src/data/exams.ts` (never dates or fees) |
| Courses (engineering, management, medical, law, design, science, commerce, aviation/hospitality) | `src/data/courses.ts` |
| Colleges in a state or city | the UGC-based lists (`src/data/college-queries.ts`), labelled "not verified by College Today" |
| Fees, scholarships, genuine colleges, seat-booking payments, "do you rank colleges" | `src/data/faqs.ts` |
| Talk to a counsellor | phone, WhatsApp and the enquiry form from `src/data/site.ts` |
| Anything else | an honest "I am not sure" plus the counsellor buttons |

## 2. Rules built into it

* **Never** states fees, admission dates, rankings, placements or any guarantee of admission or a scholarship.
* **Never** invents a college. It only points to the existing listing pages.
* Says plainly that it is an **automated guide, not a person**.
* If a message looks like a phone number, Aadhaar, OTP, password or card detail, it refuses to continue with it and points to the consent-based enquiry form. It does not repeat the message.
* **Nothing is saved or sent.** The conversation lives only in the open page and disappears on refresh. This is a privacy advantage: no student data reaches any server from the chat.
* Keyboard: Esc closes it and returns focus to its button; the message list is announced to screen readers; every button is at least 44 px.

## 3. Files

| File | Job |
| --- | --- |
| `src/lib/chat/engine.ts` | The topics, the word matching and the answers (no React) |
| `src/components/chat/ChatWidget.tsx` | The button and chat window |
| `src/app/(public)/layout.tsx` | Puts the widget on every public page (not on admin or student pages) |

The answering code is loaded only when someone first opens the chat, so normal page loads do not get heavier.

## 4. Honest limits

* It understands **keywords, not meaning**. A sentence it has no topic for gets the "not sure" reply. This is by design: it never guesses.
* It cannot remember what was said earlier in the chat.
* It cannot save a counselling request. Until a database exists, it hands the visitor to Call, WhatsApp or the enquiry form. (The enquiry form itself only delivers once the database is connected.)
* Hindi replies mix Devanagari and English words, and answers taken from site content stay in English.

## 5. Adding or changing an answer

Open `src/lib/chat/engine.ts`. Each topic is one entry in `intents` (a list of trigger words and a function that builds the reply). To teach it a new topic, add an entry with trigger words and an answer that comes from site data, never from memory. Facts that change (fees, dates, ranks) must not be added.

## 6. Upgrading to a real AI later (optional, paid, needs owner approval)

If the owner later wants free-form AI answers: add one server route (`src/app/api/chat/route.ts`) that calls the chosen AI service with the key kept in the hosting settings, with these conditions: answers grounded only in verified site data; the same refusal rules as above; per-visitor rate limit and a monthly spending cap set in the provider's dashboard; no storing of messages; a kill switch (`CHAT_ENABLED`). The browser widget can stay as it is; only `answer()` would call that route. Free AI plans are not recommended for student conversations because some use chats to improve their models.
