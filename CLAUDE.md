# Decidedly Wealth Management — Site Build

## Project Overview
New website for Sanger Smith / Decidedly Wealth Management. Replacing FMG Suite.
- **Client:** Sanger Smith, sanger@decidedlywealth.com
- **Engagement:** Accelerator, 12 months, signed Jul 24 (terms in private notes)
- **Domain:** decidedlywealth.com (DNS switch from FMG to Vercel when ready)
- **Preview URL:** deploy to Vercel as decidedly-preview for now
- **Kickoff call:** Jul 30 — COMPLETED

## Brand Style Guide Rules (FROM SANGER — MANDATORY)
- **Font:** Playfair Display for headings (NOT Cormorant Garamond — updated after kickoff)
- **Bold+italic:** ONLY used together, never separately. Only ONE WORD at a time gets the treatment.
- **Book titles:** Use `<cite>` tag (regular italic), NOT `<em>` (which triggers bold+italic in headings)
- **Nav logo:** Real DWM logo images (white for hero overlay, dark for scrolled state)
- **Team photos:** Circular containers (border-radius: 50%), not rectangular
- **CSS rule:** `h1 em, h2 em, h3 em { font-style: italic; font-weight: 700; }`

## Compliance Rules
- ALL content gets compliance approval before publishing. Since Oct 14, 2026 RJ submits each item himself (ticket numbers T1, T2, ...). We prepare a ready-to-paste packet per ticket: PDFs in a public Drive folder + a row on BOTH tabs of the compliance tracker (Queue + Submit card view). RJ asked that both tabs stay current.
- Publish exactly what was approved. Approved items go live only after RJ forwards the approval notice.
- BANNED WORD (RJ + Wyatt, Oct 19 2026): never use "take" in any form (takes, taken, taking, takeaway, mistake). Check with `grep -n -i -E '\b\w*tak\w*\b'`. No em or en dashes in new copy.
- **From Mon Oct 5 2026 Shawn is a Decidedly advisor (Sanger, Sep 30): no restrictions.** Before that: Shawn Smith (Sanger's father) CAN appear in group photos and podcast mentions
- Shawn CANNOT be listed as a team member of Decidedly Wealth Management (separate entities, broker dealer issue)
- Use ONLY existing approved content — do NOT invent stats, pricing, or claims

## Key Files
- **DESIGN-BRIEF.md** — Full creative direction, color palette, typography, layout, motion plan
- **Desktop/_Client Projects/Sanger Smith/site-plan.md** — Complete site architecture (25+ pages)
- **Desktop/_Client Projects/Sanger Smith/content-dump/full-content-audit.md** — Every page audited: 12 keep, 242 kill

## Design Skills Installed (.claude/skills/)
12 skills loaded — frontend-design, ui-ux-pro-max, web-designer-plugin, web-design, high-end-visual-design, antigravity-design-expert, design-taste-frontend, scroll-experience, ui-motion, emotional-arc-designer, landing-page-generator, awesome-claude-design

## Tech Stack
- Static HTML + CSS + vanilla JS (no frameworks)
- Google Fonts: Playfair Display (display), DM Sans (body), JetBrains Mono (utility)
- CSS scroll-driven animations (animation-timeline: view(), scroll())
- Deployed on Vercel
- Must pass Lighthouse 90+

## Content Sources
- Team bios from FMG who-we-are page (Sanger, RJ, Wyatt, Dori, Morgan)
- Services: Growth → Pre-Exit → Post-Exit → Legacy
- 752 YouTube podcast episodes (@decidedlypodcast)
- 2 books: "Decidedly Wealthy" + "A Life Rich with Significance"
- Proprietary process: "The Decision Lab" (details TBD from Sanger)
- Office: 6100 Camp Bowie Blvd Suite 24, Fort Worth TX 76116
- Phone: 817-615-9711
- Compliance: Kestra Investment Services (FINRA/SIPC)

## Build Order
1. Homepage (hero → difference → services journey → Decision Lab → Sanger's story → books → podcast → trust → CTA)
2. Exit Planning page (the #1 SEO target)
3. Sanger's Story page
4. Then remaining service pages, location pages, team pages

## Design Anti-Patterns (DO NOT)
- Inter font, purple gradients, rounded SaaS cards
- Stock photos of handshakes or people pointing at charts
- Generic "Let's get started" CTAs
- Numbered steps (01/02/03) unless truly sequential
- Cookie-cutter footer with 47 links
- Hamburger menu on desktop

## Current Build Status (as of Aug 5)
- **21 pages LIVE** at decidedly-preview.vercel.app
- **Brand style guide applied:** bold+italic rule (one word only, used sparingly), real logo, hi-res photos from Drive
- **Team photos:** Brick wall photos from Light_Edits Drive folder, cropped to 600x600 square. CSS handles circular clipping via `.tm-photo img` and `.bio-photo img` rules (object-fit:cover, display:block). Containers no longer use display:flex. Sanger=brick-5, RJ=brick-15, Wyatt=brick-24 (wider framing). Dori still uses old 320x320 circular PNG.
- **Service page images:** 7 AI-generated (Gemini) editorial photos across services.html, exit-planning.html, business-succession-planning.html, business-valuation.html, post-exit-wealth-management.html. All named `ai-*.jpg`, 1200px wide.
- **Podcast section:** YouTube cover art (Sanger + Shawn at mics) replaces standalone logo. File: podcast-cover.jpg (600x600 from YouTube channel avatar).
- **Books page:** "About the Authors" section uses podcast-cover.jpg (both authors).
- **All old photos replaced:** Sanger replied "update them all so I have a buzz cut" — done. Zero old headshots remain. sanger-brick.jpg on all solo Sanger spots, podcast-cover.jpg on all father-son spots.
- **All pages wired up:** No orphaned pages. Footer has Podcast + Books + Privacy + Disclosures. Services page links to sub-pages. Exit planning links to succession/valuation/CEPA. All 5 geo pages have "Your Advisor" section with photo.
- **Google Ads:** Campaign plan drafted in Drive (Doc ID: 1YVyehnVgoVsjMTxWmFgbvbC2z4_gb1NUx5dljAGvtR4). API access confirmed (account 8793593741, ~/google-ads.yaml re-authed Aug 5). Blocked on Sanger's card.
- **Vercel auto-deploy is WORKING** — push to main auto-deploys to decidedlywealth.com in ~30s (vercel.json added Aug 24).
- **GitHub repo is PUBLIC** (required for RJ's Claude.ai MCP connector)
- **RJ Finley (richfin3)** has read+write access via Claude.ai GitHub MCP connector. He commits to his fork and opens PRs.
- **Only page remaining:** The Decision Lab (waiting on Sanger for process details)

### All 21 Pages
1. index.html (homepage)
2. who-we-are.html
3. services.html
4. contact.html
5. books.html
6. exit-planning.html (#1 SEO target + Google Ads landing page)
7. sangers-story.html (editorial layout, unique feel)
8. business-succession-planning.html
9. business-valuation.html
10. post-exit-wealth-management.html
11. family-business-advisory.html
12. cepa-explained.html
13. exit-planning-fort-worth.html
14. exit-planning-dallas.html
15. exit-planning-southlake.html
16. exit-planning-frisco.html
17. exit-planning-arlington.html
18. who-we-serve.html
19. podcast.html
20. privacy.html
21. disclosures.html
- **Keyword data:** ~/Desktop/_Client Projects/Sanger Smith/keyword-data.md (DataForSEO, real CPC/vol/competition)
- **Site plan:** ~/Desktop/_Client Projects/Sanger Smith/site-plan.md (full 25+ page architecture)
- **Content audit:** ~/Desktop/_Client Projects/Sanger Smith/content-dump/full-content-audit.md
- **Assets:** ~/Desktop/_Client Projects/Sanger Smith/assets/ (logos, headshots, books, 2025 photoshoot, linkedin banner)

## Starting Next Session
1. Read DESIGN-BRIEF.md for creative direction
2. Read styles.css + index.html to match existing patterns
3. Read the content audit for Exit Planning source content from FMG
4. Read keyword-data.md for SEO targeting
5. Build the Exit Planning page following brand rules above

## Session Log — Sep 25, 2026

### Published
- `blog/i-thought-id-feel-free.html` (RJ, scheduled Oct 7 — emotional side of the exit)
- `blog/all-your-eggs-in-one-basket.html` (RJ, scheduled Oct 14 — concentrated stock position)
- Both built from the `whats-your-business-really-worth.html` template. Gated, Article schema, canonical, per-post gate source IDs so downloads attribute to the right post.
- Added to Insights index + sitemap. Commit `ff5c29c`.
- **RJ's own writing is pre-approved — it does NOT need Dori/Kestra review.** Only content we author does.

### Current verified counts (do not trust older numbers in this file)
26 HTML pages | 29 sitemap URLs | 25 canonicals | 15 pages with schema blocks.

### Spam filter
`api/_spam-filter.js` — honeypot, sub-3s submit, disposable domains, numeric/fake locals, gmail dot-alias abuse (4+ dots), random-name detection (3+ inner caps, or <22% vowels on 8+ letters), URL stuffing. **Only blocks on missing name when BOTH first and last are empty** — the blog popup collects first name alone and real leads come in that way. Took junk book downloads from 19/48h to zero.

### Reply routing (lives outside this repo)
`~/reply-webhook/src/api/webhook.js` on Vercel, alias reply-webhook-ten.vercel.app. Routes Reply.io prospect replies to the owning advisor by sequence-name prefix ("rj //", "wyatt //", "sanger //"). Sends full conversation history from `/v3/contacts/{id}/activities`, LinkedIn URL, firmographics. Reply-To is channel-aware: email replies go back to the prospect, LinkedIn replies go to Matt only because genmail.com addresses are placeholders, not inboxes.

### Google Ads
Account **8793593741**. `login_customer_id` must equal that account, not the MCC.
Sep 16-22 vs Sep 9-15: clicks 25 → 53, CPC $11.14 → $6.71, CTR 5.3% → 7.2%, conversions 0 → 2.
OAuth app is IN PRODUCTION (verified Sep 30). Re-auth if ever needed: `python3 ~/scripts/reauth-google-ads.py`. Connection is monitored hourly by `~/scripts/connection-health.py` (Telegram alerts). Never report Ads status from memory, run the check.

### Client comms rules learned this session
- Never frame delivered work as a problem we discovered. "The search foundation went live", not "Google had no map of the site." Matt: *"that makes us look bad."*
- Verify claimed firsts against what the client has already reported. Wyatt had counted 5-6 leads and Sanger had meetings before a prospect booked; the real distinction was that it was a cold-email win, which is rare.

## Session Log — Sep 30, 2026

### Shipped
- **RJ weekly report** `ops/rj-sync-sep30.html` LIVE. It includes the Ads week-over-week (Sep 23-29: 896 impr, 56 clicks, $6.22 CPC, 3 conv, $348.58). A lead who became a meeting is attributed to Google Ads.
- **RJ photo** `images/rj-brick.jpg` re-cropped from Drive original photo 24 (commit 20344f6).
- **Blog post** `blog/significance-over-success-rj-finley.html` on branch `rj-reeling-it-in` (commit 7681252). Preview only. NOT merged, because it goes through Dori/Kestra first.

### Podcast clips
- 5 audiogram clips come from RJ's Reeling It In episode.
  - Drive folder: 1mQ6RKWqCHPOk87WrLsTrrgO8ekwqxTvz.
  - Build pipeline: `~/scripts/podcast-clips/` (build.py helpers, build2.py pipeline, verify.py Deepgram QA, calendar.py sheet builder, music/ beds + energy.py).
- Content calendar sheet: 1QO1QAQ3sB1SSPCsJEAtHUUXDDtJSXw4i7C_24h8fyp8.
  - Columns: caption plus V2, first comment, compliance dropdown, RJ Approved, Posted.
- Flow: RJ approves, then one batch goes to Dori, then Matt schedules via the API scheduling tool once RJ connects LinkedIn. Target is 3 posts/week.

### RJ outreach sequence 1758256
- 91 contacts marked finished: RJ's 60, plus Partner titles, plus nonprofit boards. ISD contacts were already in RJ's 60.
- 231 active.
- Post-connect message changed via PUT to "I came across your business...".
- RESUMED via API Sep 30 (POST /v3/sequences/1758256/start). Active.

### Open
- RJ's exit-planning calculator (Claude artifact). Waiting on his link.
  - Short gated site version targeting "exit planning calculator".
  - Long version behind client login.
- New team photos incoming (Shawn + Aisha joining). Confirm with Dori before listing Shawn (broker-dealer rule above).
- Rule: booking context goes to the team by email, never in GReminders notes (the client sees those).

## Session Log: Sep 30, 2026 (evening)

### Exit calculator (branch `exit-calculator`, NOT merged)
- Files: `exit-planning-calculator.html`, `exit-calculator.js`, `exit-calculator.css`, `api/exit-calculator.js`.
- Preview: decidedly-preview-git-exit-calculator-mcretzman-9359s-projects.vercel.app/exit-planning-calculator.html
- Flow: 3 steps, free readiness score + gaps, email gate, then value range, after-tax net, wealth gap and upside.
- Leads: Levitate tag "Exit Calculator", alert emails to Sanger, RJ and Wyatt.
- Multiples are sourced (commit 64fda65): IBBA Market Pulse, GF Data, BVR DealStats, Pepperdine. Sources and methodology for Dori: `ops/calculator-multiples-sources.md`.
- Page is noindex until Dori approves. To launch:
  1. Merge the branch.
  2. Remove the noindex meta tag.
  3. Add the page to the sitemap and link it from exit-planning.html.
- nav.js fires the contact-form conversion on any form submit, including the gate. The calculator also fires the gtag events `exit_calc_complete` and `exit_calc_lead`.

### Platform direction (Matt's correction)
- DW is WEALTH management, not M&A. Platform = the owner's whole balance sheet, built around the five key decisions.
- Data sources: Black Diamond, MoneyGuide Pro, wealth.com, Wealthbox.
- The calculator is only the front door. Transaction-only owners go to a partner (Founders Advisors).
- Spec doc: 1pmYrhy32KgQ82KdRdVXeN-pMuYYgVwoACRKlYFa920w. Oct 1 agenda doc: 1ceaMnXkUt3QoSQGlwXekmCwqJ2sPvlllQalWQ1XvuSo. Both shared by name with Sanger, RJ and Wyatt.

### Comms rule
- Wyatt is on ALL Decidedly team comms (with Sanger and RJ).

### Social posting
- Postiz fixed. No Decidedly LinkedIn accounts are connected yet; connect RJ (and Sanger) in person via a one-time OAuth link from `GET /public/v1/social/linkedin`.
- Posting target is 3 per week (Matt's target).

### Sanger social strategy (Sep 30, late)
- Doc: 1JCnme2YTivNsSdDimSV99JoGgHl3FrQV7PlKPvOI2ac. Shared by name with Sanger, RJ and Wyatt.
- Channel data: `~/scripts/podcast-clips/decidedly-yt/`.
- YouTube @decidedlypodcast:
  - 752 uploads: 498 long-form, 254 Shorts.
  - Dormant since Sep 17, 2025.
  - Median views: 359 for Shorts, 6 for long-form.
- Plan: Sanger's personal LinkedIn is the primary channel, 3 posts a week, one back-catalog episode per week. The same clips also go to Shorts and the company page.
- First episodes to cut: Ep160, Ep180, Ep22, Ep141, Ep156, Ep171, Ep173, Ep108.
- `podcast.html` has stale claims: "new episodes every week" and "750 episodes". Fix after approval.
- Sanger's father is spelled **Shawn** D. Smith (site + YouTube), not Sean.
- The Oct 1 agenda has "Sanger's social media" as item 4.
- Edit shared Google Docs in place with `gws docs batchUpdate` so links stay stable.

## Session Log: Oct 1-3, 2026

### Preview branches (NOT merged; all pending Dori)
| Branch | What |
|---|---|
| `team-oct5` | Shawn D. Smith (Private Wealth Advisor; MBA, CFP, ChFC, APMA, BFA, CKA) + Aisha Ann Rada (Financial Planning Associate). Photos, no bios yet. Homepage team grid set to 3 columns. **Go live Mon Oct 5 once Dori approves.** |
| `team-photos` | Built on team-oct5. Real group shots replace ai-exit-planning.jpg and ai-growth.jpg, plus a team banner on Who We Are. |
| `podcast-copy` | "750+ episodes" changed to "nearly 200"; removed the weekly-release claims. |
| `exit-calculator` | Generic calculator with sourced multiples. |
| `rj-reeling-it-in` | RJ blog post. Merge before the Oct 12 LinkedIn post goes out. |
| `niche-calculators` | HVAC + dental calculators + industry landing pages (commit 46903d0). Upgrades in progress: audience images, sliders, dollar value levers, "what your exit buys", market momentum, roadmap. |

- Vercel shortens long branch names: niche preview = decidedly-preview-git-niche-cal-1c168c-mcretzman-9359s-projects.vercel.app.

### Social
- Postiz: Sanger + RJ LinkedIn connected. 13 posts loaded as DRAFTS; promote via PUT /posts/{id}/status after Dori approves.
- Ledgers: ~/scripts/podcast-clips/sanger/postiz/ and ~/scripts/podcast-clips/rj-postiz/.
- Clip rules:
  - Complete thoughts only, never cut a speaker mid-passion. 1-3 min is fine.
  - Music-swell outro + logo end card.
  - QA by re-transcription. Deepgram is out of credit, so use local whisper.
- Month 2 content in production: ~/scripts/podcast-clips/sanger-month2/.

### Google Ads
- STOPPED serving Oct 1: all 3 campaigns NOT_ELIGIBLE, reason unknown via API, likely billing.
- Needs a UI check by an account user. matt@stormbreakerdigital.com has no UI access.
- connection-health.py now fails the check if ads are not serving.

### Rules learned
- Wyatt is on all team comms.
- Five decisions exact wording: Decide who you are / Decide where you are / Decide where you are going / Decide how you are going to get there / Decide who matters.

## Reports (Oct 13, 2026)
- Weekly client reports are NOT kept in this repo. This repo is public on GitHub. Reports live in a separate private, password-protected project; see private notes.
- Old `/ops/rj-sync-*.html` addresses redirect there (vercel.json). `ops/dashboard.html` stays here: it has its own access key and shows no names.

## Session Log: Oct 19-23, 2026
- Oct 19: all site forms were rejecting real visitors since Sep 21 (spam filter's 3-second check had no load time). Fixed with `window._formLoadTime` on every form page (497967b).
- Oct 19: book follow-up drip cut to 2 emails, day 14 and day 21, for signups after the cutover (01dd84a). Covered by the T10 approval per RJ, Oct 22.
- Oct 19-22: "take" removed from 12 live pages (fd3fbc0); team photos (9619e85); RJ's Oct 28 article live, gated (964907a).
- Oct 22: conversion tag verified firing on books-thank-you.html (Ads conversion request returns 200). Form submits also fire from nav.js.
- Oct 22-23: T16 = 4 podcast articles on branch `podcast-batch-oct22`, NOT merged until approved: deciding-to-exit-your-business (Ep.22, Scott Snider), your-money-story (Ep.95), planning-your-retirement (Ep.156), raising-financially-savvy-kids (Ep.158). On publish, add blog.html cards + sitemap entries.
- PDF packets: headless Chrome prints blank sections because `.r` reveal elements start at opacity 0, and the fixed nav overlaps text. Inject `.r{opacity:1!important;transform:none!important}` and `nav{position:absolute!important}` before `--print-to-pdf`.
- Unmerged branches waiting on approval: podcast-count-fix (T5), exit-calculator + niche-calculators (T6), content-expansion-sep10 (T8, needs "take" fixes), rj-reeling-it-in (T2), team-bios (Dori), podcast-batch-oct22 (T16).

## Microsoft Clarity (Oct 26, 2026)
- Project id `z3uvmtk1b8` (Matt's Clarity account). Strict masking (all text masked).
- Tag is on every page (Matt, Oct 26: contact and books are the pages that matter). Every `<form>` carries `data-clarity-mask="True"`.
- New pages: add the Clarity snippet before `</head>` and the mask attribute on any form.

## Session Log: Oct 26, 2026
- Full check: site + all 49 sitemap URLs 200; no new leads since Oct 21; Kestra backlog (RJ called, approvals coming).
- Ads diagnosis (Sep 1-Oct 26): valuation page 177 clicks / $1,293 / 0 conversions (DIY "how to value a business" searches); Exit Planning 4 conv in Sep, 0 in Oct; all campaigns on Maximize Clicks. 5 ad conversions Sep 21-Oct 9 were lost to the form spam-check bug fixed Oct 19.
- Tests live: 26 phrase negatives on both non-brand campaigns; valuation ad now points to exit-planning.html (`~/scripts/decidedly/ads_oct26_tests.py`). Compare on Nov 2.
- Microsoft Clarity live on every page (see section above). RJ notified (cc Wyatt).
- Fixed: Vercel GOOGLE_ADS_* env values refreshed from `~/google-ads.yaml` and prod redeployed; /api/ads-data returns data and the Monday ads email test arrived. Whenever `~/google-ads.yaml` is re-authed, update these four Vercel env values too (`vercel env rm/add NAME production`), then `vercel redeploy <current prod url> --target production`.
- Next page test: valuation landing page built around the calculator (needs Kestra, T6 or new ticket).

## Oct 27, 2026
- Compliance tracker synced from RJ's Kestra review screen: both tabs carry each ticket's Kestra tracking number (Queue column Q; card view status line). T1 and T2 approved, T17 submitted. Kestra disapproved the first December outreach version on Oct 23; the resubmission is pending.
- T2 (Significance Over Success) publish prep is on branch `rj-reeling-it-in`: current nav/footer, canonical + schema, Clarity, Insights card, sitemap. Article text matches the approved version except one quote reworded to drop "take". Merge only after RJ OKs that change. It publishes ungated, as submitted.
- T1 (RJ clips): the six Postiz drafts have past dates. New schedule proposed to RJ (Oct 29 to Nov 16, 8am CT). After Nov 1, 8am CT = 14:00 UTC.
- Google Ads API no longer needs a developer token (verified Oct 27: calls succeed without it). Required: OAuth client ID, client secret, refresh token, and login-customer-id 8793593741 for this account.

### Oct 27 night: publish status
- LIVE: T2 (def4aae), T5 podcast count (7f0078f, 13 pages verified).
- T1 clips scheduled in Postiz (Nov 2, 5, 9, 12, 16, 8am CT). Write-up post held: caption never submitted.
- T6 `niche-calculators` (d55e8b4) and T8 `t8-podcast-blogs` (729b2bb) ready, NOT merged: waiting RJ OK on post-approval wording changes (emailed Oct 27).
- T8 left out 3 posts whose approved PDFs were truncated (headless Chrome prints `.r` reveal sections blank). They need full-text resubmission.
- `exit-planning.html` still says "750+ Episodes" twice; needs a submission.
- Dash checks: scan for `&mdash;`/`&ndash;` entities too, not only the characters.

### Oct 28: T6 + T8 LIVE, NCE link fixed
- Merged to main: T6 calculators + dentist/HVAC pages (niche-calculators), T8 five podcast posts (t8-podcast-blogs), sitemap conflict resolved (60 URLs). Live and verified 200, no noindex, Clarity on.
- T8 gates: RJ's approval says post website articles "as the gated version, the same copy I sent you." Gates restored on creating-a-family-business-legacy and purposeful-philanthropy-meaningful-impact exactly as submitted (box mid-article, text continues below), plus honeypot/_t/Clarity mask.
- client-portal.html: National Charitable link now https://natcharitable.fcsuite.com/erp/portal (NCE's own Donor Portal link); was a Blackbaud sign-in to nationalcharitable.donorcentral.com.
- RJ rule: small post-approval wording changes unrelated to investments don't need his sign-off. Emails to RJ: state the exact ask in the first line.

## Nov 3-4, 2026
### Publishing rule (RJ, Nov 4 call): replaces "merge on APPROVED"
- When RJ sends an article, publish it on the site **gated**, assuming it will be approved. Send him the link.
- If Kestra disapproves, pull the page.
- RJ never posts to LinkedIn before approval.
- RJ is sending 3 more articles by Fri Nov 6.

### Shipped
- Bios merge (1bc1c7a), live.
- T17 `business-worth.html` (177607f). This is the ad landing page (Kestra ACR 9202353) and stays noindex. Google Ads ad 819904328818 (Business Succession > Business Valuation) was repointed there with `~/scripts/decidedly/ads_nov4_t17.py`; it is back in review.
- Nov 11 article `blog/what-your-money-is-for.html` (2bb5542/dc00a5c). Gated after "Your money is a tool"; blog.html card + sitemap entry added. Text matched word for word to RJ's PDF. Watch for Kestra's verdict.
- T18 (election article): RJ withdrew it Nov 4. Not publishing.
- T16: RJ submitted it Nov 4. Publish on approval (blog.html card + sitemap).
- Sanger December posts (T12): 12 queued in Postiz for Dec 3-31, Tue/Wed/Thu at 9am CT (ledger `~/scripts/podcast-clips/sanger-month3/postiz/ledger.json`).

### Weekly sync report
- `~/Projects/decidedly-staging/reports/rj-sync-nov4.html` ("Weekly Sync · Nov 4"). Written for the whole team: refer to RJ by name, never "you".
- The Sanger podcast is NOT active. Never propose an episode.

### Compliance tracker sheet
- `1asPiKY3FEPyS6MY5z6zPJsMawca9vhKb5JuCb9ZwtaY`, with tabs "Submit (card view)" and "Queue".
- RJ wants approved items moved off Queue (to a separate tab).
- RJ uses a personal Google account. Link sharing is temporarily set to anyone-with-link editor; set it back to reader once he is shared directly.
- Nov 4 the whole Workspace org went read-only from over-quota storage, which made Sheets writes return 403. Storage was cleared the same day.

### Approval checks
- Search Gmail for "APPROVED:" subjects on every check. The T17/T12/T14 approvals (Oct 28-29) were missed for a week.

## Nov 5, 2026

### Shipped to main
- 4a7efe3: Clarity dead-click fix. Home team cards link to who-we-are.html#<name>; bio-photo hover zoom removed. Visible text unchanged.
- b6563f4: LinkedIn Insight Tag (partner 10344852) before the last `</body>` on 62 pages, calculators included. NOT on client-portal.html, the Google verification file, or ops/dashboard.html. New pages get the tag too.

### Staged, not merged
- Branch `t16-live` (b67570a): T16 blog batch 2 (4 articles). On APPROVED, merge it, set the sitemap lastmod to the real date, and verify live.

### Retargeting
- Google Ads 8793593741:
  - All visitors 9448258782 and All Converters 9447250886 are attached in observation to the 3 search campaigns.
  - Display campaign 24429877569 "DWM | Retargeting | Display" is PAUSED: $10/day, books offer to books.html with utm_medium=display. It excludes converters and "Client portal visitors" 9501039631.
  - Script: `~/scripts/decidedly/ads_nov5_display_retargeting.py`.
  - Enable only after Sanger approves the budget and Kestra approves the creative (T20).
- LinkedIn ad account 511329742:
  - Matt is Account Manager. Amplified Advisors is set to Viewer.
  - The account is on hold until a payment method is added.
  - Audiences: site visitors (180d) and company page visitors (365d).

### Deploys
- Vercel git deploys can lag about 15 min. Wait; a manual `vercel deploy --prod` isn't needed.

### Compliance T20 (retargeting ads)
- Drive packet 1d5cx3YJJdRqxsyNKuhl8ciX10QqTjerH: the ad preview PDF plus the images.
- Tracker: Queue row and card view T20.
- RJ asked to submit (email thread 1a1ad6be27b882d2).
- On APPROVED, Sanger's budget OK is still needed. Then enable Google display campaign 24429877569 and build the LinkedIn campaign (needs a payment method and 300+ in the audience).

### T21 claymation video (Nov 5)
- RJ's Oct 28 article as a 75s clay animation. The narration and captions are the approved text word for word.
- Drive: folder 1hsZNlBpb33tmib8teNKO9iZNV1oq1CR1. Tracker: Queue row and card view rows.
- Sent to RJ cc Wyatt and Sanger for review (thread 1a1adb4550b3f9ab).
- Pipeline: `~/scripts/decidedly/video-pilot/`. A repeatable series from the weekly articles for the company page and RJ's profile.

## Nov 6, 2026
- Kestra APPROVED: T19 Nov 11 article (9219509), T20 retargeting ads (9223993), T16 blog batch 2 (9220548). Tracker rows moved to "Approved & Closed".
- T16 LIVE: main 8254463 = merge of t16-live onto main, plus the LinkedIn Insight Tag on the 4 new articles (t16-live predated the tag) and sitemap lastmod 2026-11-06. Live files verified identical. Any branch cut before b6563f4 needs the Insight Tag added before merge.
- Google display retargeting 24429877569 ENABLED ($10/day, serving, learning). Script `~/scripts/decidedly/ads_nov6_enable_retargeting.py`. Sanger trusts Matt's judgment on modest spend: no budget asks.
- LinkedIn campaign waits on Sanger's card on ad account 511329742 (asked, thread 1a1b2c7fcdd94458) and a website audience of 300+.
- T21 claymation video on Hold: RJ may tweak the script and record his own voice. Wyatt and Sanger prefer the AI voice. An ElevenLabs clone of RJ's voice has to be made on RJ's own account and shared to Matt's via a private link.

## Session Log: Nov 11, 2026 (lead capture + follow-up)

### Shipped (b167c7a)
- `api/exit-calculator.js` now appends every calculator lead to the leads sheet (DWM_BOOK_SHEET_ID, Sheet1). The source goes in column E as `exit-calculator` or `exit-calculator-<industry>`, and the phone goes in col J. Before this, calculator leads went only to the alert email and Levitate. `book-drip.js` still mails only `books-page` / `blog-popup` rows.
- Google Ads "Book Download" conversion (AW-18360721058/Qbj3CLbbqN8cEKK9ibNE): removed `trackBookDownloads()` from `conversion-tracking.js`. It used to fire on any click of a books link. Real requests now count only on `books-thank-you.html` (inline tag) and after a successful blog popup submit (`blog.html`, `r.ok`). The Nov 4 "book lead" in the weekly email was one of those clicks.

### Lead follow-up (lives outside this repo)
- `~/scripts/decidedly/lead-followup/run.py` runs every 30 min via launchd `com.stormbreaker.dw-lead-followup`.
  - It reads the leads sheet and finds each lead's LinkedIn (Deepline waterfall plus a name check).
  - It enrolls found leads in Reply.io seq 1817051, which sends an RJ connect request with no note, then waits 21 days for an accept. If they accept, RJ views their profile.
  - When a lead accepts, it emails RJ, cc Wyatt and Sanger.
  - It writes sheet columns K-M (LinkedIn / lookup / RJ LinkedIn).
- `check.py` runs hourly inside `~/scripts/connection-health.py` and Telegrams on failure. It also flags any lead alert email with no sheet row, which catches a form here that stops writing to the sheet.
- T25 (Kestra, submitted by RJ): the post-accept LinkedIn message plus 4-email drips for calculator and contact leads. On approval, build the drip here the way `book-drip.js` works.
- Memory: systems/dw-lead-followup.md.

## Nov 12, 2026 (analytics, competitor research, ad experiment, T28)
- Calculator conversion: `exit-planning-calculator.html` sets `window.CALC_CONVERSION = 'AW-18360721058/VIXrCPbuy6odEKK9ibNE'` before `exit-calculator.js` (e2045e6), so calculator leads count as the Value Calculator Lead conversion.
- Google Ads experiment 10062055211 "Exit Planning LP test: page vs calculator (Nov 2026)", Nov 12 to Dec 24, 50/50. Treatment sends Exit Planning ads to `/exit-planning-calculator.html`. Campaign 24108492197 moved to its own $35/day budget (experiments can't use a shared budget). Scripts: `~/scripts/decidedly/ads-experiments/`. Read results on booked calls Dec 24.
- Branch `t28-readiness` (4de875b, pushed, NOT merged): four personal readiness questions + four pillar bars in the calculator results, a results email to the owner from sanger@ (`sendReport` in `api/exit-calculator.js`), a second hero button on exit-planning.html and business-valuation.html, two home-page links to the Fort Worth pages. Sent to RJ for Kestra Nov 12 (one combined PDF, packet in `~/scripts/decidedly/t28-readiness/`). Merge ONLY after Kestra APPROVED and after the Dec 24 experiment ends.
- Monthly competitor scoreboard: `~/scripts/decidedly/scoreboard/` (launchd com.stormbreaker.dw-scoreboard, 1st of month 8:15). Baseline Nov 2026: #1 "exit planning advisor fort worth", #5 "business exit planning dallas"; Google reviews DW 22 vs Strittmatter 158.
- Nov 13: 11/18 Weekly Decision "Four Tax Decisions That Can't Wait" Kestra APPROVED (ACR 9229747) and published (merge of wd-nov18, 5c6cb9e). Live page verified identical to main.

## Nov 16, 2026
- 11/25 Weekly Decision "The Thanksgiving Conversation You've Been Putting Off" LIVE (99cac7a, branch wd-nov25): blog/thanksgiving-conversation-youve-been-putting-off.html gated after "Why Thanksgiving works", card on blog.html, sitemap. Published on RJ's written OK while still at Kestra; pull if DISAPPROVED. Gate source tag: blog-gate-thanksgiving-conversation.
- Standing OK: the 2-line "it's live" link email to RJ goes out on publish without asking.

## Microsoft Ads tracking (UET), added Nov 18, 2026
- `uet.js` (tag 97294196) is loaded with `<script src="/uet.js" defer></script>` before `</head>` on every public HTML page. Add the same line to any NEW page.
- It fires custom events used as conversion goals: `book_request` (/books-thank-you or the blog popup "You're in"), `calculator_lead` (#gate submit on calculator pages), `contact_form` (contact form "Thank you"), `phone_click` (tel: links).
- If a form's success text or element id changes, update the matching selector in uet.js or the goal stops counting.

## Insights page + article themes (Nov 18, 2026, merge c3e7052)
- blog.html shows the TOP 6 articles only (by Clarity visits; re-rank monthly), then the book CTA, then "Browse every article" -> blog-archive.html (every article + Coming Soon cards). NEW ARTICLE: add its card to blog-archive.html always, and to blog.html only if it replaces one of the six.
- article-theme.js: scroll-linked decoration, opt in with `<body data-theme="flag">` or `data-theme="leaves"` plus `<script src="/article-theme.js" defer></script>`. Used on what-your-money-is-for (flag hoist) and the Thanksgiving article (leaves). Decorative only, aria-hidden, fades out at the footer.

## AI search fixes (Nov 19, 2026, merge 859b7ae)
- `/team/*` 308 redirects to `/who-we-are.html` (ChatGPT still cited `/team/sanger-smith`).
- JSON-LD `id="aeo-schema"` on who-we-are.html (Person: Sanger, Shawn, RJ, Wyatt, linked to `#org`), books.html (Book x2), podcast.html (PodcastSeries). index.html FinancialService carries `"@id": "https://decidedlywealth.com/#org"`. Only wording already on the pages.
- `llms.txt`: page list built from existing titles + meta descriptions. Rebuild when pages are added.
- IndexNow key file `61b286dab1f7be03b15f89b016fcc038.txt` at root. Ping after a deploy: POST https://api.indexnow.org/indexnow with host, key, keyLocation, urlList (first ping Nov 19: 68 sitemap URLs, 202).
- Audit behind this: ~/scripts/decidedly/aeo/FINDINGS.md (internal).

## Lead attribution + leads sheet layout (Nov 20, 2026, branch funnel-tracking)
- `attribution.js` loads on every public page (before `uet.js`; add `<script src="/attribution.js"></script>` to any NEW page). It stores the latest ad click id (gclid / gbraid / wbraid / msclkid / li_fat_id / fbclid) plus first-touch UTMs, landing page and external referrer for 90 days, and adds them to the JSON body of POSTs to /api/contact-form, /api/book-download, /api/exit-calculator and /api/newsletter-signup without overwriting fields the form already sent. It never throws (storage can be blocked).
- `api/_lead-row.js` is the ONE leads-sheet row layout (A:V). Every lead endpoint writes through `leadRow()`. P Phone, Q Interest, R Message, S Ad click id (`gclid:...`), T Landing page, U Outcome and V Meeting date (the team fills U/V). J, K-M, N-O are written by other jobs. Older contact-form rows (before this) hold phone/interest/message/source in E-H.
- Booked meetings to Google Ads: an offline upload script (lives outside this repo) reads rows with Outcome = Meeting booked / Meeting held / Became client, a gclid in S and a date in V.
- `api/_lead-reply.js`: same-minute reply to contact-form leads from Sanger with the booking link. OFF unless the Vercel env var `LEAD_AUTOREPLY` is `on` (needs compliance approval first).
- Calculator: the Ads/GA conversions now fire only when `/api/exit-calculator` answers `lead: true` (spam gets a silent 200 without it).

## Nov 20, 2026 (later)
- Leads sheet: headers P1:V1 added; Outcome (U) has a dropdown (Meeting booked / Meeting held / Became client / No show / Not a fit / Spam), Meeting date (V) validates dates. The team fills these; booked meetings with a gclid upload to Google Ads conversion "Booked meeting (offline)" every 30 min (script outside this repo).
- Google Ads non-brand campaigns (both Exit Planning test arms + Business Succession): 'sell a business' + 'how to value a business for sale' paused, 6 phrase negatives, CPC ceiling $12, ads run 6am-10pm, Dallas + Plano bids -40%. Branded unchanged.
- Compliance tickets added: T31 (contact-form reply email) and T32 (RJ's valuation tool at decidedlyvaluation.com, a separate project RJ deploys himself).

## Kestra disclosure rule (Nov 25, 2026)
Every email/page/ad submitted to Kestra ACR must carry, right after the securities disclosure:
`Investor Disclosures: https://www.kestrafinancial.com/disclosures`
Check with `python3 ~/scripts/decidedly/kestra_disclosure.py <file-or-dir>` before submitting.
Vercel git previews don't trigger on this project: preview with `vercel deploy --yes` from the branch worktree.

## T25 RJ email follow-up (Nov 25, 2026, df615d0 + 4daffe6)
- Kestra ACR 9236731. Wording is the approved packet word for word (`~/scripts/decidedly/t25-lead-followup/T25.html`); `api/_t25.js` holds it.
- Calculator leads: B1 same minute (quotes the range the calculator showed), B2 day 3, B3 day 10, B4 day 21. Contact form leads: C1-C4 on the same days, but C1 is skipped while Sanger's T31 same-minute reply is on (`LEAD_AUTOREPLY=on`). Book leads get no T25 email (they get T15 from book-drip.js).
- From `RJ Finley <rj@decidedlywealth.com>` via Resend. Reply-To = rj@decidedlywealth.com (RJ gets replies in Outlook) + rj@reply.decidedlywealth.com (Resend receiving domain 8a197a45..., MX `receive.forge.rmta.net` at GoDaddy).
- `api/t25.js`: `?a=drip` (Vercel cron 14:30 UTC daily), `?a=inbound` (Resend webhook 40aa3e07..., secret in `RESEND_WEBHOOK_SECRET_DW`), `?a=unsub` (footer link). `&tab=test` runs against the "T25 Test" tab, which only mails Matt's addresses; `&now=` simulates days there.
- Stops (column X): reply, "stop" reply, unsubscribe, bounce, spam complaint, Outcome (U) or Meeting date (V) filled, LinkedIn reply (run.py). An email reply also marks the lead finished in RJ's LinkedIn sequences.
- Sheet1 W = last step sent `N @time`, X = stop reason, Y = calculator range. `T25 Status` tab = last drip run (health check reads it).
- LIVE since Dec 2 2026: `T25_START=2026-12-02T21:37:15Z` (only leads on or after it get emails). GoDaddy MX + DKIM on `reply.` added Dec 2; Resend domain verified; reply loop tested with matt+loop@ (T25 Test row 10). Never loop-test from matt@stormbreakerdigital.com: it is also on Sheet1, so the forward would go to RJ and stop LinkedIn.
- No List-Unsubscribe header: with it Gmail filed the notes under Promotions; without it Primary (tested).
- Health: `~/scripts/decidedly/lead-followup/check.py` (hourly) flags a stale drip, overdue steps, send failures, sends after a stop, missing MX, webhook off. `--inject` self-test.

## Dec 4, 2026: T28 + T30 + book-drip dedupe LIVE (main 2cc9b06, prod verified)
- T28 (Kestra ACR 9235274): exit calculator readiness score (4 pillars + personal gaps) and the same-minute results email from Sanger (api/exit-calculator.js sendReport). `_t25.js` T28_REPORT=true: calculator leads start RJ's T25 series at B2 (day 3), so no two same-minute emails. Dead home-page script fragment removed.
- T30 (Kestra ACR 9255854): six RJ answer-first articles in blog/ (built by ~/scripts/decidedly/t30-aeo-articles/build_pages.py), FAQ + FAQPage schema, archive cards, sitemap. IndexNow pinged Dec 4.
- api/book-drip.js: one person = one set of book emails (rows deduped by email; first book row wins). Cause: Edward Harris Dec 3 signed up via books page then blog popup.
- T34 note: when T34 (HVAC value-first) merges, HVAC leads get the T28 report with no need/debt answers; hide the "What you keep" and "wealth gap" rows when those are missing.

## Dec 8, 2026: ads reallocation (Matt OK)
- Google: Exit Planning ads now land on exit-planning-calculator.html (new RSAs 834170553752 / 834036236136, same copy as the LP test; old 824398148109 / 819904328776 paused). Scripts ~/scripts/decidedly/ads-dec8/.
- Google conversion 'Decision Lab booking click' 7935724995 (SECONDARY, AW-18360721058/DJO2CMObhsgdEKK9ibNE) + Bing UET event 'booking_click': conversion-tracking.js fires on any click to app.greminders.com (delegated). Script now also loaded on the 6 pages with booking links (calculators, business-worth, dentist + HVAC pages). A click is not a confirmed booking.
- Bing G1202117: all 5 ad groups 'Microsoft sites and select traffic'; Exit Planning ads final URL -> calculator. Login = Google SSO matt@textevidence.ai (Matt types password).
- LinkedIn 511329742: lead-form ad set 930203296 LAUNCHED (T26 audience only: site + page visitors + outreach list; $15/day; form 1027074420 disclosure fixed to match T26). Paused 926939486 retargeting, 932566856 + 932713206 Trade Valuation. Leads: Campaign Manager > Lead gen forms > Download leads (no API sync yet).
- LinkedIn lead form -> site: LeadStorm sub-account 'Decidedly Wealth Management' cu1CKI2mFXglNWTe3aEO, workflow 71a46aa2-939a-42dd-8d01-038d9b2877cd (DRAFT): standard Webhook POST -> /api/book-download with customData source=linkedin-books-form (+utm). book-download.js maps that payload (first_name/customData) to the site shape. PUBLISHED + E2E TESTED Dec 8 (test lead -> sheet + book email in 4s). Integration > Manage LinkedIn Ad Accounts: only DW ticked; Form Field Mapping: form Mapped + Sync Enabled (required, off by default). New forms need mapping + enabling there.

## Dec 15-16, 2026: valuation tool tracking, forecasts fix, RJ weekly call
### Completed (verified live)
- decidedlyvaluation.com (RJ's tool, separate repo `richfin3/decidedly-valuation`, cloned to ~/Projects/decidedly-valuation): Vercel project dwm-value (team decidedly-wealth) is now git-linked to that repo, main auto-deploys (first git deploy Dec 16 10:32 CT, READY). Matt is a collaborator (write). The tool's `api/start.js:15` injects `<script src="https://decidedlywealth.com/valuation-tracking.js">`, so its tracking lives in THIS repo.
- `valuation-tracking.js`: already had Google Ads AW-18360721058 + conversion "Valuation Tool Lead (decidedlyvaluation.com)" and LinkedIn Insight 10344852 + conversion 30650516, fired once when the report opens (`body.rpt-open`). ADDED Dec 16 (Matt go): Bing UET 97294196 page tag + event action `valuation_lead` at the same moment (commit b2724b6, merge b6cb950). Checked on decidedlyvaluation.com: UET, gtag and lintrk all load.
- Bing G1202117 (acct 188525880): new goal "DW valuation tool lead (decidedlyvaluation.com)", Submit lead form, custom event Action = valuation_lead, manual tracking, no value, enhanced conversions off, auto-bidding Yes. The setup wizard pre-added 4 suggested goals (BookAppointment, RequestQuote, OutboundClick, Contact); all removed before saving.
- blog/read-last-januarys-forecasts.html: RJ's Dec 16 number fixes (Fed raised Sept + Dec; inflation reading for November 3.7%; unemployment 4.0-4.3%; sources CPI + Employment Situation -> November 2026, added AP via OPB Fed raise Dec 9). Pushed to main, verified live; reply to RJ (cc Wyatt) sent on Matt's "send".
- Weekly report for the RJ call: ~/Projects/decidedly-staging/reports/rj-sync-dec16.html (private staging, Basic Auth; index.html points to it as latest).
- T36 January posts filled from RJ's Dec 15 answers: ~/scripts/decidedly/t36-rj-january-posts/build.py (lint clean, 8/8), photos in ./photos/.

### Decided on the Dec 16 call
- RJ: short generic Google review replies ("Thank you, we appreciate you") need no Kestra approval; no strategy or advice in them.
- Alignable has 3 DW company listings (Sanger /fort-worth-tx/decidedly-wealth-management, Wyatt -2, RJ -3); merge is low priority and needs one of their logins.

### Pending / next steps
- First real valuation lead: confirm Bing `valuation_lead` registers (goal status leaves "No recent conversions"). No test lead (it would alert the DW team).
- Google review replies (Keith Taylor Dec 10 + other unanswered recent reviews): waits Matt's go.
- T36 grandpa post (Jan 12): RJ checking wording (option: "watching him taught me" in place of "my family's story taught me"); wedding/Kate photo consent. Draft email scratchpad dw_rj_t36_oks.eml NOT sent; then Kestra packet + tracker row.
- Ismael Duenes (calc lead Dec 10, Getinge USA VP per RJ): add phone/LinkedIn to his lead-sheet row; RJ is calling him.
- Google review count: RJ says ~50 vs 26 in our Dec 1 scrape; recheck live.
- Bing: Audience Network opt-out request on/after Dec 24; confirm Trade Valuation editorial Eligible; Consent Mode for UET prompt is Matt's call (closed unanswered).
- From the call: Wyatt Amarillo/Austin event idea, Christmas Eve LinkedIn post + email, law-firm valuation page waits Kestra, Ross Johnson Fri Dec 18 9am, Nicholas Taylor follow-up (RJ), RJ wants to discuss "the binder".

## Dec 21-22, 2026: spam filter round 2, blocked senders, Owners' Table
- LIVE main 4b73b88 (Dec 22 10:28 CT): `_t25.js` PITCH regex round 2 (vendor pitches: payments, free trial, partnership inquiry, licensing...; 14/14 past spam held, 0 real held). `api/_spam-filter.js` BLOCKED_DOMAINS (afsgeneralcontractingllc.com, fake-RFQ phishing to RJ) = rejected on every form + `api/t25.js` inbound skips reply forwarding. Live-tested: blocked lead writes no row.
- Same domain blocked in Reply.io: v3 `POST /v3/contact-blacklist-rules/domains {"pattern": "..."}` (v1 /blacklist is read-only listing).
- Branch `owners-table` (NOT on main, needs Kestra T37): `owners-table.html` (noindex, unlinked, not in sitemap) seat-request page for RJ's Jan 26 2027 owners dinner + `api/dinner-rsvp.js` (row source `dinner-2027-01-26`, email to RJ/Wyatt/Dori/Matt; `_t25.kindOf('dinner*')` = null, no auto-reply). Kestra disclosure checker (`~/scripts/decidedly/kestra_disclosure.py`) needs the Investor Disclosures link right after the not-affiliated sentence. Packet, invites, 53-owner shortlist: `~/scripts/decidedly/dinner-jan26/`. Waiting on RJ: venue + Kestra submit.
- CORRECTED Dec 29: decidedlywealth.com is served by Vercel project `decidedly-preview` (team mcretzman-9359s-projects; `vercel domains inspect decidedlywealth.com`). Its Production env holds every key. The local CLI link points at it. `decidedly-wealth-site` (team decidedly-wealth) also exists but does not serve the domain.

## HVAC value-first calculator (Dec 1, 2026, branch hvac-value-first 038d54c, NOT merged)
- Sanger's 4-point plan (his "Yes" Nov 30). `hvac-business-exit-calculator.html` sets `window.CALC_FLOW = 'value-first'`, then loads `exit-calculator.js` (exports `window.DW_CALC = {CONFIGS, YES_GOOD, NO_GOOD}` and returns early for value-first) and `value-first-calculator.js` (new flow). Dental + generic pages unchanged.
- Flow: 1 segment/revenue/profit, 2 seven HVAC questions, 3 gate (first, last, phone 10+ digits, email; all required) POST /api/exit-calculator source `exit-calculator-hvac`, 4 value range + gaps + levers, then optional T28 personal readiness (score = business 0.5 + you 0.25 + family 0.25) and the Decision Lab CTA.
- `api/exit-calculator.js` now takes `lastName` (Levitate, sheet, team alert) and shows timeline/debt/need/net/wealth-gap rows only when present. Readiness answers given after the gate are NOT sent to the team (known gap).
- Tests: scratchpad test_hvac.py / test_others.py (Playwright, `channel='chrome'`, /api mocked; never submit to prod). Preview: decidedly-preview-nzz44fub1-mcretzman-9359s-projects.vercel.app.
- Merge only after Kestra APPROVED + Matt OK. Kestra packet (PDF + tracker rows) is the next step.

## Dec 29, 2026: calculator leads -> Wealthbox, homepage thumbnail (main c0ff5ec)
- RJ asked: exit calculator leads go to Wealthbox as a Lead, not Levitate. `api/_wealthbox.js` createLead(): Wealthbox API (api.crmworkspace.com/v1, header ACCESS_TOKEN = env WEALTHBOX_TOKEN, RJ's token), contact_type 'Lead', contact_source 'Other' (Wealthbox list has no 'Website'), tags Website Lead + Exit Calculator (+HVAC/Dental), calculator details as a NOTE (background_info is ignored on create). Dedupe: `?email=` search, existing contact gets a note. Bare retry if a field is rejected. 4s timeout per call. Runs LAST in api/exit-calculator.js (after sheet row, alerts, report) so Wealthbox can never cost the lead. Levitate removed from the calculator only (contact form, books, newsletter still use Levitate).
- Tested live vs Wealthbox with ZZTest contacts, all deleted (DELETE /v1/contacts/:id, GET then 404).
- Homepage: Google showed Aisha's headshot as the search thumbnail. Team group photo (images/team-group-formal.jpg) added atop the home team section; WebPage JSON-LD primaryImageOfPage + og/twitter image + org image point to it. Thumbnail refresh is on Google's schedule.
