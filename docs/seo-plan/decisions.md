# Darshan's answers to the brief's [confirm] items (16 December 2026)

These override the brief. Where the brief says "[confirm with Darshan]", use this file.
The values that code reads live in `config/site.ts`.

1. **Phone: two numbers, two jobs.**
   - Calls: 07544 193175, labelled "Call us". Used for tel: links and the schema `telephone` field.
   - WhatsApp: 07351 799563, labelled "WhatsApp us" (WhatsApp Business). Used only for WhatsApp links.
2. **Email:** photoboothhireswansea@gmail.com is the only correct address. photoboothhireinwales@gmail.com must not appear anywhere.
3. **DBS: not in place yet.** Sorted once Darshan is in the UK. Never claim it as done.
4. **Public liability insurance and PAT testing: not in place yet.** Same rule.
   - Keep any mention low-key: at most one small line of plain text in the FAQ or footer. No badges, bold, headings or trust bar.
   - Keep `TODO(confirm)` comments so the wording can be upgraded as each one is done (flags in `COMPLIANCE`, config/site.ts).
5. **VAT: not VAT registered.** Remove "VAT included" and "VAT invoice" everywhere; just show prices. Never mention VAT.
6. **Deposit: none needed to book.** `DEPOSIT = 0` in config. It would be £50 if one is ever introduced; never show £50 on the site.
7. **Kit:** the Glam Booth and the Enclosed Booth both come to the UK; keep them. The attendant choice is real: say "male or female attendant available". Never say who the attendant is.
8. **Set-ups and extras:**
   - **Outdoor:** no open-air set-ups. Outdoors only under a tent or marquee, on stable, level ground, never on sand or beaches. Indoor venues, covered outdoor decks and gardens with a tent are fine. Phrase it politely as a venue requirement (the kit is high value). Remove or reword any beach set-up claims.
   - **Strip wording:** any wording and design the client wants, including Welsh or bilingual. Say it plainly (no TODO).
   - **Women-only space for Eid:** offered. Show this as a clearly visible highlighted callout, not small print:
     > We arrive 1 hour before your event to set up. Set-up may include a male team member, who leaves once the booth is ready. A female attendant then runs the booth for the whole event.

## Not for the site, for Darshan
- Check that the `RESEND_TO_EMAIL` environment variable on Vercel is photoboothhireswansea@gmail.com, so enquiry emails go to the right inbox. The code falls back to `RESEND_FROM_EMAIL` if it is unset.

## Extra prints (answered 17 December 2026)
Keep "Extra prints" in the package lists. Every session gets its unlimited prints as normal: each photo session prints 2 strips (one 4x6 print cut into two 2x6 strips), and guests can queue again for as many sessions as they like. "Extra prints" means that if a guest asks for more copies of a strip they already printed, we print them. This comes with 4 and 5 hour packages on every booth (moved from 3 hours on Darshan's answer, 17 December 2026). On 2 and 3 hour packages we don't reprint copies of an earlier session.

## Phone calls (17 December 2026)
Calls are hidden for now: CALLS_ENABLED = false in config/site.ts hides every call link, the menu call icon, the call number in emails and the schema telephone. WhatsApp and email stay. Set it to true to bring them back.
Confirmed 17 December 2026: extra prints come with every package of 4 hours or more, on every booth (Selfie Pod, Glam Booth and Enclosed Booth).

## Prices (17 December 2026)
Darshan changed the hire prices, overriding the brief's "do not change prices" rule. 2h / 3h / 4h / 5h:
- Selfie Pod: £250 / £325 / £400 / £470 (unchanged)
- Enclosed Booth: £275 / £345 / £420 / £490
- Glam Booth: £325 / £425 / £475 / £550

Range £250 to £550 (computed in lib/schema.ts). Package contents, inclusions and extra prints are unchanged. Prices live only in `PRICES` in lib/pricing.ts; the blog cost guide and the content guides were updated by hand. The old public/*.html pages, js/main.js and css/style.css were deleted on 17 December 2026; next.config.ts sends each old .html URL to its live page with a 301.

## Eid page (17 December 2026)
- The women-only space (female attendant) is available with any package, including 2 and 3 hours.
- Don't promise to hold two possible Eid dates for one booking. The page only says dates depend on the moon sighting.

## Follow-ups (17 December 2026)
- Legacy files: delete public/*.html (keep google-site-verification.html), js/main.js and css/style.css. Every old .html URL 301s to its live page from next.config.ts.
- Travel near the edge: Pencoed, Kidwelly and the Garw and Ogmore valleys. Never state exact miles for them; say "about 25 miles" and "travel may apply". The free-travel promise stays "within 25 miles of Swansea".
- Enquiry hours (calls and WhatsApp): Monday to Sunday, 9am to 8pm. Set in ENQUIRY_HOURS in config/site.ts; feeds the schema's openingHoursSpecification and the contact page.
- Demand claims (internal note, never on the site): we haven't run UK events yet. Never say or hint on the site that we are new, haven't run UK events or have no UK bookings. Just don't claim specific demand for our own dates: no "already held", "booked first", "fills first", "books out/up", "disappears", "first to go", or "the most popular booth". Write general booking advice in a confident, helpful tone instead, e.g. "Summer Saturdays, December and bank holiday weekends are the most popular dates, so it's worth enquiring early", "December is our busiest month, so enquire early", "Many couples book 6 to 12 months ahead" (general, never "book us").
- Blog title tags stay under 60 characters with the main keyword near the start. Set them with `seoTitle` in the post's frontmatter (used as the whole <title>); the H1 and URL keep the full title and slug.

## Pre-push answers (17 December 2026)
1. **No claims about what our own customers choose.** The highlight badge reads "Recommended", never "Most popular": 3 hours everywhere, 4 hours on the weddings page (`popularHours={4}`). Use "4 hours suits most weddings", "Our best all-rounder" (Selfie Pod), "a great choice" (never "the most popular choice"), and general advice such as "Summer weekends and December are busy dates for events, so it's worth enquiring early". No "go fast", "first pick", "first choice" or "already being requested".
2. **Pre-launch wording never hints we're new.** Say "Now taking bookings from April 2027", never "Launching March 2027", "launches in", "advance bookings" or "before our first UK events". The FAQ answer on insurance, PAT and DBS no longer says they are being arranged. The gallery keeps the Melbourne (The Shan Booth) note but drops "UK event photos added from March 2027".
3. **Booth styles are "open design", never "open-air".** "Open air" appears only in the outdoor rule (we can't set up in the open air).
4. **The 308 redirects** (/services, /testimonials, /shop, non-www) stay as they are.
5. **/packages hero** gets the same image preload as PageHero (in app/packages/layout.tsx).
6. **Contact page:** the map placeholder is replaced by the "Areas we cover" list.

Also decided:
- **Contact:** CALLS_ENABLED stays false. No call option or 07544 number anywhere, including the schema. Show only "WhatsApp us: 07351 799563" and say people can message or call on WhatsApp.
- **Payments:** bank transfer only for now. `CARD_PAYMENTS_ENABLED = false` in config/site.ts: the booking API never creates a Stripe invoice, /pay explains bank transfer, "Pay Here" is gone from the footer, and nothing mentions card or online payment. The Stripe env vars stay empty and nothing breaks without them. Bank details go on the invoice, never on the site.
- **Name:** the business name is "Photobooth Hire Swansea" everywhere it is used as a name (header, footer, page kicker, emails, schema `name`, title suffix). "Photo Booth Hire Swansea" remains only as a search phrase (e.g. "Wedding Photo Booth Hire Swansea", the footer's area link, the schema's `alternateName`). The Cardiff domain keeps "Photo Booth Hire Cardiff" for its own title, site name and schema.
- **Event dates:** the booking and quote APIs reject dates before 1 April 2027 (lib/event-date.ts), not only the browser.

## Launch moved to April (25 December 2026)
Darshan moved the start: UK events begin in April 2027, not March. This overrides every March 2027 launch date in the briefs. The date picker, the booking and quote APIs and the copy all use `LAUNCH_DATE_ISO` (1 April 2027, the day itself assumed) and `LAUNCH_MONTH` in config/site.ts; change both if it moves again. Eid al-Fitr 2027 (about 9 March) now falls before the start, so the Eid page only dates Eid al-Adha.

## Wording fixes (26 December 2026)
Darshan approved these; they override earlier wording above.
- Never say "December is our busiest month". Say "December is a busy month for events".
- Never say we cover Cardiff or any area "regularly" or travel there "often". Say "we cover Cardiff".
- Don't point people to January to March dates before the April 2027 start, or say cancellations come up.
- Replies: never promise minutes. Use `REPLY_LINE` in config/site.ts.
- Outdoors is "a tent or marquee". Never "gazebo".
- Compared with other suppliers: "some providers charge extra", never "unlike most UK providers".
- Say "direct WhatsApp line", never "direct number", while CALLS_ENABLED is false.
- Travel: free within 25 miles of Swansea. Cardiff and the Vale are beyond that and are quoted before booking.
- The About page's "15+ events" and "the reviews were strong" stay as they are until Darshan confirms them.
