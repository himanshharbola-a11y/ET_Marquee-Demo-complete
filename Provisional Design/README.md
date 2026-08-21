# Provisional Design — ET homepage → ET Marquee flow

A static prototype of the full journey, end to end, in ET's own theme:

**ET homepage → hamburger → ET Marquee (landing) → Marquee A-List → a name → the full article**,
plus the **Send us a name** nomination form off the landing page.

This is a `_PROVISIONAL` build per `CLAUDE.md` — a design prototype, not spec. Where it
disagrees with `Product Spec/Marquee_PRD_Dev_Handover.md`, the PRD wins.

## What's new here vs. what's reused

This folder is a copy of `ET_Marquee-Demo/` (ET's own vendored chrome — masthead, L1/L2
nav, hamburger side-menu, Faustina/Montserrat fonts, the A-List listing and its five full
articles) with three pieces added on top, because the source demo jumped straight from the
hamburger to the A-List with nothing in between, and had no nomination flow at all:

| Page | Status |
| --- | --- |
| `index.html` | **New.** A genuine ET homepage — ticker, lead story, secondary rail, a section grid — so the flow starts from an actual homepage, not straight from a listing page. Story content on it is explicitly labelled placeholder; only the header/nav chrome is ET's real markup. |
| `marquee/index.html` | **New.** The ET Marquee landing page — the missing step between the hamburger and the A-List. Same content and layout as `Marquee-Homepage-Site/index.html` (hero, four-list colonnade, three gates, the record, the letter, footer), recoloured into the ET palette: white ground, black type, ET red for accent, a soft pink as the secondary tint. No gold, no plum — that was the standalone dark treatment's palette, not this one. |
| `send-a-name/index.html` | **New.** The nomination form — six fields (nominee, business/city, which list, the story pitch, your relationship to them, your contact details), a "what happens next" sidebar, and a client-side confirmation panel on submit. **Frontend only**: the form has no `action`, makes no network request, and stores nothing — submitting it just swaps in a confirmation message via `assets/js/nominate.js`. Reached from the landing page's two "Send us a name" buttons and its footer link. |
| `a-list/`, `35-under-35/`, `matriarchs/`, `made-in-series/` | **Unchanged**, copied from `ET_Marquee-Demo/`. This is the "black and white" ET-styled listing page and the five full articles, exactly as already built. |

The only edits made to the copied files: the hamburger's **ET Marquee** item and the
masthead logo now route through `marquee/index.html` and `index.html` respectively,
instead of jumping straight to `a-list/index.html`. Nothing else in the vendored chrome
was touched.

## The flow

```
index.html                         ET homepage (new)
  → hamburger → "ET Marquee"
marquee/index.html                 ET Marquee landing — all four IPs (new)
  → "Marquee A-List" card                    → "Send us a name"
a-list/index.html                            send-a-name/index.html
  (the cut, five published names, reused)      (nomination form, new — frontend only)
  → a name
a-list/<person>/index.html         the full article, ET article template (reused)
```

`35-under-35/`, `matriarchs/` and `made-in-series/` are also reachable from the landing
page and the hamburger's L2 menu; each says plainly that nothing is published under it yet
(unchanged from the source demo).

## The nomination form

`send-a-name/index.html` is deliberately **frontend only**, per the standing rule that where
a name is actually sent, who reads it first, and what happens to the personal data in it are
decisions for `Product Spec/Marquee_Legal_Register.md`, not something to invent in a design
prototype:

- No `action`/`method` on the `<form>`, no `fetch`/`XHR` anywhere in `nominate.js`.
- Submitting it runs client-side validation only (native HTML5 `required`), then swaps the
  form for a confirmation panel that echoes the nominee's name back — nothing is sent
  anywhere and nothing typed into it is stored, including after a page refresh.
- The page says this about itself twice: once in a pink "Prototype — frontend only" sidebar
  box, and again in the confirmation panel's own text.
- Every class in `assets/css/nominate.css` is prefixed `mqnom-` — see the note below on why
  that matters.

## Colours

White / black / red / pink, in roughly ET's own proportions: mostly white and black, red
used sparingly for accents and CTAs, pink used more sparingly still as a tint on tags and
one badge. No new hues introduced.

## The colonnade's four frames

Only two of the four lists have anything real to show, so only two get a photographic
treatment — the other two stay honestly empty rather than faking content:

- **A-List**: a mosaic of the real, already-published honoree photos (`assets/img/`, the
  same five images `a-list/` already uses) — accurate, because these five people are
  genuinely on that list.
- **35 Under 35**: a designed numeral (`35`, outlined in red), not a photo. Nothing is
  published under this IP yet, so nothing here should look like it's showing a real person
  — reusing an A-List honoree's face for this card would have implied they're on a list
  they're not on, and we don't even know if they're under 35.
- **Matriarchs** and **Made In Series**: a plain rectangle with a dashed border and a
  "Coming soon" label, matching the placeholder language already used on the ET homepage
  mock. No gradient, no texture — nothing that could read as "this list has content."

## Margins, spacing, and why they broke

Every page originally shipped `<meta name="viewport" content="width=1280">`, inherited from
`ET_Marquee-Demo/`. That forces every browser to treat the page as exactly 1280px wide and
scale the whole thing to fit whatever window it's actually in — so in anything narrower
than ~1280px (an editor's embedded preview pane, a half-width window, an actual phone), the
page rendered as a shrunk, cramped desktop layout instead of reflowing. That tag is now
`width=device-width, initial-scale=1` on all twelve pages, which is what actually let the
responsive CSS underneath do its job.

On top of that, three real ET rules in `et.css` hard-code pixel widths regardless of screen
size — `header.header{width:1003px}`, `.header .logoPart{width:1260px}`, and
`.main_container{width:1003px}` (plus `.pageContent`, `.mq-crumb`, `.artImg` and a couple of
others at smaller fixed widths). `assets/css/marquee.css` now overrides these with
`width:100%; max-width:...px` versions, and below 700px wide collapses ET's ~20-item flat
mega-menu down to just the logo and hamburger (everything is still reachable through the
hamburger — nothing is hidden that isn't also one tap away). The three new pages' own
containers (`.et-home`, `.mqland`, `.mqnom`) got the same `max-width` treatment instead of a
fixed `width`.

Verified with a real CDP-driven mobile viewport (375px) and desktop (1280px) on all twelve
pages — zero elements overflow the viewport at either size. (Chrome's `--screenshot` CLI
flag turned out to render stale/incorrect output when combined with `--window-size` on this
setup — don't trust it for narrow-width checks; drive an actual page load through the
DevTools protocol instead, the way `Page.captureScreenshot` after `Emulation.setDeviceMetricsOverride`
was used here.)

## A note on the CSS class names

`assets/css/et.css` is a real, full-site vendored Economic Times stylesheet, not a small
mockup file — it already defines rules for a lot of short, generic class names. The first
version of `marquee/index.html` used names like `.ph`, `.meta`, `.kind`, `.sub`, `.k`,
`.mast`, `.et` and `.note`, and several of those collided with `et.css`'s own rules, which
broke the four-list colonnade (overlapping black bars, hidden text). The fix was to prefix
every class on every new page: `.eh-` on the homepage, `.mqland-` on the landing page,
`.mqnom-` on the nomination form. If you add markup to any of these three pages, keep using
its prefix rather than a bare class name — that's what keeps this build safe to render
next to ET's real chrome.

## Previewing

No build step, no dependencies.

```
python -m http.server 8000     # then open http://localhost:8000/
```

Or double-click `index.html` — every path in this build is relative, so it also renders
correctly straight off disk.

## Read this before it goes anywhere near public

Everything from `ET_Marquee-Demo`'s own README still applies unchanged: every page ships
`noindex, nofollow`; the five A-List articles are real ET text from August 2016 with
original bylines, reproduced under the same rationale (pre-ETPrime, chosen to avoid search
collision) and the same caveat (still duplicate content against ET's live URLs — a
canonical or a syndication note is needed before this is public); none of the five names
has cleared publication and Marquee's standing rule is that a person clears every name
that goes out; no outbound request to ET exists anywhere in this build.

What's new in this folder carries the same discipline: the ET homepage's story content is
explicitly placeholder (`[Placeholder headline]`, a "mock ticker" label), and the nomination
form says plainly, twice, that it is frontend-only and collects nothing, rather than
pretending to.

## Provenance

Chrome, fonts and the five articles: `ET_Marquee-Demo/` (Economic Times markup/styles,
vendored; article text and bylines belong to The Economic Times). Landing-page content and
layout: `Marquee-Homepage-Site/index.html`, whose own `send-a-name/` page (also frontend
only, also collecting nothing) was the model for this build's nomination form. Recolouring
and the three new pages are this session's work.
