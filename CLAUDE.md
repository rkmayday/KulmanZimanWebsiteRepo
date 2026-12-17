# Working on this repo

- **Read MEMORY.md first, fully.** It is the handbook: Ziman Sites, Ryder, the brand, his design standards, the demos,
  the clients, the ship process and how he wants to work, so a new session can pick up where the last one left off.
  Update it (and push) whenever something important changes, and fully at the end of each month (Ryder starts a new
  chat about once a month). The full old dated log is docs/memory-archive.md (not read by default).
- **No helper agents or multi-agent workflows unless Ryder asks** (they burned most of the usage). Do the work
  directly; keep checks and screenshots lean.

- **Always back up to GitHub.** After every meaningful change, commit and push to the
  KulmanZimanWebsiteRepo GitHub repository. Never leave work only in a local or cloud checkout.
- Build with `python3 build.py --theme mono --out <dir>` (default output `dist-mono/`; plain `python3 build.py` is the old
  royal theme). Build output is not committed.
- Respect `prefers-reduced-motion` and touch devices for anything animated we add (assets/motion.js and everywhere else).
- Sample (demo) openings: one scroll to play, then the scroll glides to a stop right after the animation,
  when the headline is fully in: set `data-stop` on the `.stage` to that point on the timeline (smooth.js stops there).
  Ziman Sites' own pages have no scroll stop.
- Don't add testimonials, client logos or stats that aren't real.
- Client copies on the Portfolio "Our clients" section (static/work/<client>.html, made by a clients/make-*.py script):
  before adding one, compress it as much as possible without a visible change: every photo resized to the size it
  shows at (about 900 px wide) and compressed, only the best few photos per project, the Google Sheet switched off
  (frozen as built), kept out of search (noindex). Target: under 0.5 MB per client site. (Dec 1: Ryder listed all six, the unfinished ones marked "In progress".) Normally only list a client once the
  deal is complete (paid and handed over); until then their copies and logos wait in clients/portfolio-ready/
  (`python3 clients/make-portfolio-clients.py` prepares them, `... publish <slug>` lists one).
- Every client website we build carries the backlink "Built by Ryder Ziman, Ziman Sites" (Ryder Ziman links to
  https://zimansites.com/ryderziman, Ziman Sites to https://zimansites.com). Use `add_credit()` from clients/credit.py
  on any client page or handoff before writing it; build.py already adds it to /preview/* and /work/* pages.
  It is one small, faint line inside the site's own footer, on the left (under the email when there is one), never a full-width bar. It only ever goes in a footer: sites
  without one (Made Construction, Made Properties, Jason Cutaiar) get no credit.
  Exceptions: Sports Culture (handed over before this rule) and LAMENEE (the client asked for no credit; its pages carry
  `<meta name="zs-credit" content="off">`).
- **Scrolltide rule (Ryder, Dec 3, non-negotiable, every client ever):** before building or redoing any client site or landing
  page, go through scrolltide.co and use what's there (or build the same kind of effect ourselves) to make the site better.
  Scrolltide is a paid template library: unless Ryder has a license, rebuild the effects ourselves instead of copying their code.
- **No instant pops, ever (Ryder, Dec 11, every site we build):** "There should be no point ever on any site we build this
  ever happens. It should have a tiny little effect ALWAYS." Anything that changes state while scrolling or hovering
  (a class flips, a colour or fill switches, a step lights up) gets at least a short transition (about .25-.5s). Gradients
  can't be transitioned: put them on a pseudo-element and fade its opacity.
- **Even outlines, centred symbols (Ryder, Dec 11, every site, checked BEFORE anything is sent to him):** "pill outlines are not
  even. MAKE SURE THIS APPLIES NO WHERE ON THE SITE. SAME WITH THE CIRCLES THAT HAVE SYMBOLS THAT ARENT CENTERED. BEFORE SENDING
  A PAGE TO ME, RUN THOSE 2 CHECKS FIRST." Rings on pills and circles are never an inset box-shadow (`inset 0 0 0 Npx`, it
  lands between pixels on 1x / 1.25x screens) and never a fractional border: use `outline: 1px solid C; outline-offset: -1px`
  (or 2px), which the browser snaps to whole pixels and which does not change the layout; transition `outline-color`, not
  `box-shadow`. Symbols in circles are drawn (SVG or CSS bars), never typed characters, and sit dead centre. Run
  `python3 tools/ui-check/serve.py <build-dir> <port>` then `node tools/ui-check/check.js http://localhost:<port> <page> ...`
  on every page before sending it; it must say ALL CLEAR.
- **Branded link previews + favicons (Ryder, Dec 17, every client site):** "all sites should have branded link previews and
  favicons of the clients company." Every client site we hand over or put live gets: a favicon of THEIR logo (favicon.ico
  48x48 + icon.svg + apple-touch-icon 180, linked in every page head; this is also the logo Google shows beside the result),
  and a branded share card (1200x630 og:image in their look + og:title/description/url + twitter:card summary_large_image) on
  every page. Check it before sending any handoff. Done: Sports Culture, LAMENEE (Dec 17). HD (develophd.com) has a favicon but
  no link preview yet.
