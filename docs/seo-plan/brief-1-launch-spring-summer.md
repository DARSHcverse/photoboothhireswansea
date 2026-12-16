# Photobooth Hire Swansea: SEO build brief 1 of 2 (launch, spring and summer 2027)
Prepared 16 December 2026 for photoboothhireswansea.co.uk. Covers events from March to August 2027 and every site-wide fix. **Give this brief to Claude Code now (December 2026 or January 2027)** so the pages are indexed before couples, schools and families book their spring and summer dates. Brief 2 (autumn, Christmas and New Year) builds on this one and does not repeat its site-wide fixes, so this one must be done first.

**Give Claude Code this .md file, not the PDF.** The PDF is for Darshan to read; Claude Code reads and ticks off the markdown more reliably.

## 0. Read this first (instructions for Claude Code)
- **Pull the latest code first.** The working copy on Darshan's Mac may be newer than GitHub. Then read the code before changing anything: find the framework (the live site is Next.js), the router (app or pages), where each page's metadata is set, and how /events/weddings is built. Copy that pattern for every new page.
- **Keep track of the plan in the repo, so every session knows where things stand.** Before changing any code:
  - Create `docs/seo-plan/` and copy this brief into it as `brief-1-launch-spring-summer.md` (and brief 2 when Darshan hands it over).
  - Create `docs/seo-plan/checklist.json` with one entry per item in this brief (S1 to S17, each page update in section 4, each new page A to N, the blog item), each with `"id"`, `"title"`, `"session"` (1 or 2) and `"done": false`. Set `"done": true` only after the item is built and the build passes. Never delete items.
  - Create `docs/seo-plan/calendar.md` with the season plan: brief 1 now; brief 2 (autumn, Christmas and New Year) due by mid-February 2027, 1 April 2027 at the latest; page refreshes for weddings and proms in early January, Christmas and New Year's Eve in mid-July, autumn pages in early August.
  - Add a short section to the root `CLAUDE.md` (create it if missing, keep it brief): "SEO plan: see docs/seo-plan/. Read checklist.json first and continue from the first item that is not done. No offers or discounts anywhere. Commit, never push."
  - Commit these files on their own ("Add SEO plan and checklist").
- **Work in two sessions.** Session 1: all site-wide fixes in section 3 (S1 to S17), run the build and lint, commit, update the checklist. Then Darshan starts a fresh session. Session 2: the page updates in section 4 and new pages in sections 5 to 7, starting with /events/weddings and /events/proms, then the rest. Each session starts by reading `docs/seo-plan/checklist.json`.
- **Before Darshan pushes,** start a fresh session and ask it to check every item in the checklist against this brief and list anything missing or wrong.
- **Skills first, for every step.** Before starting each step, look through the full list of skills available in this session and load every one that fits the step, not only the ones named here. Always use **senior-ai-software-engineer** (in place of senior-software-engineer) for all coding, and **elite-web-developer** for every page build and design. 
- Also load and use these skills from Darshan's skill library: **elite-web-developer** (page build and design), **pagespeed-optimizer** (Core Web Vitals after the build), **marketing:seo-audit** (final on-page check) and **pbh-swansea-growth-strategist** (if any page needs a positioning decision). Use **marketing:draft-content** if any copy needs adjusting.
- Commit in small, clear commits on the current branch. **Do not push.** Darshan pushes himself.
- **No offers, discounts or promotions anywhere**: no "% off", "deal", "special", "discount", "loyalty rate", "trade rate", "early bird", "limited time", "save", "free gift" or countdowns. Normal package prices are fine. "Free travel within 25 miles of Swansea" is a standard inclusion and stays.
- Write in British English (colour, organise, centre, programme, licence as a noun). The business speaks as "we". Base: Swansea. Travel: free within 25 miles of Swansea, further quoted before booking.
- Use Welsh place names correctly. In body copy, give the English name first and the Welsh name once, in brackets, where it reads naturally: Swansea (Abertawe), Gower (Gŵyr), Mumbles (Y Mwmbwls), Neath Port Talbot (Castell-nedd Port Talbot), Bridgend (Pen-y-bont ar Ogwr), Carmarthenshire (Sir Gâr), Cardiff (Caerdydd). Keep the circumflex in Gŵyr and Sir Gâr. Do not put Welsh names in titles or H1s.
- **Do not change prices.** Current prices (VAT included, per the live /packages page): Selfie Pod and Enclosed Booth 2 hours £250, 3 hours £325, 4 hours £400, 5 hours £470. Glam Booth 2 hours £300, 3 hours £380, 4 hours £460, 5 hours £530. Keep these in one data file (see S7) so every page reads the same numbers.
- **Do not invent facts.** Anything marked **[confirm with Darshan]** stays out of the live copy until Darshan confirms it. Put a `TODO(confirm):` comment in the code where each would go. This covers DBS checks, insurance, PAT testing, VAT, the Glam and Enclosed booths, attendant gender choice, Welsh-language strips, deposit amount and the phone number.
- No reviews, testimonials, ratings or star counts may be added. The business has none yet in the UK.
- Keep the existing look, fonts, colours and components.

## 1. What the live site looks like (audit of all 28 sitemap URLs, 16 December 2026)
- Pages: home, /photobooths, /packages, /events, six event pages (/events/weddings, /events/corporate, /events/proms, /events/birthdays, /events/christmas-parties, /events/brand-activations), /event-managers, /gallery, /about, /faq, /contact, /services, /how-it-works, /backdrop, /quickquote, /blog and 7 blog posts. Also /booking and /pay (not in the sitemap) and /photo-booth-hire-cardiff (linked in the footer, not in the sitemap).
- Good already: every page has a unique title, meta description, self-referencing canonical, Open Graph and Twitter tags, one H1 and an FAQ block on the event pages. Titles mostly lead with the keyword.
- No JSON-LD structured data was found on any page. (The audit tool reads rendered text, so check the source: if schema exists, extend it instead of duplicating it.)
- Event pages state only "From £250 for 2 hours" and never show the 3, 4 and 5 hour prices.
- The footer link "Photo Booth Hire South Wales" and the link "Photo Booth Hire Cardiff" both point to /photo-booth-hire-cardiff, whose canonical is https://www.photoboothhirecardiff.co.uk. The same app also serves photoboothhirecardiff.co.uk. So the Swansea site has no page of its own for South Wales, Gower, Neath Port Talbot, Llanelli or Bridgend.
- robots.txt has `Disallow: /_next/`, which blocks Googlebot from the CSS and JavaScript it needs to render pages, and a non-standard `Host:` line.
- Every sitemap entry except the blog has lastmod set to the build time, so Google learns to ignore lastmod.
- Every page carries a meta keywords tag (ignored by Google, and it lists Cardiff terms on Swansea pages).
- The header phone link is +44 7544 193175 while WhatsApp is +44 7351 799563.
- /services is not linked from anywhere and repeats /events. Its "Graduation" section is the only graduation content on the site.
- Claims shown on the site that need Darshan's confirmation: "All attendants hold a current DBS check" (home, FAQ, about, proms, weddings, corporate, event managers), "fully insured and PAT tested from launch" (packages, FAQ, event managers), "VAT included" and "VAT invoice", "100% 5-Star Rated" and "15+ Real Events" (about; these are The Shan Booth's Australian record), "Real moments from real events across Swansea and South Wales" (gallery; the photos are from Melbourne).
- Offer wording found: /event-managers and the event managers blog post use "Loyalty rates on volume", "Trade rates" and "loyalty discount". The homepage says "2027 Pricing Locked In".

## 2. Why these pages (research summary, March to August 2027)
| Event | 2027 timing | Why it matters | Evidence |
|---|---|---|---|
| Weddings | Peak August, then May, June, July | Highest value per booking (4 to 5 hours). 47% of UK weddings are on a Saturday; 27% are Monday to Thursday. | Bridebook UK Wedding Report 2026: August 17%, May 13%, September 12% of weddings. 9 of PBH's ~20 enquiries since October 2026 were weddings (Oxwich Bay, Village Hotel Swansea, Bryncoch RFC, Coed y Mwstwr). |
| Year 11 proms and sixth-form leavers' balls | Late June to mid July | Schools book 3 to 6 months ahead; many proms in one fortnight. | Ysgol Glan-y-Môr Year 11 prom: Monday 6 July 2026 at Manor Park, Clydach. South Wales Photo Booths' Trustpilot reviews are dominated by weddings and proms. |
| Year 6 leavers' parties | Late June to mid July | Primary schools and PTAs, smaller budgets, many schools. | Year 6 proms appear in competitor reviews. No Swansea competitor page found. |
| University graduations | UWTSD Swansea mid July; Swansea University late July | Family celebration parties, department and society events. | UWTSD Swansea graduations 14 to 15 July 2026 (Brangwyn Hall). Swansea University 21 to 24 July 2026 (Bay Campus); same week each year. |
| 18th and 21st birthdays | All year | Most frequent private party type. Often at rugby and social clubs. | 7 of PBH's recent enquiries were birthdays, at venues such as Caerau Athletic (Maesteg), Parc y Scarlets (Llanelli) and Ynysddu Progressive Club. |
| Rugby and social club presentation nights | April to May (end of season) | Club functions repeat every year; the club is often the venue for other parties too. | Rugby clubs are the most common party venue in PBH's own enquiries. No competitor page found. |
| Christenings and First Holy Communions | May and June | Daytime family parties, 2 to 3 hours. | Typical communion season. Low competition. |
| Eid al-Fitr and Eid al-Adha | About Tuesday 9 March and Sunday 16 May 2027 | Family and community gatherings. | Dates from awarenessdays.com (provisional, moon sighting). No South Wales competitor page found. |
| Engagement parties | January to April | Couples who later book weddings. | Feeds the wedding page. |
| Summer parties, fun days and corporate summer events | June to August | Companies, schools and community groups. Swansea's summer calendar is busy (Wales Airshow 24 to 25 July 2027, Swansea Pride about 15 May 2027). | visitswanseabay.com, gayout.com (Pride date to be confirmed by organisers). |

Competitor prices for comparison (Poptop Swansea listings, December 2026): from £150 to £595, most between £250 and £350; Poptop says photo booth hire averages about £504 per event. JM Entertainment's Swansea Selfie Pod starts at £595. PBH's 3 hours at £325 sits in the middle of the market, with more included. Search volumes were not checked (the keyword tool would not connect); keywords come from what ranking competitors and marketplaces target.

## 3. Site-wide fixes (do these first)
**S1. One switch for the launch banner.** Darshan wants to turn the pre-launch messaging off in March 2027 by changing one value. Create one config file (for example `src/config/site.js`) with `export const PRE_LAUNCH = true`. Find every pre-launch string in the code ("Launching March 2027", "Now Taking Advance Bookings", "advance bookings", "from launch", "UK event photos will be added from March 2027", "2027 Pricing Locked In") and render each only when `PRE_LAUNCH` is true, with a normal version when it is false (for example "Now booking 2027 and 2028 dates" and "Fully insured and PAT tested, certificates on request" once confirmed). Add a short comment at the top of the file: "Set to false in March 2027 when the first UK booking runs." Do not change anything else when the flag flips.

**S2. Footer year.** Replace the hard-coded "© 2026" with the current year from `new Date().getFullYear()`.

**S3. robots.txt.** Remove `Disallow: /_next/` and the `Host:` line. Keep `Disallow: /api/`. Add `Disallow: /pay` and `Disallow: /booking` only if those pages hold no content worth ranking (check them first); otherwise leave them and add `noindex` to /pay.

**S4. Sitemap.** Set lastmod from each page's real last change (a date in each page's data, or the file's git commit date), not the build time. Leave out /pay and /booking. Add every new page in this brief. If the site uses next-sitemap or a sitemap route, follow the existing setup.

**S5. Remove the meta keywords tag** from every page.

**S6. Structured data (JSON-LD) on every page.**
- Sitewide: one `LocalBusiness` (or `ProfessionalService`) node: name "Photobooth Hire Swansea", url, logo, image, email photoboothhireswansea@gmail.com, telephone **[confirm with Darshan which number]**, address locality Swansea, region Wales, country GB (no street address), `areaServed` listing Swansea, Gower, Mumbles, Neath, Port Talbot, Llanelli, Carmarthenshire, Bridgend, Cardiff, `priceRange` "£250 to £530", `sameAs` the Instagram profile already linked in the footer. Do not add `aggregateRating` or `review`.
- Each event and location page: a `Service` node (serviceType set to the event, provider referencing the LocalBusiness, areaServed, and `offers` listing the package prices from the prices data file with priceCurrency GBP), a `FAQPage` built from the same array as the visible FAQ, and a `BreadcrumbList` (Home > Events > Page, or Home > Areas > Page).
- JSON must parse. Check each page's output in the format Google's Rich Results Test expects.

**S7. One prices data file.** Put booth types, hours, prices and inclusions in one file (for example `src/data/packages.js`) and build a reusable `<PriceTable />` component. Use it on /packages and on every event and location page, so every page shows all four lengths for the booth types that suit that event. Event pages currently show only "From £250".

**S8. Fix the inclusions wording on /packages.** (a) Replace "no hidden extras" with "No hidden fees: VAT **[confirm with Darshan]**, attendant, unlimited prints and travel within 25 miles are included" because optional add-ons exist. (b) List the 5-hour inclusions item by item instead of "full all-inclusive". (c) Make the 2-hour online gallery answer in the FAQ match /packages (online gallery from 3 hours). (d) Deposit: state the amount once Darshan confirms it **[confirm with Darshan]**.

**S9. Phone number.** The header call link uses +44 7544 193175 and WhatsApp uses +44 7351 799563. Put both in the site config file and use the one Darshan confirms everywhere (header, footer, contact page, schema). **[confirm with Darshan]**

**S10. Cardiff and South Wales links.** Darshan also runs photoboothhirecardiff.co.uk from the same code. On the Swansea site: (a) point the footer "Photo Booth Hire South Wales" link to the new /photo-booth-hire-south-wales hub (page L below); (b) make the "Photo Booth Hire Cardiff" link a plain link to https://www.photoboothhirecardiff.co.uk and remove the misleading title attribute; (c) check the host-based logic so every shared page served on the Cardiff domain has its canonical pointing to the Swansea URL (as /packages already does), except the Cardiff home page; (d) set og:site_name correctly per domain. Do not change the Cardiff home page's content in this brief.

**S11. Trust claims.** (a) /about: change "100% 5-Star Rated" and "15+ Real Events" so they clearly describe The Shan Booth in Melbourne, for example "15+ events run by our sister business in Melbourne", or remove them. (b) /gallery: change the intro "Real moments from real events across Swansea and South Wales" to "Example prints from our sister business in Melbourne. UK event photos are added after each Swansea booking." (c) DBS: the claim appears on many pages. Leave the existing lines in place but wrap each in a `TODO(confirm)` comment, and do not add DBS wording to any new page until Darshan confirms who holds a DBS check and which level. (d) Insurance and PAT testing: same rule.

**S12. Offer wording.** Per Darshan's no-discounts rule, on /event-managers and in the blog post /blog/photo-booth-hire-for-event-managers-south-wales replace "Loyalty rates on volume", "Trade rates" and "loyalty discount" with wording about the service, for example "One quote for your whole calendar" and "One agreed price per event, confirmed upfront". Change the homepage card "2027 Pricing Locked In" to "Your price confirmed at booking". Darshan reviews this before pushing.

**S13. /services.** Add a permanent (301) redirect from /services to /events and remove /services from the sitemap. Its graduation copy moves to the new graduation page (page A).

**S14. Accessibility and alt text.** Add alt text to the hero banner image (for example "Selfie Pod photo booth with props at a party"), give the call icon link `aria-label="Call Photobooth Hire Swansea"` and mark decorative icons `alt=""`. Mark FAQ questions as `<h3>` inside each FAQ section. Make sure `<html lang="en-GB">`.

**S15. Internal links.** (a) Rebuild /events as a grid of cards linking to every event page, old and new, grouped by season: "Spring and summer", "Autumn", "Christmas and New Year" (brief 2 adds its cards to the same component). (b) Add an "Areas we cover" column to the footer linking to the five location pages in section 5 plus the Cardiff site. (c) Add an "Events" footer column with the top 8 event pages. (d) Every new page links to 2 or 3 related pages and to /packages and /quickquote.

**S16. Seasonal homepage block.** Add a "Popular right now" section on the homepage driven by a small config (for example `src/config/seasons.js`) that maps months to featured event pages: March to August features weddings, proms, graduations, 18ths and 21sts; September to mid November and mid November to December (both added by brief 2). It switches by date at build or request time, so Darshan never has to edit the homepage by hand.

**S17. Welsh-language strips (suggestion).** If Darshan confirms he can offer Welsh or bilingual strip wording **[confirm with Darshan]**, add one line to the "What's included" list on every event page: "Strip wording in English, Welsh or both." Example greetings: Llongyfarchiadau (Congratulations), Penblwydd Hapus (Happy birthday), Croeso (Welcome), Iechyd da (Cheers). Have a Welsh speaker check any longer phrase before it goes on a strip.

## 4. Existing pages to update
**Home (/).** Title: "Photo Booth Hire Swansea & South Wales | Photobooth Hire Swansea" (replace "PBH" with the full name). Meta: "Photo booth hire in Swansea, Gower and South Wales for weddings, proms, graduations and parties. Attendant and unlimited prints included. From £250." Keep the H1. Add the S16 block and links to the new location pages under "Swansea & Surrounding Areas".

**/events/weddings (rewrite body, keep URL).**
- Title: Wedding Photo Booth Hire Swansea & Gower | From £250
- Meta: Wedding photo booths for Swansea, Gower and South Wales venues. Attendant, unlimited prints, custom strips and a guest book with 4 and 5 hour packages.
- H1: Wedding Photo Booth Hire in Swansea
- Intro: Your guests will remember the vows, the speeches and the first dance. The photo booth is where they make the memories they take home. We bring a professional booth, a friendly attendant and unlimited prints to weddings across Swansea, Gower, Mumbles and South Wales.
- H2 Why couples choose us: real camera and studio lighting, so strips look sharp in a dim reception room; unlimited prints designed to match your invitations; a guest book where guests stick in a strip and write a message (4 and 5 hours); USB and online gallery of every photo; an attendant who sets up, runs the booth and packs down; free travel within 25 miles of Swansea.
- H2 Wedding packages: the PriceTable, with the note "Most couples choose 4 hours, from the evening reception to the last dance."
- H2 Booking a summer wedding? August is the UK's busiest wedding month, followed by May and September (Bridebook 2026). Saturdays go first, so send your date as soon as it is set. Weekday and Friday weddings are popular too.
- H2 Gower, Mumbles and South Wales venues: we travel to hotels, barns, beach venues and rugby clubs across Swansea, Gower, Neath, Port Talbot, Llanelli and Bridgend (link the location pages). Travel beyond 25 miles is quoted before you book.
- FAQ: How many hours do we need? (4 for most receptions; start after the wedding breakfast.) How much space? (About 3 m by 3 m of flat floor near a socket, indoors or under cover.) Can the strips match our theme? (Yes, send your invitation or colours.) Can you set up at a beach or marquee wedding? (Yes, under cover, with power or a venue generator. **[confirm with Darshan]**) Does the venue need anything from us? (Some ask for public liability insurance and PAT certificates. Only mention the certificates once **[confirm with Darshan]**.) When should we book? (As soon as your date is set; summer Saturdays book first.)
- Related: engagement parties, Gower page, packages.

**/events/proms (refocus).**
- Title: Prom Photo Booth Hire Swansea | Year 11 & Sixth Form
- Meta: Photo booths for Year 11 proms and sixth-form leavers' balls in Swansea and South Wales. School-branded strips, unlimited prints and an online gallery.
- H1: Prom Photo Booth Hire in Swansea
- Change the intro and H2s to Year 11 proms and sixth-form leavers' balls only; graduation moves to page A; Year 6 to page B. Add H2 "Prom season books early": most South Wales proms fall in late June and early July, after exams finish, often several in the same fortnight, so schools and prom committees book in the spring term. Add the PriceTable. Keep the "Built for schools" points: strips with the school name, crest, year group and date; formal backdrops; unlimited prints; an online gallery the school can share; invoice to the school office. DBS line only per S11.
- FAQ: add "Can parents or a prom committee book instead of the school?" (Yes.) and "Can you cover two proms on the same night?" (Ask early; one booth per event.)

**/events/birthdays (make it a hub).** Keep the URL. Title: "Birthday Party Photo Booth Hire Swansea | 18ths, 21sts & More". Add a card row linking to pages C and D, a "Milestone birthdays" section (30th, 40th, 50th, 60th) and "Kids' parties". Add H2 "Rugby clubs, social clubs and halls": many South Wales parties are held at rugby clubs, cricket clubs, social clubs and community halls, and the booth fits in a function room corner (3 m by 3 m near a socket). Add the PriceTable.

**/events/corporate.** Add H2 sections "Summer parties and staff fun days" (June to August, link page H) and "Awards nights and conferences" (a short paragraph; brief 2 expands it). Title: "Corporate Event Photo Booth Hire Swansea & South Wales".

**/packages.** S7 and S8.

**/faq.** Add questions with FAQPage schema: "Do you cover Gower and Mumbles?", "Do you cover Neath, Port Talbot and Llanelli?", "Can the strip be in Welsh?" (only after S17 is confirmed), "Can we book for 2028?". Keep existing answers but apply S8 and S11.

## 5. New pages (spring and summer)
Every page below uses: title under 60 characters where possible; meta description 140 to 160 characters; one H1; canonical to its own URL; Open Graph and Twitter tags; JSON-LD per S6; the PriceTable; a call to action to /quickquote at the top and bottom; links to 2 or 3 related pages; one or two photos from the existing image folder with descriptive alt text (no stock photos presented as UK events); the line "Free travel within 25 miles of Swansea". Copy the structure of /events/weddings.

### A. /events/graduations (new)
- Keywords: graduation party photo booth swansea; graduation photo booth hire; university graduation photo booth
- Title: Graduation Photo Booth Hire Swansea | Parties & Balls
- Meta: Photo booths for graduation parties, balls and department celebrations in Swansea. Mortarboard props, custom strips with your degree and year, unlimited prints.
- H1: Graduation Photo Booth Hire in Swansea
- Intro: Years of work, one day to celebrate. Whether it is a family party after the ceremony, a department reception or a graduation ball, a photo booth gives every graduate and guest a printed keepsake.
- H2 When Swansea graduates: UWTSD's Swansea ceremonies are usually in mid July at the Brangwyn Hall, and Swansea University's summer ceremonies are in the last full week of July at the Bay Campus, with winter ceremonies in December. Parties follow the same days, so those weeks book first.
- H2 What's included: strips with the graduate's name, degree and "Class of 2027"; mortarboards, scrolls and signs as props; unlimited prints; USB and online gallery; attendant.
- H2 Who books us: families hosting a party at home, a restaurant or a hotel; university departments and societies; sixth forms and colleges for leavers' celebrations (link /events/proms).
- FAQ: Can you set up on graduation day itself? Can the strip carry the university crest? (Only with the university's permission; otherwise colours and text.) How much space? When should we book? (As soon as the ceremony date is announced.)
- Related: proms, 21st birthday, packages.

### B. /events/year-6-leavers (new)
- Keywords: year 6 leavers party photo booth; primary school leavers prom photo booth swansea
- Title: Year 6 Leavers' Party Photo Booth Hire Swansea
- Meta: Photo booths for Year 6 leavers' parties, discos and proms at Swansea and South Wales primary schools. School strips, fun props and an attendant.
- H1: Year 6 Leavers' Party Photo Booth Hire
- Intro: Leaving primary school is a big moment for children and parents. A photo booth at the leavers' party gives every child a strip to take home and the school a gallery of the night.
- H2 Made for primary schools and PTAs: strips with the school name and "Leavers 2027"; age-appropriate props; the attendant runs the booth all night; shorter 2 and 3 hour bookings for after-school events; invoice to the school or PTA. DBS line only per S11.
- H2 When: most leavers' parties are in the last weeks of the summer term, late June to mid July.
- FAQ: Can we book for an after-school disco? Is there a lower age? Can each child get a print? (Yes, unlimited prints.) How does the PTA pay?
- Related: proms, birthdays, packages.

### C. /events/18th-birthday (new)
- Keywords: 18th birthday photo booth hire swansea; 18th party photo booth
- Title: 18th Birthday Photo Booth Hire Swansea
- Meta: Photo booth hire for 18th birthday parties in Swansea and South Wales. Unlimited prints, props, a custom strip with the name and an attendant all night.
- H1: 18th Birthday Photo Booth Hire in Swansea
- Intro: Turning 18 is a big one, and the photo booth is the part everyone remembers. Friends pile in with props, take home their strips, and the birthday guest gets every photo afterwards.
- H2 What's included: booth and attendant; unlimited prints; a custom strip with the name, "18" and your colours; props; USB and online gallery (3 hours and over).
- H2 Clubs, halls and homes: rugby and social clubs, community halls, function rooms, restaurants and back gardens (under cover).
- H2 Easy for parents: the attendant stays for the whole booking and props are suitable for all ages.
- FAQ: Can the booth go in a rugby club function room? Do guests get their own prints? Is the attendant there all night? How early should we book? (Saturdays go first; 6 to 8 weeks, longer for summer.)
- Related: 21st birthday, birthdays hub, proms.

### D. /events/21st-birthday (new)
- Title: 21st Birthday Photo Booth Hire Swansea
- Meta: Make the 21st one to remember. Swansea photo booth hire with unlimited prints, custom strips, props, a guest book option and an attendant. From £250.
- H1: 21st Birthday Photo Booth Hire in Swansea
- Intro: A 21st only happens once. A photo booth gets every guest involved, from school friends to grandparents, and everyone leaves with a strip.
- H2 sections: What's included (as page C with "21"); Make it yours (match the theme, choose a backdrop from /backdrop, choose the booth type that suits the room); Packages (4 hours includes a guest book, a keepsake for the speeches); Other milestones (30ths to 60ths, link the hub).
- FAQ: Which booth suits a 21st? Can we add a guest book? How much space? Can you set up at a restaurant or bar? When should we book?
- Related: 18th birthday, engagement parties, packages.

### E. /events/rugby-club-presentation-nights (new)
- Keywords: rugby club presentation night photo booth; club awards night photo booth south wales
- Title: Rugby Club Presentation Night Photo Booth Hire | South Wales
- Meta: Photo booths for rugby, cricket and football club presentation nights and functions in Swansea and South Wales. Club crest strips and unlimited prints.
- H1: Photo Booths for Club Presentation Nights
- Copy points: rugby presentation nights run at the end of the season in April and May, cricket in September (brief 2 links back), football in May; strips with the club crest, season and "Player of the Year"; team photos for the club's social media; one invoice to the club treasurer; the booth fits in the clubhouse function room. Mention that clubs also host members' birthdays, weddings and Christmas parties and the same booth works for all (link pages C, D and weddings). DBS line for junior nights only per S11.
- FAQ: Can juniors and seniors share one booking? Can the strip show the club crest? (Yes, the club sends its logo.) How do clubs pay? Can you come back for the Christmas do?

### F. /events/christenings-and-communions (new)
- Title: Christening & Communion Photo Booth Hire Swansea
- Meta: Photo booths for christenings, naming days and First Holy Communion parties in Swansea. Soft colours, family-friendly props and unlimited prints.
- H1: Christening and Communion Photo Booth Hire
- Copy points: daytime 2 and 3 hour bookings; strips with the child's name, date and a simple design in white, silver or pastel; family-friendly props; prints for grandparents and godparents; guest book of wishes (4 hours). First Holy Communions cluster in May and June. Also naming days and baby showers.
- FAQ: Is 2 hours enough? Can you set up at a church hall or hotel? Can the strip include a verse? (Yes, short text.)
- Related: birthdays, packages.

### G. /events/eid (new)
- Title: Eid Photo Booth Hire Swansea & South Wales
- Meta: Photo booths for Eid al-Fitr and Eid al-Adha parties and community events in Swansea and South Wales. Eid Mubarak strips, family props, unlimited prints.
- H1: Eid Photo Booth Hire in Swansea
- Intro: Eid brings the whole family together. Our photo booth gives every guest, from grandparents to the youngest children, a printed keepsake of the day.
- H2 2027 dates: Eid al-Fitr is expected around Tuesday 9 March 2027 and Eid al-Adha around Sunday 16 May 2027. Dates depend on the moon sighting, so we hold both likely days.
- H2 What's included: strips with "Eid Mubarak" in English and Arabic; elegant gold, green or floral designs; modest, family-friendly props; unlimited prints; attendant; online gallery for relatives abroad.
- FAQ: Can we book before the date is confirmed? Can the strip be in Arabic? Do you cover mosque and community centre events? Can we have a women-only space? (Answer only after **[confirm with Darshan]**; attendant choice is listed on 4 and 5 hour packages.)
- Related: birthdays, corporate (for workplace Eid events), packages. Brief 2 adds a Diwali page that links back here.

### H. /events/summer-parties (new)
- Keywords: summer party photo booth hire swansea; fun day photo booth; garden party photo booth
- Title: Summer Party & Fun Day Photo Booth Hire Swansea
- Meta: Photo booths for summer parties, garden parties, school fairs and staff fun days in Swansea and South Wales. Branded strips, props and unlimited prints.
- H1: Summer Party Photo Booth Hire in Swansea
- Copy points: staff summer parties and family fun days (June to August); school summer fairs; garden and marquee parties (booth under cover, power needed); community events and festivals. Mention that Swansea's summer is busy (Swansea Pride in May, the Wales Airshow on 24 and 25 July 2027), so weekends book early. Branded strips for companies. Link /events/corporate and /events/brand-activations.
- FAQ: Can the booth go outdoors? (Under a gazebo or marquee, with power.) Can we brand the strip? How many guests per hour? (Many groups; prints take seconds.)

### I. /events/engagement-parties (new)
- Title: Engagement Party Photo Booth Hire Swansea
- Meta: Engagement party photo booths in Swansea and South Wales with custom strips, a guest book for messages and unlimited prints. From £250.
- H1: Engagement Party Photo Booth Hire in Swansea
- Intro: You said yes. Now celebrate with everyone who made it happen. A photo booth gets both families mixing, and you go home with a strip from every guest.
- Copy points: custom strip with your names and date; guest book of messages (4 hours); props, backdrop and attendant. "Planning the wedding too? Many couples try the booth at the engagement party first" (link /events/weddings).
- FAQ: Can it be at home or in a pub function room? Can the strip match our invitation? How soon should we book?

## 6. Location pages (new)
Each location page: own intro (no copy reused between location pages), a list of towns and areas, the kinds of venues there (no named venue may be described as a past booking), the PriceTable, a "Popular here" row linking 3 event pages, an embedded map if the site already has a map pattern, and FAQ (travel charge, how to get a quote, which booth suits). Use the `Service` schema with areaServed set to the area.

### J. /photo-booth-hire-gower (Gower and Mumbles)
- Title: Photo Booth Hire Gower & Mumbles | Weddings & Parties
- Meta: Photo booth hire on Gower and in Mumbles for weddings, parties and celebrations. Free travel from Swansea, attendant and unlimited prints included.
- H1: Photo Booth Hire in Gower and Mumbles
- Areas: Mumbles (Y Mwmbwls), Langland, Caswell, Bishopston, Pennard, Oxwich, Port Eynon, Reynoldston, Rhossili, Llanrhidian, Three Crosses. Venues: country house hotels, beach and clifftop venues, barns and marquees, golf clubs. Gower is within 25 miles of Swansea, so travel is free.
- Popular here: weddings, engagement parties, summer parties.

### K. /photo-booth-hire-neath-port-talbot
- Title: Photo Booth Hire Neath & Port Talbot
- Meta: Photo booth hire in Neath, Port Talbot and the valleys for weddings, 18ths, proms and club functions. Free travel within 25 miles of Swansea.
- H1: Photo Booth Hire in Neath and Port Talbot
- Areas: Neath (Castell-nedd), Port Talbot, Briton Ferry, Skewen, Bryncoch, Aberavon, Baglan, Margam, Pontardawe, Glynneath, Seven Sisters, Resolven. Venues: rugby and social clubs, hotels, community halls, Margam.
- Popular here: 18th birthday, rugby club presentation nights, weddings.

### L. /photo-booth-hire-south-wales (areas hub, replaces the footer link)
- Title: Photo Booth Hire South Wales | Swansea, Gower, Neath & More
- Meta: Photo booth hire across South Wales from our Swansea base: Gower, Neath, Port Talbot, Llanelli, Bridgend and Cardiff. Free travel within 25 miles.
- H1: Photo Booth Hire Across South Wales
- A card for each location page (J, K, M, N) and the Cardiff site, a short paragraph on travel (free within 25 miles of Swansea; quoted beyond), and a list of towns.

### M. /photo-booth-hire-llanelli (Llanelli and Carmarthenshire)
- Title: Photo Booth Hire Llanelli & Carmarthenshire
- Meta: Photo booth hire in Llanelli, Burry Port, Ammanford and Carmarthenshire for weddings, birthdays and club nights. Attendant and unlimited prints.
- H1: Photo Booth Hire in Llanelli and Carmarthenshire
- Areas: Llanelli, Burry Port, Pembrey, Kidwelly, Llangennech, Pontarddulais, Ammanford, Carmarthen (Caerfyrddin). State plainly that Llanelli and Ammanford are within the free travel area and Carmarthen is quoted (check distances; 25 miles by road from central Swansea).
- Popular here: birthdays (including at Parc y Scarlets and rugby clubs; describe them as venue types, not past bookings), weddings, Eid.

### N. /photo-booth-hire-bridgend
- Title: Photo Booth Hire Bridgend, Porthcawl & Maesteg
- Meta: Photo booth hire in Bridgend, Porthcawl, Maesteg and Pencoed for weddings, 18ths, proms and club functions. Attendant and unlimited prints included.
- H1: Photo Booth Hire in Bridgend
- Areas: Bridgend (Pen-y-bont ar Ogwr), Porthcawl, Maesteg, Pencoed, Pyle, Kenfig Hill, the Garw and Ogmore valleys. Bridgend is just over 20 miles from Swansea; check whether each town is inside 25 miles and say which are quoted.
- Popular here: weddings, birthdays, rugby club nights.

## 7. Blog (optional, one post)
Add one post: "Planning a South Wales prom or leavers' party: photo booth checklist for 2027" (link pages B and /events/proms). Mark the existing post /blog/2027-wedding-season-booking-now-open for review in March 2027 so it doesn't read as pre-launch after the S1 switch.

## 8. Checks before committing
- The build passes with no new warnings; lint passes.
- Every new route renders, has one H1, a unique title and description, a self-referencing canonical and JSON-LD that parses.
- No duplicate titles or descriptions across pages (list them all and compare).
- Search the diff for "off", "discount", "deal", "special", "promo", "save", "limited", "loyalty", "trade rate", "early bird". Remove any offer wording.
- Search the diff for "review", "rated", "stars", "DBS", "insured", "PAT", "VAT". Every new instance must be a `TODO(confirm)` or already approved by Darshan.
- Flip `PRE_LAUNCH` to false locally and check that no "Launching", "advance bookings" or "from launch" text remains anywhere, then set it back to true before committing.
- The sitemap lists all new pages after the build and drops /services.
- Run the **pagespeed-optimizer** skill on /, /events/weddings and one new page: images as WebP or AVIF with width and height, hero image priority, no layout shift, LCP under 2.5 s on mobile.
- Run the **marketing:seo-audit** skill on the final pages and fix anything it flags.
- Commit with clear messages (for example "Add graduation and Year 6 leavers pages"). Do not push.

## 9. For Darshan to do (not Claude Code)
- Answer the **[confirm]** items: which phone number; DBS (who holds one, which level); public liability insurance and PAT testing in place by March 2027; whether the business is VAT registered (if not, "VAT included" and "VAT invoice" must come off the site); deposit amount; whether the Glam Booth and Enclosed Booth will be in the UK kit; attendant gender choice; beach and marquee set-ups; Welsh-language strips; a women-only space option for Eid.
- After pushing: in Google Search Console, **resubmit the sitemap** (Sitemaps > add sitemap.xml) and use URL Inspection > Request indexing on each new page. Do the same for the Cardiff domain's property if S10 changed any canonicals.
- In March 2027, set `PRE_LAUNCH` to false (S1), push, and resubmit the sitemap.
- Google Business Profile: add the services (weddings, proms, graduations, birthdays, corporate) and the service areas (Swansea, Gower, Neath Port Talbot, Llanelli, Bridgend). Post weekly from March.
- Ask every UK client for a Google review after the gallery goes out. Reviews are the biggest gap compared with South Wales competitors (South Wales Photo Booths has 128 Trustpilot reviews).
- Give brief 2 (autumn, Christmas and New Year) to Claude Code by mid-February 2027, and by 1 April 2027 at the latest, once this brief is pushed and checked. New pages usually need 2 to 6 months to rank, and Christmas parties are mostly booked in September and October.
- Refresh each seasonal page about six weeks or more before its season (update dates and details, do not rebuild): weddings and proms in early January each year, Christmas and New Year's Eve in mid-July, autumn pages in early August.

## 10. Sources
- Live site audit: photoboothhireswansea.co.uk, its sitemap.xml and robots.txt; photoboothhirecardiff.co.uk (16 December 2026)
- Bridebook UK Wedding Report 2026: partners.bridebook.com/uk/wedding-report-2026
- Bridebook, most popular UK wedding dates: bridebook.com/uk/article/what-are-the-most-popular-wedding-dates-in-the-uk
- UWTSD Swansea graduations 2026: uwtsd.ac.uk/news/uwtsd-celebrates-class-2026-swansea-graduations
- Swansea University graduation dates: swansea.ac.uk/graduation/brochure and swansea.ac.uk/graduation/graduation-timetable
- Ysgol Glan-y-Môr Prom 2026: glanymorschool.co.uk/News/Prom-2026
- Swansea events calendar 2026: clynefarm.com/whats-on-in-swansea-in-2026
- Wales Airshow 2027: visitswanseabay.com/wales-airshow
- Swansea Pride: gayout.com (2027 date not yet confirmed by organisers)
- Eid dates 2027: awarenessdays.com (provisional)
- Poptop Swansea photo booth listings: poptop.uk.com/swansea/suppliers/photographer/photobooth
- JM Entertainment Swansea photo booth prices: funhireuk.web1.bookingonline.co.uk/category/photo-booth-hire-swansea
- South Wales Photo Booths, Trustpilot: trustpilot.com/review/southwalesbooths.co.uk
- Photobooth Hire Swansea enquiries, October to December 2026 (Add to Event and Hitched leads in the business inbox)
