# First full content pass

The landing-page account below records the October 29 initial pass. The current
four-route extension and its validation are recorded at the end of this file.

Implemented from Andrew's approved content plan on October 29, 2026.
This is one complete landing-page draft for client review. The rendered copy
is maintained in `src/app/page.tsx`.

| Section | Heading | Destination / action |
| --- | --- | --- |
| Opening | Insurance as Hope. | My approach → #outlook |
| My approach | A conversation comes first. | #outlook |
| About me | I'm Ted. | #about-me |
| My work | People, businesses, and what comes next. | #my-work |
| Connections | Good relationships create possibilities. | #connections; Let's connect → #contact |
| Let's connect | I'd be glad to hear from you. | #contact; email first, phone secondary |
| Footer | Ted Leung | Affiliation, email, phone, copyright; wordmark → #top |

Use first-person prose and the shared uppercase eyebrow with a gold marker.
Keep the existing hero/outlook photographs and fan placement. The new My work
section contains three audience entries: individuals and families, business
owners, and contractors. Connections has its own section rather than being
folded into contact.

Navigation and contact values are shared in `src/app/site-content.ts`. The
mobile menu has five working section links; it closes and transfers focus
after the page scroll lock is released. Preserve #outlook for existing links.
Native mailto/tel links are used; there is no form, booking service, or backend.

The preview remains noindex/nofollow. The role and contact values come from
Ted's supplied correspondence; personal statements and audience descriptions
are proposed wording for his review. No invented career dates, services,
testimonials, outcomes, networking affiliations, or credentials are included.
Keep detailed source material and review questions in private Notion or the
ignored `.local/` folder. Client copy approval and production launch remain
separate steps.

## Verification

WSL lint, type checking, production build, and `git diff --check` passed.
Visually reviewed the full page at 1440 × 900 desktop, 768 × 1024 tablet,
390 × 844 mobile, and 320 × 740 narrow mobile, plus the menu at 844 × 390
landscape. Checked all five menu destinations, hash and keyboard focus transfer,
focus wrapping, Escape, scroll restoration, desktop resize cleanup, reduced
motion, and contact hrefs without sending mail or initiating a call. The
browser returned no warnings/errors. Captures are in `.local/review/full-pass-*`.

## Four supporting pages — October 29, 2026

Andrew confirmed four supporting pages, combining About me and My approach.
The homepage remains an overview; its approved composition and #outlook,
#about-me, #my-work, #connections, and #contact anchors remain intact.
Current rendered copy lives in `src/app/page.tsx` for the homepage and
`src/app/supporting-pages.tsx` for the supporting pages. Shared route navigation
and contact values remain in `src/app/site-content.ts`.

| Route | Heading | Content |
| --- | --- | --- |
| /about-me | I’m Ted. Let’s start there. | Confirmed identity, seated portrait, conversation-first approach at #my-approach |
| /my-work | Your priorities. Our starting point. | Individuals/families, business owners, contractors; practical conversation questions |
| /connections | Good relationships. New possibilities. | Group photo, exchanging ideas, introductions, exploring collaboration |
| /contact | I’d be glad to hear from you. | Email first, phone secondary, native mailto/tel, existing quiet filigree |

The shared desktop navigation is a simple row of four route links. The mobile
menu retains its full-screen serif composition, animated icon, contact footer,
Escape, focus wrapping, and scroll-unlock behavior while navigating between
routes. Current pages are identified with aria-current. Wordmarks, including
the footer, return to /. About and My work use native in-page anchors so
keyboard activation transfers focus to their section targets.

This is a first copy draft for Ted’s review. No invented products, credentials,
career timeline, testimonials, or other people’s identities are asserted.
The preview remains noindex/nofollow; client approval and production launch
are separate steps. No form, booking service, analytics, or backend was added.

### Supporting-page verification

The initial four-route candidate passed WSL lint, type checking, and production
build. Final bounded repairs removed the divider before the CTA, corrected
native anchor focus, and added the documented Next route scroll-handling
attribute; focused lint and full type checking passed afterward. The production
build was not rerun after those final repairs.

Root reviewed the rendered candidate at 1440 × 900, 768 × 1024, 390 × 844, and
320 × 740 across the new pages. Checked imagery, typography, contact clearances,
overflow, native anchor focus, menu focus wrapping, Escape and focus return,
cross-route unlock, Back, reduced motion, inherited metadata, and Email me
focus. Final browser warnings/errors were empty. Back returned to
/my-work#contractors with menu closed/body unlocked; prior contractor scroll
position restoration was not specifically established. Review captures are
`.local/review/supporting-*-final.png`. Final public-preview smoke acceptance passed: desktop route navigation, mobile
menu cross-route unlock, home return, unchanged homepage composition, and hero
anchor keyboard focus; browser warnings/errors remained empty.
## Copy review and contact refinement — October 30, 2026

Andrew explicitly approved applying the copy cleanup as well as improving the
contact/footer experience. The homepage hero and “Insurance as Hope” approach
remain intact. About, audience and Connections summaries now use more direct
first-person language, with More about me and Explore my work contextual links.
The supporting About, My work and Connections copy removes redundant abstract
phrases while retaining confirmed identity, practical questions and existing
roles/contact values. The home coffee-photo alt describes two people without
asserting they are colleagues. No products, credentials, geography, outcomes,
career history or other affiliations were invented.

Current copy remains in `src/app/page.tsx` and `src/app/supporting-pages.tsx`.
The shared invitation/footer/contact details are in `src/app/site-sections.tsx`.
CTA copy is “Have an insurance question or an introduction in mind? Email or
call me.” The contact page now has its own light editorial introduction,
“Let’s get in touch,” direct actions, a brief helper and existing portrait.
It has no repeated closing CTA. A shared labeled Email/Phone pair stays in two
columns through narrow mobile; native contact values remain unchanged.

The shared footer now provides identity/affiliation, four route links, paired
contacts and copyright. Header/mobile menu behavior, home anchors, photography,
work-card icon geometry and the accepted three-fragment CTA motif are retained.
About/Work/Contact descriptions were made more specific; route titles and
preview noindex/nofollow remain accurate and distinct.

### Review evidence and launch follow-ups

Source review and root rendered acceptance passed for final candidate
b126eff56075c991f97002aaf61cdd3b682499d4. Reviewed 1440 × 900 desktop,
768 × 1024 tablet and 390 × 844 mobile across all routes/relevant updated
sections; 320 px contact/CTA details/footer pairs fit without overflow, with
15 px mobile values, 44 px targets and full-opacity labels. Final homepage card
copy wraps well and original hero/icon treatment remains intact. Contextual and
footer links, Back, mobile-menu focus/Escape/navigation, in-page target focus
without section outlines and Email me focus passed. Captures are in
`.local/review/site-review-*.png`; the narrow CTA crop does not show the entire
CTA because its top was clipped, while other mobile captures show the full CTA.

Full WSL lint, type checking and production build passed on the settled copy/UI
candidate 65a06ca. Subsequent label contrast, contact-column sizing and final
home card text edits passed focused lint/diff checks; no final build rerun is
claimed. Five routes returned 200 with unique H1/title/description, inherited
preview robots, valid internal links/anchors and no duplicate IDs. Favicon,
robots.txt and sitemap.xml return 404 as documented deferred launch/presentation
items. Canonical domain, indexing/robots/sitemap launch policy, structured data
and social preview assets remain separate decisions; no production-domain or
service assumptions were added. Next Image retains reserved dimensions/sizes;
no field Core Web Vitals or performance score is claimed.

Exact reviewed app files integrated locally with before/after hash guards.
Public-preview browser smoke acceptance passed on the final integrated source.
This remains draft client copy, not a production launch.
Loading-performance note for this review: a development LCP warning named the
below-fold conversation photo after anchor/Back/deep-page inspection. The hero
already preloads; no eager-loading change was made to the below-fold photo.
No JavaScript errors were reported, but browser warnings are not globally empty.
Production loading performance and field Core Web Vitals remain unmeasured.

## November 17 correspondence update — November 23, 2026

Implemented the approved content update across the existing five routes.
Principal Partner & Owner leads the identity, with Life & Wealth Division
secondary. The first-person biography includes Ted's practical approach,
air-fryer comparison, BC outdoors and community interests. About now includes
BA · CAIB, the Group 7 origin/mission/vision and seven pillars, and the two
supplied licence identifiers. Professionals remain within the existing
individuals-and-families audience. Shared footer affiliation and affected
page descriptions were updated. The established design, photographs, audience
icons, contact destinations and preview noindex/nofollow are retained.

### Original artwork still required

The connected mail tool exposed attachment metadata but could not retrieve
the files, and originals were not present locally. The two G7 files and nine
insurer attachments have been requested. No replacement or guessed artwork
has been added. `Group7Mark` and `InsuranceCompanies` are prepared but render
nothing until their original public assets are available; the insurer section
requires all nine marks. Consequently, the G7 logo placements and insurer
gallery, including its #insurance-companies anchor, are not yet part of the
rendered preview and have not passed visual acceptance.

Next: inspect the originals, verify the full identity in Family.webp, prepare
public logo assets, populate shared content in attachment order, and review
optical sizing, colours, proportions and accessibility across the agreed
viewports. Keep private source correspondence outside tracked files.

### Validation of the content preview

Project tooling ran in WSL after verifying process.platform was linux. Full
lint, type checking and production build passed. The final nonbreaking-space
copy adjustment passed focused lint and another production build, including
TypeScript validation. `git diff --check` passed.

Visually inspected all five routes at 1440 × 900, 768 × 1024 and 390 × 844.
Also reviewed credentials and contact details at 320 × 740. Text, photography,
heading hierarchy and licence numbers fit without horizontal overflow. Lazy
audience icons loaded when their section entered view. All five routes retain
one H1, valid rendered local anchors and noindex/nofollow.

Checked desktop navigation/current-page state, mobile menu opening and button
closing, Escape/focus return, keyboard focus and wrapping, cross-route scroll
unlock, the homepage approach anchor, all audience anchors and About anchors.
Verified the Group 7 link opens its company website, and inspected mailto/tel
destinations without contacting anyone. Ownership, qualifications, licence
numbers, biography details, pillars and audience wording were cross-checked
against the correspondence; the nine logo identities remain unverified.
No local application warnings/errors were observed; errors from the external
Group 7 site's Moment script appeared only while checking that destination.

Captures and browser audit are in the ignored `.local/review/nov17-update/`
folder. The reviewed production build runs locally on port 3107. No production
deployment or hosting change was made. The logo portion remains incomplete
pending the originals and its own rendered review.

### Company-name section follow-up — November 23, 2026

Andrew approved showing the identifiable insurer names while original artwork
is pending. The My work section now renders below the audience cards and before
the contact panel, with the approved heading/introduction and the working
#insurance-companies anchor. It lists Optimum, Peace Hills, Wawanesa, Aviva,
Gore, Intact, Economical and ICBC Autoplan in attachment order. Family.webp
remains omitted until its full company identity can be verified. No placeholder
logos or individual insurer links were added.

This supersedes the initial hidden-section behaviour above: readable company
names are now available independently of the artwork. The text list uses three
columns on desktop/tablet and two on mobile; the existing nine-logo rendering
path remains prepared for the original assets. G7 artwork is still pending.

Full WSL lint, type checking and production build passed. Visually reviewed
the new section at 1440 × 900, 768 × 1024, 390 × 844 and 320 × 740, including
its relationship to the preceding card and following contact panel. Names and
headings remain readable with no horizontal overflow. The section anchor
transfers focus, preview noindex/nofollow remains intact, and browser warnings
and errors were empty. Captures are in
`.local/review/nov17-update/company-names/`. No deployment was performed.

### Original logo integration — November 23, 2026

All eleven matching attachments were found in Downloads and visually inspected.
Family.webp identifies Family Insurance. The supplied horizontal G7 Signature
artwork is now linked in the homepage identity, About affiliation section and
shared footer. The separate large G7 symbol was inspected but is not needed in
these placements. Ted's navigation wordmark is unchanged.

My work now displays all nine supplied insurer marks in attachment order:
Optimum West Insurance Company Inc., Peace Hills Insurance, Wawanesa Insurance,
Aviva, Family Insurance, Gore Mutual, Intact, Economical Insurance and ICBC
Autoplan. This replaces the interim company-name list. The static grid has three
columns on desktop/tablet and two on mobile, with the ninth mark left-aligned.
Images have company-name alt text, contained proportions and no individual
insurer links or animation.

Prepared public assets are in `public/images/logos/`. Preparation only cropped
excess margins from supplied pixels; no artwork was redrawn or recoloured.
Uncropped sources were copied unchanged. Source files and preparation/review
scripts remain outside tracked files. The Optimum and Gore images have baked-in
checkerboard backgrounds, retained as supplied; cleaner original artwork would
resolve this remaining source-quality limitation. No logo files remain missing.

Reviewed the new placements and shared footer across all five routes at
1440 × 900, 768 × 1024 and 390 × 844, plus the complete insurer grid and footer
at 320 × 740. All nine images load, retain proportions, and stay within the
viewport. Verified final-item alignment, the G7 logo destination, keyboard
focus, mobile-menu Escape/focus return, cross-route navigation and the Group 7
anchor. Contact destinations and preview noindex/nofollow remain unchanged.

Full WSL lint, type checking and production build passed. An unused variable
warning in an ignored inspection helper was corrected and passed focused lint.
Final production browser warnings/errors were empty. Review captures and audit
are in `.local/review/nov17-update/original-logos/`; `logos-preview.jpg` is a crop
of the rendered production page. The production build remains a local preview
on port 3107, with no hosting or deployment changes.

## Higher-quality monochrome insurer logos - November 23, 2026

Replaced all nine insurer image files with cleaner artwork and applied the
user-requested black-and-white treatment to the insurer grid. Eight files are
SVGs; Peace Hills uses a larger 450px original raster logo. Gore's SVG preserves
the source's embedded gradient masks. Both baked-in checkerboard backgrounds
are gone. See `docs/logo-sources.md` for exact source URLs and preparation notes.

Company order, alt text, equal light surfaces, three/two-column layout and the
left-aligned final mobile item are retained. Narrow-screen card padding is 8px
below 381px to leave more room for the marks. G7 placements and site copy are
unchanged. Superseded prepared email images are kept in ignored `.local/`.

Visually inspected the grid at 1440 x 900, 768 x 1024, 390 x 844 and 320 x 740.
All nine images load with contained proportions, grayscale styling and no
horizontal overflow. Verified mobile-menu opening and Escape/focus return,
the section anchor, accessible names, absence of individual insurer links,
and preview noindex/nofollow. The production desktop and final 320px adjustment
were rechecked after building. Browser console warnings/errors were empty.

WSL lint, type checking and production build all passed; `git diff --check`
passed. Review images and DOM observations are saved under
`.local/review/monochrome-logos/`. The reviewed production build runs locally
on port 3107. No deployment or hosting changes were made.

## Transparent logo grid - November 26, 2026

Removed the insurer tiles' white backgrounds and visible borders, preserving
their existing spacing. Set the nine grayscale logos to 80% opacity.
The WSL production build and `git diff --check` passed, and the generated CSS
contains the transparent background and 0.8 opacity rules. Preview runs locally
on port 3107.

Visual verification is pending: browser inventory and a direct preview request
both returned "Local browser use is disabled in Work settings." Browser access
was requested from the user. No new visual-review claim or screenshot is made.

## Clickable insurer logos - December 1, 2026

At the user's request, all nine insurer logos now link to their respective
official websites in new tabs. Each anchor has `target="_blank"`,
`rel="noopener noreferrer"`, and a company-specific accessible name and tooltip
that announce the new tab. The full existing tile area is clickable, with a
subtle hover border and a visible keyboard-focus outline. The transparent
background, grayscale artwork, 80% opacity, order and responsive spacing remain.
Destinations and the Economical-to-Definity redirect are documented in
`docs/logo-sources.md`. G7 links retain their existing behavior.

WSL lint, type checking, production build and `git diff --check` passed. The
production preview service was restarted without restarting its tunnel. The
public My work page returned HTTP 200; its generated HTML contains all nine
expected HTTPS links, new-tab targets, protective rel attributes, image elements
and accessible labels. The served CSS contains the hover/focus rules and 80%
opacity, and preview noindex/nofollow is retained. Both WSL preview services are
active. The link audit is saved in ignored `.local/insurer-links-check.json`.

Desktop, tablet and mobile visual review, hover/focus interaction and actual
new-tab click checks remain pending: opening the preview in the browser tool
returned "Local browser use is disabled in Work settings." HTML and CSS checks
do not replace that visual and interaction review; no new screenshots are claimed.

## Focused narrative copy pass - December 1, 2026

The user approved implementing the proposed copy after preserving the current
site on a holding branch. `holding/pre-copy-pass` records the full prior site at
`90dbf0e`, including ownership, credentials, G7 content, prepared insurer artwork,
transparent 80% monochrome styling and new-tab insurer links. That branch is
backed up on origin. The copy update is on `main`.

The homepage now moves from the introduction to audiences, approach, Ted's
biography, networking and contact. Its hero explains the practical offer and
links to #my-work. Existing #outlook, #about-me, #my-work, #connections and
#contact destinations remain. The networking teaser leads to /connections.

My work now explains the relevance of insurance to each audience before one
starting question and a specific contact invitation. Its introduction uses the
approved broad positioning across individuals, families, professionals, business
owners and contractors. The insurer introduction connects Group 7 relationships
to the options visitors can discuss. Life & Wealth Division remains a secondary
professional affiliation, without narrowing the page's service wording.

Home and My work have their proposed closing invitations. The shared contact
component accepts page-specific wording while retaining the existing About and
Connections invitations and all direct contact destinations. About retains the
air-fryer comparison and removes the additional financial-strategy joke.
Photography, credentials, company pillars, logo assets, nine insurer links and
their styling are preserved. My work metadata matches the new copy.

WSL lint, type checking and production build passed; `git diff --check` passed.
The existing preview service was restarted on port 3107 without changing the
tunnel. All five public routes returned HTTP 200. Response-HTML checks verified
the homepage section order, new headings and copy, one H1 per page, unique IDs,
valid local anchor targets, three audience prompts, nine insurer new-tab links,
exact licence identifiers and preview noindex/nofollow. The read-only HTTP
audit is saved in ignored `.local/copy-pass-http-check.json`.

Visual acceptance is still pending. Opening the preview through the browser
tool returned "Local browser use is disabled in Work settings." Desktop,
tablet and mobile composition, text wrapping, hover/focus states, navigation
and actual new-tab interactions have not been rechecked for this copy pass.
No new visual verification or screenshots are claimed.

## Narrative refinement after visual review - December 1, 2026

The user approved a smaller revision after the rendered comparison with
`holding/pre-copy-pass` showed that the expanded copy delayed useful content.
The homepage again follows introduction, approach, About, audiences, Connections,
and contact. Its original supporting line and #outlook button are restored.
Two approach paragraphs retain protecting what matters, avoiding unnecessary
coverage, plain-English explanations, honest advice, and no pressure.

Home summaries and audience cards are shorter. Connections still links to its
own page, and the home contact panel keeps “Let’s start with your question.”
My work returns to “Who I work with.” with one introductory paragraph and one
paragraph plus a practical question per audience. Professionals remain explicit
in the introduction and individual-client copy. The page title matches its H1.
The shorter contact invitations keep all existing email and telephone paths.

Photography, typography, colours, icon geometry, G7 content, credentials, insurer
assets, new-tab insurer links, and preview noindex/nofollow are retained. No new
services or specialisms are asserted. The holding branch remains unchanged.

Full WSL lint passed, followed by focused lint, full type checking, and a
production build. `git diff --check` passed. The existing preview service was
restarted with the reviewed build; the tunnel URL was retained. All five public
routes returned HTTP 200 with one H1 and preview noindex/nofollow.

Visually reviewed Home and My work at 1440 × 900, 768 × 1024, 390 × 844, and
320 × 740. Checked full-page composition, copy wrapping, photography, all nine
loaded insurer marks, contact details, and horizontal overflow. The desktop
home hero returns to its holding-version height; the first My work audience
card starts near 603 px on mobile, down from 886 px in the expanded version.
The #outlook and audience anchors transfer focus, Connections and desktop
navigation reach the intended routes, and the mobile menu closes on Escape
and route selection with visible keyboard focus. Email/phone destinations and
nine new-tab insurer targets are retained. Browser warnings/errors were empty.
Review captures are in ignored `.local/review/refinement-2026-12-01/`.
