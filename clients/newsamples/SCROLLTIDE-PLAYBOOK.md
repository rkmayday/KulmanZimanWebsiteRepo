# Scrolltide playbook (research Dec 9, 2026)

Reference for the 12 new one-page demos. Read `BRIEF.md` first: its rules win over anything here. We have NO
Scrolltide license: everything below is a description of what their demos LOOK and MOVE like, written so we can
rebuild the ideas in our own code. Never copy their prompts, code or assets.

## 0. What Scrolltide is, and how this was researched

- scrolltide.co (redirects to www.scrolltide.co) sells AI prompts, not code: each "template" is a long prompt you
  paste into Claude/Cursor/v0, plus a ~10-18 s preview video. $299 lifetime. Their own site: dark navy, Bricolage
  Grotesque headings, Inter body, Space Mono microtype, gradient hero "Ship websites that move like the tide."
- Library size at the time of research (from their data, not guessed):
  - **182 templates** (8 free): "Landing Page", "Hero Section", "3D Website".
  - **140 components** (Button, 3D, Navigation, Card, Text, Input, Loader, Background).
  - **31 sections** (mostly footers and CTAs), **23 UI** (dashboards), **177 shaders** (background presets).
- There are no live demos to open: template pages only show the preview video, tags and a locked prompt. So I
  downloaded every preview video (182 templates + 140 components + 31 sections + 23 UI = 376 videos, plus their
  homepage via Playwright) and cut each into 4-8 evenly spaced frames, then looked at every contact sheet.
  **Viewed: all 182 templates, all 140 components, all 31 sections, all 23 UI.** Shaders: read all 177 names and
  descriptions (they are colourways of ~15 shader families), not viewed one by one.
- Stack tags on their pages: React + Vite (sometimes Next.js), three.js / raw WebGL2, GSAP-free canvas image
  sequences, "no animation library" is advertised as a feature on a few (Ora).

**Big picture.** The library has three tiers:
1. **The new flagship tier (~60 templates, Koma to Vesper in their order):** concept-led brand worlds. One product
   metaphor carried through the whole page (ice cream as weather forecast, burger built layer by layer with a
   kitchen ticket, perfume as a dive under water). Huge typography interacting with a subject, chapter-based
   pinned stages, colour-world switches, built-in configurators and carts. This is what we must beat.
2. **The middle tier (~50):** one strong mechanic each: scroll-scrubbed film (240-frame canvas), play-once video that
   freezes, cursor-driven character head turns, WebGL pond/water, particle morphs.
3. **The old tier (~70 "Hero Section"s like Aurora, Moon, Harbor):** a looping AI video background + centered SaaS
   headline with one italic word + 2 pill buttons + fake logo strip. Generic; easy to beat.

---

## 1. Template catalogue (all 182)

Format: **NAME** (type, industry) - Hero - Mechanics - Type/palette - Why it feels premium.
Notation: "pinned stage" = section taller than the screen with a `position:sticky` 100vh inner that animates
with scroll progress; "scrubbed" = progress maps directly to animation time; "cut-out" = subject photo with
transparent background layered over type.

### 1A. Flagship landing pages and 3D sites

1. **KOMA** (landing, anime character fashion shop) - Hero: six full-body models lined up on cream, a huge faint ghost
   wordmark behind them, two pill CTAs. - Mechanics: click a model and it walks onto a lacquer turntable (perspective
   ellipse floor); others ghost out behind; giant black condensed name (KAKI / AKANE / GIN) swaps bottom-left; round
   avatar rail on the right; "drag to turn". A tap floods the model's colour world out as an expanding circle, then a
   product view: name huge left, model centre, a stack of white "shop the look" cards right, slide-in bag drawer.
   - Type: heavy condensed grotesk + mono microtype labels (EP.01 / 06). Palette: cream, then one pastel per character.
   - Premium because: one strong stage, a consistent numbering system, real commerce in the hero.
2. **ETOFFE** (landing, fashion house) - Hero: full-bleed photographed "material rooms" (smoke, lacquer red with gold
   rods, saffron silk drapes, moss, pool tile), a model walking in the centre, and a GIANT extruded serif word
   (SMOKE / SILK / MOSS / TIDE) BEHIND the model: the model overlaps the letters. - Mechanics: depth sandwich
   (photo, word, cut-out model); set counter 02/09 and swatch dots bottom-right; transition = a translucent glass
   pane sliding across with motion blur; later a beige gallery "Nine rooms, nine materials" with doorways showing each
   room; a horizontal lineup of all nine looks trucks past on scroll. - Type: high-contrast serif caps + italic serif
   set names. - Premium: real-looking photography + type depth layering + materials as colour worlds.
3. **VINTERLYS** (landing, chocolatier) - Hero: flat colour with a ring "drag" control and 01/06 counter; chocolate
   pours as a liquid wave whose curvy edge sweeps across the screen as the wipe. - Mechanics: liquid wipe between six
   bars; cut bars floating on navy with leader-line callouts to ingredients; tray builder (8 cavities) with step tabs
   Size/Fill/Wrap/Note and live price; product grid of foil-wrapped bars; finale: giant gold serif VINTERLYS over an
   aurora sky. - Type: elegant serif + small caps. Palette changes per bar (rose, cocoa, lilac, navy, forest).
4. **COLDFRONT** (landing, ice cream "every flavour is a forecast") - Hero: a cone in the centre with its ingredients
   exploding around it (honeycomb, passionfruit, coconut), a huge pale flavour word behind (GOLDEN HOUR / SUN BREAK /
   WHITEOUT), a heavy condensed headline left ("LATE LIGHT, SLOW GOLD."), a temperature badge (-11 deg) and a vertical
   forecast list right. - Mechanics: full background colour swaps per flavour (caramel, yellow, white); melting
   liquid wipes; a milk splash crown; a big circle reveal; six cones hanging in a row; "SIX FORECASTS." finale with
   syrup drips along the bottom. - Type: heavy condensed sans caps in navy/indigo. - Premium: concept copy (weather
   language for flavours) + bold colour blocking.
5. **TABIJI** (landing, Japanese tasting counter) - Hero: giant white heavy grotesk word (WAGYU / RAMEN / UNAGI)
   BEHIND dishes on a turning lacquer track, foreground ingredients blurred (depth of field), small vertical kanji.
   - Mechanics: dish carousel on an ellipse; brush-stroke world changes; "TWELVE HOURS IN EVERY BOWL." with a gold
   highlighted word; stacked paper menu tags dropping in; a parallax push into a dark wood counter with a lit maple;
   "SIX REGIONS. ONE TABLE." with a gold route line drawn across a table. - Palette: red, cream, burgundy, black, gold.
6. **ENVOI** (landing, florist) - Hero: petals swirl into a spiral on cream around an italic serif logo, then a dark
   green scene "SAY IT BEFORE THE petals fall" (serif caps + coral italic script line) with a bouquet in the centre,
   a postmark stamp in the corner, numbered 01/06. - Mechanics: camera dives through the flower; each bouquet is
   blown away by a petal storm (huge blurred petals filling the screen) into the next colour world (navy hydrangea,
   sage anemone); finale lineup. - Premium: storytelling (each bouquet is a letter) + colour worlds.
7. **HEEL & CROWN** (landing, smash burger) - Hero: cream, a giant condensed black word split around the ingredient
   (BRI[bun]CHE). - Mechanics (best food idea in the library): scroll builds the burger layer by layer; each layer has
   its own split word (GRID|DLED, ICE|BERG, HEIR|LOOM, SMASH|ED on black, MOL|TEN, D|NE); the word halves slide apart
   to make room for the ingredient photo; a millimetre height rail on the left stacks chips (13 mm to 67 mm); a
   kitchen-ticket card bottom-right adds line items and a running total ($0.00 to $16.50) and ends with a DONE stamp
   and barcode; background tint changes per layer. - Type: heavy condensed grotesk + mono receipt type.
8. **GRANA** (landing, revenue-share agency) - Hero: an oil-painting world (giant pomegranate on a plinth, robed
   figures), small serif headline "Grana makes you grand." and a dark pill. - Mechanics: one camera journey through
   moving classical paintings; each scene dissolves into coarse halftone dots and repaints as the next; a rainbow lens
   ring; a constellation drawn as star points and lines; wordmark in a cloud at the end; hairline crosshair marks in
   the corners. - Premium: one metaphor held for the whole page.
9. **ODALINE** (hero, runway lookbook) - Hero: warm grey studio, models in a receding diagonal queue: front one sharp
   and large, rear ones smaller, fainter and blurrier; left white rail of product cards; "LOOK 05" + italic serif look
   name bottom-right. - Mechanics: drag/scroll advances the queue: front model exits left with motion blur, next one
   scales up and sharpens; product rail scrolls in lockstep. - Premium: calm, editorial, real commerce.
10. **STERNA** (3D site, airline) - Hero: plane top-down over clouds with a cutaway cabin. - Mechanics: camera dives
    into a seat map, a boarding pass card (LIS to HND, seat 12A, barcode) that upsells, walk through a suite and lounge,
    segmented pill tab bar (Main cabin / Premium / Private suites / The Loft). Built from modelled 3D (not allowed for us).
11. **BIDE** (hero, focus timer) - Top-down koi pond with lily pads and a jetty; koi follow the cursor; white serif
    "Cast one line. Let the hour come to you." with italic second half; one white pill. Ambient, one screen.
12. **APRICITY** (hero, sparkling drinks) - An ultra-condensed display word fills the width (MIMOSA / LAVANDE /
    TILLEUL / PENSEE) with a clear glass bottle lying across it; letters show through the glass. - Mechanics: four
    flavours; colour pairs swap (plum/butter, butter/indigo, lilac/black); the change is a BOWED wipe (curved edge)
    sweeping across, and the outgoing word ripples like liquid; gold seal badge "No 02"; numbered tabs + arrows.
    - Premium: two-colour posters, type as the main image.
13. **ETALE** (3D site, perfume) - Caustic blue water, scallop shell, serif "The hush between tides." - Shell opens to
    a crystal flacon, camera dives under the surface (god rays, "Below, only blue."), depth readout "12.9 m"
    bottom-left, ends on a frosted product card with sizes and Add to bag.
14. **SWAYLINE** (hero, 8 businesses) - Flat two-colour split screen; the dividing diagonal is the string of a hanging
    object swinging like a pendulum, and the line WIPES the question into the answer ("Ceiling still bare?" to the lamp
    brand; "HIT" to "PUNCHED"). Each business has its own fonts and pastel pair; pill tabs top centre switch business.
15. **EMBER & CRUMB** (landing, s'mores bakehouse) - Hero: cream, big serif "Start with the crumb." with a burnt-orange
    italic word, cookie macro right, two pills. - Mechanics: pinned panels stack the product: cookie, chocolate tile on
    dark ("Dark, on purpose."), marshmallow on a terracotta arch plinth ("Kissed by the flame."), lid ("Stacked with
    intent."), melt with a live temperature (62 C), served on a plate ("Gone in four bites.") with a rotating circular
    stamp. Mono "02 / 06 LAYER 02 CHOCOLATE" counter; arrows swap variants; "Order this stack $7".
16. **HANDFAST** (hero, fintech) - Off-white, centred "Shake hands. The rest settles itself." (italic serif word), two
    green dot-matrix hands reaching in from the edges toward the pill button. Press: hands dissolve fingertip-first into
    dots that stream into the button, which fills green ("Settled"), ripples cross a faint dot grid, then it all reverses.
17. **GOLDIE** (hero, bottled milk) - Saturated yellow; a milk drop falls, giant glossy puffy letters WHOLE MILK wobble
    like jelly; bottle centre with a pouring stream and splash crown; rounded heavy heading "Pour some sunshine.";
    size pills, price odometer ($4.80), quantity stepper, "Add to crate"; Whole/Light/Froth replays the pour.
18. **HUSHFALL** (3D site, rain observatory) - Misty forest gorge photo with god rays; white particle objects on a mossy
    stump that burst and drip; white sans "Reading the rain as it falls" with amber italic word; glass instrument cards
    (rainfall 40.6, cloud base 405 with tiny gauges); place-name marquee strip along the bottom.
19. **HELIOTROPE** (hero, solar forecasting) - Deep forest green; a marble bust printed as a cream two-tone dither; the
    serif headline wraps AROUND the head ("Turn toward" left, "the light." right, italic "light"); specimen labels on
    leader lines pinned to points on the sculpture (lime square + mono data); compass dial "FOLLOWING YOU" bottom-right.
    - Premium: a strict 2-colour print look.
20. **VALENTE** (hero, designer portfolio) - Pure black, giant cream Bodoni wordmark edge to edge along the top, a man
    made of 100k white points below; mono footer with live clock "Lisbon 38.72N ... 19:02:44" and "Booking from Feb
    2027". Minimal: one font, one image, one accent.
21. **RHEA** (landing, smart jewellery) - Near-black; one pendant handed through every section: on a wearer, alone
    ("Its closest orbit is you"), exploded parts ("A whole system in 19 millimeters"), glowing with an icon feature
    list where the active row brightens and a live waveform, three glass pricing cards (middle one gold-glow), finale
    "The first 500 are signed [signature] by hand" over a gold dotted arch. Small centred white sans, lots of black.
22. **THE ROTUNDA** (3D site, studio work) - Intro: falling down a tunnel of concentric rings of website screenshots;
    land in a curved wall of 180 screens around a lone silhouette on an amber floor; hovered screen glows with a neon
    border; big italic serif project name bottom-left + "Step inside".
23. **SPRIG** (3D site, soda) - Pastel per-flavour background with a waterline; can half-submerged; huge ghost serif
    flavour word in the water; bold serif name top-left with italic subline; big kcal number + gauge top-right; spec
    rows; can selector rail; flavour switch floods the screen with liquid and bubbles; "Your fridge" cart drawer with
    a 12-pack grid filling; "Cheers." confirmation.
24. **SEVE** (hero, green perfume) - Pale celadon mist over a still lake, jade rosette, emerald flask rises; scroll
    lifts the brass crown, mist puffs, camera pushes in; lower-right copy "Raise the brass crown, and the garden
    wakes." (italic second line); right-edge vertical tick rail with section labels; size pills + Add to bag.
25. **SOLANO** (3D site, summer clothing) - A modelled courtyard store in clay/peach/terracotta, italic serif room
    titles (Punto, Bolsos, Calzado), price-tag product panels with size pills and barcode, bottom pill category bar.
26. **STANDBY** (hero, streetwear drop) - White; cut-out people queuing, shot from above with a fisheye; orange
    numbered floor circles and a dashed path; heavy black + electric-blue headline "Cold Snap"; an orange LED
    dot-matrix board "05 NOW SERVING 3 PIECES" scrolling like a marquee; right rail of product cards with blue HOLD
    pills; a round fisheye loupe magnifies garments.
27. **MIRE** (hero, fashion drop) - Off-white, giant ultra-condensed black split wordmark "MI ... RE" with the model
    crouching in the gap (she overlaps both halves); scroll: she rises and turns 360 (image sequence), garments float
    off into orbit and back; "LOOK 01, A FULL TURN" / "WORN BY SERA, 24" condensed caps left and right; price hotspots;
    "GUEST LIST" huge on pink with a tilted care label "DO NOT LOOK AWAY." Mono metadata in all four corners.
28. **POUTERBY** (hero, character) - Purple studio, fluffy 3D monkey (190-frame sequence chosen by cursor
    direction), "Follow the" heavy sans + yellow italic serif "banana."; glass "live readings" card with a mini radar
    and a mood word; yellow marquee ticker at the very bottom.
29. **PERCH** (hero, seed bakery) - Pale sage paper; giant dark-green high-contrast serif PERCH; top-down pastry
    cut-outs (croissant, matcha latte, sunflower, bagel) in the corners with soft shadows; animated parakeets walk over
    the wordmark; a small counter chip "- 3 +" and "6 crumbs eaten today". Charming and restrained.
30. **MOLT** (3D site, outerwear) - Dark navy grid, an outlined chrome wordmark behind a see-through blue glass figure;
    scrambled/decoding mono text; neon jackets grid; "BUILT IN FIVE LAYERS." with an isometric stack of glowing
    plates separating; glass FAQ accordion.
31. **SABLE** (hero, record label) - Light grey studio, a shelf of record sleeves on an arc, sleeves tip as you pass,
    the active one slides out with its vinyl; a year ruler with histogram ticks and a red marker along the bottom;
    the open release has a giant ghost catalogue number "007".
32. **LANDSIDE** (hero, fashion as baggage claim) - Cut-out people from above on a belt loop, out-of-focus ones blurred;
    italic Didone look names ("Red Eye"); a luggage claim tag swings in with items, barcode and price; "arrivals
    board" grid of all looks.
33. **MURK** (hero) - Top-down dark green pond, lily pads, goldfish hunting the cursor-worm; huge light serif lowercase
    "murk" + italic "the shallow end"; tiny glass audio-player card.
34. **THE LONG LIGHT** (3D site, book) - Linen table, a book drops in and opens; each spread is an hour of one valley in
    paper-cut parallax layers ("04:58 The blue before", big serif numerals + italic subtitle); dot pagination.
35. **CORTEX** (hero, AI brain agency) - Red-orange portrait video, condensed white caps "VISUALIZE YOUR MIND IN
    MOTION", glass stat cards, round play button. Generic.
36. **MAREA** (hero, racing club) - Off-white, rider in red leathers between huge split caps "RED | LINE" (red + black);
    the cursor pours liquid that reveals her face through the visor, healing after a second.
37. **EPHYRA** (3D site, studio) - Pale lilac; glass egg through "ephyra" (heavy sans) + "studio" (italic serif); hold
    to burst, a jellyfish swims through words bent round the viewer in 3D (linger / drift / glow / build); frosted
    glass hoops for projects; contact "Tell us what to grow." with a receipt-like card.
38. **SAANJH** (hero, Udaipur travel) - Painterly pastel sunset, marble lake palace, a woman in saffron on the ghat
    steps; giant thin high-contrast serif UDAIPUR rising from BEHIND the palace (the palace occludes the letters);
    glass pill bar with live time and sunrise; tap the lake to float a glowing diya (counter "11 diyas afloat").
39. **ODDBALL** (landing, creative studio as basketball) - Court green, 3D platypus dribbling, giant lime condensed
    letters ODDBALL tumbling down individually rotated; LED scoreboard card; manifesto in caps where key phrases get a
    lime highlighter as you scroll; flip-card roster; whiteboard playbook; shot-clock footer "98:00".
40. **AERIE** (3D site, studio manifesto) - Pale sky, sun halo, crystal eagle; small centred sans with an italic serif
    word; lines blur in; giant thin italic serif words ("Vision", "Precision") fade across the screen; colour journey
    day, peach, night stars, a glowing gold nest, contour-line summits, aurora finale.
41. **PLATEN** (hero, writing app) - Warm off-white, red typewriter right, "Write like it's permanent." with italic
    second line and a red full stop; bottom floating toolbar pill (colour dots, prompt, sound); mono status strip
    "SHEET 001 LN 01 COL 01 3 WORDS".
42. **PARROT** (hero, security) - Soft sage; a conure flies at the camera, the clip plays ONCE and freezes on its last
    frame; serif "Defence shaped by instinct" (italic); two dark green stat cards; a ghost wordmark PARROT appears
    behind the bird at the end. (Toucan, Macaw, Eagle, Colibri are the same template reskinned.)
43. **SYNAPSE** (3D site, AI) - Violet rounded panel, chrome twisted star, "Build beyond every limit" with greyed
    words; tilted glass cards with a horizontal text marquee behind; dark section with a glowing 4-point sparkle and
    corner-anchored giant grey words "Beyond ... every limit".
44. **FROSTPAW** (hero, cat fashion) - Icy glassmorphism; heavy condensed "NEW SUMMER COLLECTION" with the cat's head
    overlapping the type; hover dissolves the winter outfit into summer through a feathered circle; the headline flips
    Winter/Summer; glass product card, round blue Add to cart, thumbnail rail.
45. **LACUNA** (hero, reading room) - Black 1-bit dither; a marble reader; the Courier headline types key by key
    "Lose your~~self~~ head in a good book." (strike on "self") with a block cursor; the head breaks into a stream
    of dashes and letters. Mono everything, boxed buttons.
46. **OTIS** (hero, free) - Near-black, white heavy caps "HEY, I'M OTIS" with OTIS on a yellow block; cartoon head in a
    blue circle you pull like taffy; patience bar and mood label; email field.
47. **FABRICA** (3D site, anatomy atlas) - Cream paper app: specimen index sidebar, organ on a plinth, sticky note
    "how to read a plate", serif title + handwritten blue script subtitle, key-facts table, tool rail.
48. **ONDINE** (landing, skincare app) - White/blush; portrait film with tracked focus rings; serif "Your skin,
    finally" + a giant "understood." bottom-right; reading card (98%, 40+, 14-day); an arch-topped portrait with
    numbered steps (Read / Adapt / Glow); a pinned paragraph lights up word by word with small image pills embedded
    between words (an eye crop, skin swatches) and floating tag chips (Loved, Radiant).
49. **EITHER.** (landing, weekend app) - Deep crimson, cartoon girl turns her head; "Stay in." left and "Go out."
    right in chunky serif; the side she looks at turns bold/opaque, the other fades.
50. **SEPAL** (hero, flower subscription) - Cream paper, painterly cosmos framing the bottom; centred serif "Arrives in
    bud." + dusty-rose italic "Blooms at home."; an olive "Bloom" pill opens the flowers on film and warms the letters.
51. **VALMORA** (landing, coachbuilt GT) - Dark marble hall with a skylight beam; car under a dust sheet that slides off
    (scrubbed sequence), camera orbits; thin wide caps "EVERY LINE DRAWN ONCE."; leader-line callouts; "1,400" hours
    counter; outlined giant word "COACHBUILT"; a curved black section edge sweeping up. Oxblood, gold, cream.
52. **NOCTURNE** (landing) - Generic SaaS: centred "AI-Assistant for Calls" over a painted moonlit cottage.
53. **WHISKER OPS** (hero, code-gated drop) - Mustard yellow, a Maine Coon in camo and aviators (91-frame sequence),
    heavy italic caps "SAY THE CODE!", a code field that shakes on a wrong guess.
54. **LYSNING** (hero, winter stays) - Painterly fjord village at pink dawn, birch tree framing the left, rowan
    berries in the foreground, snow falling in FRONT of the serif headline "Stay for the first snow." (italic rose).
55. **PAPPUS** (hero, waitlist) - Night garden film, drifting dandelion seeds, the word "thinkers" lit inside a glowing
    glass pill; a liquid-glass "Join waitlist" pill stretches into an email field.
56. **SELENE** (landing, free, lunar trips) - Dark dusty grey "SCROLL TO CLEAR THE DUST" in wide spaced caps; dust
    clears to the Moon surface, the Earth rises behind "EARTHRISE" in huge thin extended caps; astronaut silhouette and
    a rock frame in front (six parallax layers); then a horizontal mission reel of portrait cards slides past on
    vertical scroll. Wide techno font + mono coordinates.
57. **NAIADE** (landing, free, fine jewellery) - One dark film scrubbed by scroll: woman by a night pool, then macros of
    earring, ring, pendant; each lands with a split layout (cream product panel left with serif + italic title,
    specs grid, Add to bag; film right) and a right-edge tick rail; "THREE PIECES. One NIGHT SWIM." in huge thin
    Didone + teal italic; footer giant Didone NAIADE with a teal diaeresis. Black, teal, cream.
58. **EARSHOT** (hero, running game) - A fox sprinting toward the vanishing point while the world morphs (pink salt
    flat, village road, shore, aurora ice), each with a huge white extended heavy headline.
59. **ORA** (landing, Geneva watches) - 240-frame scroll-scrubbed canvas: sapphire watch macro, "TIME. REDEFINED."
    in high-contrast serif caps with a white box CTA, movement parts float apart ("Calibre V-2.10" + stats row),
    4-card product grid, cream section with a circular edge, "Sealed against the deep." Real-progress preloader.
60. **ZEPHYR** (hero) - Sage haze, floating modernist house, Playfair italic "Built For Speed Not Patience", a
    four-step onboarding rail across the floor.
61. **TOUCAN**, 62. **MACAW**, 99. **EAGLE**, 103. **COLIBRI** (heroes) - Parrot template: bird flies in once and freezes;
    giant wordmark appears BEHIND the bird (Macaw splits "par|rot" around the body); serif headline + 2 stat cards.
63. **FIRNLIGHT** (landing, ski goggles) - Snowy portrait, huge heavy black "Firnlight" bottom-left; scroll dissolves
    everything but the goggles to black; macro on the strap; "See the run before you ride it." with an orange-to-
    violet gradient second line, $290, gradient pill.
64. **VESPER** (3D site; the preview is a wine estate) - Cream paper inside a maroon frame; distressed letterpress
    condensed caps "CABERNET SAUVIGNON"; the bottle stays fixed dead centre while the page scrolls past it; ink
    splatters; "NINE HUNDRED CASES" with bottle formats in a row where the bottle shrinks and docks into a slot;
    vineyard dusk band "NINE NIGHTS OF PICKING"; maroon allocation-list footer with a giant ghost wordmark.
65. **COLD CLUB** (landing, studio) - Electric cobalt with faint ice-crack lines, knitted penguin on ice blocks;
    "Everything, on ice." with stacked glass numbered cards; black manifesto where key words are bold white among grey;
    orange service cards; "Three steps. Zero sweat." with a thermometer counting 212 to 62 degrees; "STAY COLD" huge
    thin caps + rotating circular badge.
66. **VIVANT** (landing, colour-first fashion) - Woman in orange suit on cobalt inside a rounded arch, italic serif
    "Life's too short for beige." (lime word), tilted marquee ribbon; New Arrivals over giant outlined ghost words; a
    purple satin Evening Edit; a pinned lookbook of tall vertical strips that expand; "LATEST TRENDS" heavy condensed
    with a tilted card stack. Busy.
67. **GUMMY GROVE** (3D toy) - Glossy jelly fruits on a studio floor, slice with a knife, shake; black grotesk title.
68. **SCOWLBY** (hero) - Crimson, fluffy puppy (97 frames), "SIT. STAY. JUDGE." with yellow last word.
69. **HELIX**, 70. **HOUSE**, 72. **CINDER**, 74. **COFFEE** - generic AI-video heroes (DNA, villa pool, masked man with
    giant "CREATIVE", coffee cups).
71. **UPDRAFT** (landing, balloon club) - Dawn canyon river film, condensed serif caps + italic "RISE WITH THE DAWN.
    DRIFT OVER THE CANYON"; then THREE tall panels slide in, each showing one third of ONE top-down film of balloons
    (one image cropped across three columns with gaps), each with an italic name (Terracotta Rose, Indigo Sovereign).
73. **RANN MAHAL** (landing, palace hotel) - Dusk palace, 240 frames scrubbed: aerial push into the gate, courtyard
    pool, arches at sunset; five chapters of serif copy fading in, alternating left/right so the architecture is
    never covered ("Where the desert keeps its gold.", "Sixty columns. One view."); gold pill CTA. Very premium,
    very simple.
75. **MURASAKI** (landing, wisteria garden) - Rice paper, an ink branch brushes across, thin spaced serif caps
    MURASAKI + purple hanko seals; tiny centred serif lines; scrubbed ink films (wisteria, woman with umbrella, heron
    landing); a circular vignette of a bridge; ends on night with falling petals.
76. **RIPPLE HOUSE** (3D site) - Painterly top-down koi pond in WebGL, giant white condensed serif "Ripple House"
    (roman + italic) across the top, cursor ripples the water.
77. **GRASS-MAN** (hero) - Golden hour, faceless figure in a puffer; the cursor grows daisies over him; "STAND. STILL.
    BLOOM." with yellow last word; rotating circular text badge.
78. **MITTEN** (hero, AI agent) - White, pixel font "HEY, I'M MITTEN", a kitten drawn as coarse black scanlines.
79. **MOBULA**, 80. **SHOAL** (heroes, AI chat) - Centred prompt box; glyph-mosaic rays/koi circle it; Shoal swaps
    white day / black night with a circular reveal.
81. **EMBERKIRI** (hero) - Crimson ink-slashed wall, hooded figure; the pointer burns a hole revealing a masked figure.
82. **TARN** (landing, wealth management) - Fog white, mossy boulders, thin grey + black two-tone headline "Patient
    capital, beautifully managed"; a dashboard rising between the stones; a gold card turning on a pinned stage;
    "Grow your [image pill] capital, at nature's pace [image pill]".
83. **UMBRAL** (landing, studio) - Sandstone slot canyon pushed through by scroll, brass crescent disc, terracotta
    translucent cards left/right, blur-in serif "Everything turns toward the light."
84. **KAEL-9** (hero) - Electric blue, VR-headset portrait, wide techno caps "KAEL-9 // SPATIAL ENGINEER".
85. **SOFT CYCLE** (landing, tracksuits) - One frozen moment of an exploding laundromat; scroll moves the camera
    through hanging debris; "Fresh Out Of The Spin Cycle".
86. **AGRUMI** (landing, dog-bowl ceramics) - Opens on an extreme close-up of a corgi licking the lens; a white blob
    blooms to a cream page; bowls float in circular "sky windows" orbiting a serif "Zest for Life", N06 counter.
87. **SYKEA** (landing, fig perfume) - Bottle on stone with figs; serif "Grown from the Orchard"; each scent streams past
    with notes and Add to bag; giant serif wordmark on black cropped by the section bottom.
88. **NORDLYS** (landing, Arctic retreat) - White-out clears into aurora over a frozen lake; giant thin serif NORDLYS
    over mountains (six layers from one render); "Everything faces north."; rounded image cards sliding past each
    other; a pinned night with a clock running from blue hour to 2 a.m.
89. **PLINTH** (landing, exhibition) - Winged marble statue on fiery sky; fragments burst from behind him and pass in
    front only after clearing his outline; four close-ups lock into a diamond; "FALL UPWARD" huge condensed light caps
    behind the statue.
90. **AERFLORA** (landing, floral atelier) - Aircraft cabin overgrown with flowers, walked down by scroll; counter top
    right; green glass panel paragraph with italic words and falling petals; "LET IT BLOOM ABOVE CLOUDS" with
    blackletter capitals mixed into a grotesk.
91. **CARRARA** (landing, marble atelier) - 360 orbit of a gilded marble king scrubbed by scroll; his crown in FRONT of a
    giant white grotesk wordmark.
92. **NOPAL** (hero, juice) - Magenta prickly-pear juice among cacti; "DRINK / THE / DESERT" in three corners framing
    the glass; slow push-in; spec labels draw themselves onto the glass.
93. **MIDNIGHT SUN** (landing, sea kayaks) - Fjord drone film scrubbed; heavy black condensed caps top-left that
    re-type through a flicker of runes per section ("INTO THE SOUND", "THE NIGHT SHIFT"); slanted slice transitions.
94. **ECLOSE** (landing, fragrance) - Black, glass lotus blooming as the camera orbits; a huge OUTLINED italic serif
    marquee "Eclose Eclose" running along the bottom behind the flower; frosted note cards.
95. **PLUM** - Grana reskinned with Dutch Golden Age paintings.
96. **OEUVRE** (3D site, art market) - Night gallery, "Exhibit, sell, & collect originals in our night market." (coral
    highlight + blurred grey words); a hand of artwork cards fanned in a 3D arc that cascades on scroll.
97. **TINTA HOUSE** (landing, print house) - Cream; an endless draggable collage of colourful prints at different
    depths; black grotesk "TINTA HOUSE EST.2026 INTENDENTE, LX"; vertical "COLLECTIONS" drawer tab on the edge.
98. **KATANA** (landing) - Two ten-second shots scrubbed by scroll (samurai, duel); outlined giant "CLASH" behind the
    fighters; hairline callouts pinned to points in the source frame that stay on the armour at any crop.
100. **NIGHTJAR** (hero, AI assistant) - Rounded app card; a 1-bit stipple object morphs as each thinking step lands;
     the answer streams in word by word sharpening out of a blur.
101. **GREY WOLF** (hero) - Extreme close-up wolf, emerald glass shards in the corners, SARAJEVO as a giant thin wide
     caps band across the foot bleeding off both edges.
102. **SOLIS** (hero, smart ring) - Amber ring forming from molten metal on black grit with embers; thin caps with gold
     italic serif words; section index 01-04 on the right.
104. **KEELWAY** (hero) - Anime meadow; centred two-line sans with a blue second line. Their notes: "the one page in
     this set that genuinely reflows on a phone".
105. **MARLIN** (landing, jetski) - Two clips handed over at a shared seam frame; heavy extended caps "Redefine Ocean
     Speed", glass stat card.
106. **ARETE** (3D site, summit weather) - An orange ripstop banner with printed type flapping on a mast; scroll moves
     the day from first light to night; bottom dock with a wind slider and Gust/Hold/Reset; time ruler on the right.
107. **VESPINE** (landing, threat detection) - Macro wasp in forge light, heavy white caps "STING FIRST." with an
     orange full stop; four cards swing in on a pivot set above them.
108. **MARIANA** (hero) - Eleven painted reef plates stacked in depth; six viewport heights of scroll fly the camera
     through a coral arch; "DIVE > INTO SILENCE" caps + italic; pastel glass cards.
109. **POSTE** (hero) - Frosted mailbox; a button plays the door-open clip; "Only you have the key" (red italic "key").
110. **SANCTUM** (hero) - Rain-dark temple courtyard with a red moon gate; giant thin "Sanctum" across the bottom with a
     foreground plate overlapping it; grain; six courtyard thumbnails along the bottom edge.
111. **AMBLE**, 114. **MARMALADE** (heroes) - Felted characters following the cursor across 45-50 canvas frames on flat
     dove blue / blush pink; serif headline with italic accent.
112. **AEROFORCE** (3D site) - 240-frame aerial plate scrubbed + a modelled jet banking between section keyframes.
113. **APOGEE** (3D site) - Earth from orbit; scroll moves the camera through four framings (centred globe, then the
     planet huge and cropped right with text left) while the light swings to night.
115. **THRESHOLD** (hero) - A lit doorway in a night meadow; scroll drives the video playhead through a damped loop;
     you walk through into daylight; the copy only appears near the end.
116. **SENTINEL** (hero) - Mechanical owl, 16:9 frame locked to the viewport (page never scrolls), frosted cards.
117. **CAMERA**, 118. **BOTTLE**, 119. **ASTERA**, 120. **ABYSSAL**, 121. **MERISTEM** (3D sites) - exploded glass camera with
     ghost "APERTURE"; green bottle lying through acid-lime OUTLINE condensed type ("YES, IT'S MEANT TO BITE.");
     particle constellations morphing sphere to ring to star; deep-sea particle strands with a depth counter and heavy
     white caps bottom-left; a particle leaf growing vein by vein.
122. **MIRAGE** (hero) - Golden doorway in sunset clouds; push through it into "COMMAND YOUR WEALTH" serif caps.
123. **NOEMI KEYS** (3D site) - Tiny keyboard; each key press swaps a giant grey headline word (hire. / play. / enjoy.)
     with a blur crossfade and a blue dot.
124-182. **The generic hero tier** (all viewed): VERDANT, CLOVER, STILLBLOOM, DEADWAX (synthesised lo-fi audio
     button), LODESTAR (container units), OBSIDIA, ORCHID, GLACIER, FLYING GARDEN, DUNE, ECLIPSE, KNOLL (240-frame card
     flight), NYMERA, FLUXORA, HALCYON, SPACESIS, BEACON (pricing), BILLET (pointer-lit metal card), NOCTIS (graded
     light ribbons + Didone), MALACHITE, VISOR (light 16:9 framed headset + FUTURE VISION), HALIDE, CINNABAR, VERGE,
     WILLOW (huge thin Jost with an amber phrase), TWILIGHT, TUNDRA, TIDE, CITRINE (live currency converter), AURALIS
     (dashboard peeking from the bottom edge), AETHERA, ARBOR, GLOWINN, MERIDIAN (same hero as Nocturne), MONOIO,
     REDNOVA, CYPRESS, HOURGLASS (particles: hourglass, planets, clock), BRIMSTONE, RIDGE, KAGE, APERTURE (letter-spaced
     IMMERSION across a wall of screens), ANCHOR, AETHER, PRAIRIE, PORTAL, OASIS, NEBULA, MOON, MONSOON, MEADOW (view
     through a train window frame), LAGOON, HARBOR, GARDEN, FROST, EMBER, COMET, BROOK, AURORA. Formula: one looping
     atmospheric AI clip + glass pill nav + 1-2 line headline with one italic serif or colour-shifted phrase + 2 CTAs
     + fake logo row/avatars. Almost no scroll choreography.

### 1B. Components (all 140 viewed)
Most previews are one object centred on black or cream with one interaction. Grouped by usefulness to us:

**Scroll/gallery mechanics (most useful):**
- TIME STACK: dated photos stacked into fog in depth; scroll brings the front card at you, it fades past; date rail.
- IMAGE TUNNEL ("Keep walking"): photos lining a corridor flying past in z.
- TILTED WALL: columns of photos leaning back in 3D, drifting in alternate directions; click flies one out.
- ARC WAVE / SCROLL 3D SLIDER / MEDIA GALLERY: rows of tall photos on a curved (concave) band; rotateY by position.
- CAROUSEL RING / CIRCULAR SLIDER / HALO CAROUSEL ("Built slowly, shown all at once") / ARC CAROUSEL / DNA CAROUSEL /
  SPIRAL SLIDER / WAVE GALLERY: photos on rings, arcs, helices and sine surfaces.
- ZOOM REVEAL: a tiny image pill sits between two words ("North [img] Light"); scroll grows it to full screen.
- SCROLL INDEX: giant white word over a full-bleed photo with a thin vertical slot of upcoming photos passing through
  the word; the background photo and word change per item (Harbour, Ember).
- MARBLE SCROLL: the next section is revealed through an organic torn/marble edge; huge condensed caps per room.
- PARALLAX ROW: images of different sizes in one row moving at different speeds.
- STACK SLIDER: huge word + stacked image, full background colour changes per slide (lime, purple, peach).
- OVERLAP REEL: overlapping rounded photos in an endless marquee.
- ORBIT SHOWCASE: website screenshots on a tilted curved band that orbits.
- REVEAL GALLERY: cards over a giant ghost serif "STUDIES IN LIGHT", background tint follows the active card.
- PHOTO STACK: polaroid stack over a giant ghost "35MM".
- TILE FLIP: one photo cut into tiles that flip in a ripple to the next photo. SPLIT-FLAP GALLERY: same as a station
  board with a mono caption that clatters through the alphabet.
- FLOW TUNNEL: radial wedges of photos spinning into a vortex.
- EXPANDED CARDS / KILN: vertical strips that expand into a card on hover (accordion).
- HOVER LIST / TEAM ROSTER / HOVER TABS: big numbered rows; the active row shows an image card; others go grey.
- STEP ACCORDION / STEP PATH: numbered process steps, the path drawn as a dotted arc.
- INTRO LOADER: "Made with patience", images fly out to reveal the page.
**Image treatments:** FLUTED GLASS (reeded glass over a portrait "Every edge, gently bent."), DITHER LENS, MOSAIC TRAIL
(square halftone grid revealing a photo), CONTOUR REVEAL (edge-line drawing to photo), LANTERN (dotted spotlight over
dark still lifes), PETAL DISSOLVE (serif word dissolves to particles and reforms), PARTICLE TEXT, GRID WARP (wordmark
slices glitch-shift), ELASTIC FRAME (rounded border stretches like rubber), LIQUID CAROUSEL (ribbon distortion),
EMBER CARVE, NOISE BLOBS.
**Micro-interactions:** SLIDE TO CONFIRM, TAFFY (membrane upload), FOCUS BLINDS (toggle; the whole room goes from
bright cream with sun-stripe shadows to dusk brown "Blinds down. Deep work."), MATCH STRIKE, HAND-WOUND (watch, big
serif colour name), MYRIAD, RELAY, CAIRN (frosted card over misty valley, dot-matrix count, drawn check), BRIM, ZOOM
RING, SWISH, VOLTA (ring chart, digits roll), ZENITH / MORPH NAVBAR (one glass panel morphing between menus), MIRAGE
DUST, FUSE (label burns away), FULLSTOP (the full stop in a button animates), MERCI ("Thank you" cycling through
languages + grey italic ", for stopping by."), EYE BUTTON, INK BUTTON, GLOW RING BUTTON, LIQUID GLASS BUTTON, GLASS
TABS (liquid-glass indicator), MORPH PILL CARD (avatar pill grows into the full card), FOCUS REVEAL (blurred words
sharpen with corner brackets), RECEIPT PRINTER ("Clock the hours. Keep the change." a receipt prints and tears),
TEAR TICKET, CRUMPLE REVEAL / CRUMPLE CAROUSEL, UNFURL (parchment), TRAIL PAMPHLET (folded map + loupe), KISSCUT
(peelable stickers), PIP, RADISH (green footer, chunky cream wordmark with doodles and a rotating sticker), QUARTO
(book of weather photos), CLUTCH, SIESTA, PARAPET, LATHER, PRIMER / SIDE-B / GLOWCAP / LUMEN (pill-shaped porthole
toggles with pixel scenes), BONBON, HELIO, LODESTONE (ferrofluid toggle), SIGNAL, MIDWATER, NEON STAY, TUNER (radio
dial "88.1"), CEDRO (lemon lamp card; toggling lights the whole card), SKEIN, POUR, EMBER TIDE, SELVEDGE, BLUEPRINT,
NIGHT WINDOW, RIDGE STRETCH, LIVE PATCH, FILE TREE, COOKIE FROG, TURTLE PASSWORD, ELEMENT CARDS, BONFIRE, MENISCUS,
PLEATED STRIP, SCROLL KEY, PARTICLE GLOBE, PHOTO GLOBE, DOCK GALLERY, TOAST STACK, DEAL DECK, HOLO CARD, CRATE
CAROUSEL, WALLET STACK, FAN DECK, FAN CAROUSEL, CARD FOLDER, CARD BOOKMARK, SHOWCASE CARD, SPOTLIGHT CAROUSEL,
SERVICE CARDS, MEDIA FOLDER, SLOSH POTS (savings pots as liquid-filled glass cards that slosh), SEND HALO, BLOCK FIELD, LIGHT COVE, IMAGE TRAIL, MESH FLOW, LAYER CAROUSEL, TILT CAROUSEL, REEL
SLIDER, GRAINY CAROUSEL, DEPTH CAROUSEL, POST CAROUSEL, SEND BUTTON.

### 1C. Sections (31 viewed), UI (23 viewed), shaders (177 read)
- **Footers as living scenes:** CETUS (glittering whale over a neon sea), HARK (golden radio dishes in pink fog, fog
  parts at the cursor, serif "Hear what customers actually mean"), AFLOAT (paper boat over a dawn meadow), UMBRA
  (eclipse as amber halftone, giant dot-matrix wordmark that lights up), NOCTURNA (moving baroque painting), SALAR
  (rider on a mirror salt flat), MANIS, MARBLE DESERT, SIENNA BRIDGE and LIGHTHOUSE TOILE (living one-colour
  engravings), DROP A LINE (mesh-gradient panel + giant "Drop a line."), COSMOS DUSK, BEAN BAG NAP. Pattern: full-bleed
  scene, link columns in the empty sky, giant wordmark at the foot. Older static ones: wordmark bleed, snow summit,
  bento features, pricing tiers, contact forms.
- **UI:** dashboards (3D consoles for solar, AI training, salt works, ports, satellites, wind) and 14 flat dashboards.
  Not relevant to one-page brand demos.
- **Shaders:** families with 5-15 colourways each: grain orbs, light (eclipse rings, caustics, light leak), metal
  (mercury chrome/cobalt/gold), glass (fluted/reeded sunset, dusk, ice), 3D (raymarched iris orb, ooze, tunnel), aurora,
  ASCII, halftone (dot screen, moire), lines (contour topography, silk strands, heat ribbons), dither (Bayer, handheld
  palette), gradient (silk mesh), swirl, pattern (truchet, hex scan), voronoi cells. All abstract = allowed for us.

---

## 2. What makes their best heroes attractive (study list)

1. **Type as architecture, interacting with the subject.** The word sits BEHIND the subject (Etoffe, Saanjh, Mire,
   Carrara, Frostpaw, Macaw), is SPLIT around it (Heel & Crown, Marea "RED|LINE", Mire "MI RE"), WRAPS around it
   (Heliotrope), or frames it from the corners (Nopal). This single move is in almost every top template.
2. **One dominant subject at huge scale**, centred, with generous empty space around it.
3. **A strict 2-3 colour palette per scene**, and a full colour-world change per chapter (Apricity plum/butter,
   Coldfront caramel/yellow/white, Sprig per flavour). Flat saturated grounds (yellow, cobalt, crimson, purple) read
   as confident.
4. **Type pairing trio:** display face (ultra-condensed grotesk OR high-contrast serif/Didone) + ONE italic serif
   accent word in a second colour + mono microtype for labels. The italic accent word ("petals fall", "crumb.",
   "light.", "banana.") is the most repeated detail in the library.
5. **Instrument framing:** small mono metadata in the corners (coordinates, live clock, 01 / 06 counters, LAYER 02,
   EP.01), hairline rules, crosshair marks, vertical tick rails. It makes a page feel like a precise object.
6. **Something alive within a second** without input: drifting particles, water, petals, snow, a marquee, a clock.
7. **Commerce or a real number in the hero:** price odometer, size pills, Add to crate, kcal, temperature, specs.
   It makes the fantasy feel like a real product.
8. **A brand-specific mechanic** that is the concept made literal: burger builds with a kitchen ticket, flavours as
   forecasts, bouquets as letters, a pendulum string as the wipe. Not a generic effect.
9. **Depth:** foreground blur elements (Tabiji ingredients, Lysning berries, snow in front of the headline), plates at
   different speeds.
10. **Controls styled as objects:** swatch dots, round arrow buttons, dials, LED boards, stamps, tags, receipts.
11. **Numbered chapters** (01 / 06) with one idea per chapter and the same layout grid each time: easy to read, feels
    like a film.

---

## 3. Weaknesses in their demos we can beat

- **Phones.** Their own catalogue says Keelway is "the one page in this set that genuinely reflows on a phone".
  Sentinel locks a 16:9 frame to the viewport. Most heroes are landscape compositions with absolutely placed labels;
  the previews are all desktop. We win by designing the 390px layout on purpose.
- **Cursor dependence.** Head turns, liquid reveals, burn-through, grass growing, fish chasing: all need a mouse and
  are dead on touch (and our brief bans cursor-following anyway). We drive the same moments with scroll or a tap.
- **Weight and start-up.** 240-frame sequences, 100k-point clouds, full three.js scenes, 190-frame sprite loops,
  "real-progress preloader". We ship under 3 MB with no preloader and a hero that paints instantly.
- **Sameness and AI look.** ~70 templates are the same video-background SaaS hero; Nocturne and Meridian are the same
  hero; Grana and Plum are one template; Parrot, Toucan, Macaw, Eagle and Colibri are one template. Imagery is
  AI-generated (felted mascots, painted worlds, uncanny portraits). We use real photography and a distinct concept per
  demo.
- **Copy.** Generic lines ("Build Stunning Websites with AI", "Future-Proof Your Workflow", "Digital that moves
  deeper"), fake stats (12ms, 99.98%), fake logo strips and avatar stacks. Ours: specific, confident, no fake proof.
- **Legibility.** Tiny low-contrast mono labels, white text on busy footage, headlines over faces. We keep contrast
  and size floors.
- **Pacing.** Long pinned stages (Mariana: six screens for one move) feel slow; nothing tells you when the intro ends.
  We use our glide stop (`data-stop-y`) and keep each pinned stage to 1.5-3 screens.
- **Prompts, not code.** Buyers get whatever their AI writes; the previews are best cases. Our demos are finished.

---

## 4. Translating Scrolltide ideas into OUR rules

| Scrolltide uses | Not allowed for us because | Rebuild it as |
|---|---|---|
| Modelled 3D products (cans, bottles, burgers, cars, keyboards) | No objects built from primitives | Real product photography, cut-outs from studio shots, photo image sequences faked with 2-4 stills |
| Head turns / eyes / fish following the cursor | No cursor-following | Scroll-scrubbed or tap-triggered state changes |
| Cursor reveal (liquid, burn, grass, loupe) | Cursor-following | Scroll-driven reveal through a transform-only mask, or hover on the element itself |
| Painted / AI illustrations | Real photography only | Real photos + colour grading + abstract shader light |
| 240-frame filmed sequences | We have no film; weight | Pinned "camera push" through 3-6 real photos (scale + crossfade), or a short Pexels clip only if tiny |
| Particle objects (bust, hands, man of dots) | Modelled/hand-drawn object | Abstract particle FIELDS, or a real photo printed as halftone/dither by a shader |
| Fake logos, stats, avatars | Fake social proof | Real specs, menus, prices, hours, addresses |

---

## 5. The playbook: 40 effects with rebuild recipes

### 5.0 Shared engine (use in every demo)
- **One rAF loop.** `let need = true; addEventListener('scroll', () => need = true, {passive:true});` In the loop, if
  nothing changed and no stage is easing, skip work. Pause when the tab is hidden.
- **Measure once.** On load, on `ResizeObserver(document.body)` and on font load, cache each stage's
  `top = el.offsetTop` (sum offsetParents) and `height`. In the frame only read `scrollY`.
- **Stage progress:** `p = clamp((scrollY - top) / (height - vh), 0, 1)`. Ease: `cur += (p - cur) * 0.12` on
  desktop for a soft follow; on touch use `cur = p` (native momentum is already smooth; lerp adds lag on iPhone).
- **Pinned stage markup:** `<section class="stage" style="height:300vh"><div class="pin" style="position:sticky;
  top:0;height:100vh;overflow:clip">...`. Size `vh` once: set `--vh` from `innerHeight` on load and only when the
  WIDTH changes, so the iOS address bar does not make stages jump.
- **Only transform and opacity per frame.** Write with `el.style.transform = 'translate3d(...) scale(...)'`. Add
  `will-change: transform` only to elements that are animating right now (add on stage enter, remove on exit).
- **Timeline helper:** `seg(p, a, b) = clamp((p - a) / (b - a), 0, 1)` plus easings (`easeOutCubic`,
  `easeInOutQuart`). Every effect below is "map a segment of p to a transform".
- **Reduced motion:** skip the loop, show final states, make stages `height:auto` with static content.
- **Opening rule:** hero intro is a pinned stage; set `data-stop-y` to the px where the headline is fully in.

### 5.1 Type and the subject

1. **Depth sandwich: giant word behind the subject** (Etoffe, Saanjh, Mire, Carrara, Macaw). Layers: background photo,
   then the H1, then a cut-out of the subject from the SAME photo (PNG/WebP with alpha, aligned pixel-exact on top).
   Make cut-outs in Python from studio photos on plain backgrounds (threshold/flood fill + feather edge) or choose
   photos where the subject overlaps a clean sky. Scroll: word `scale(1.12 to 1)` and `translateY(6vh to 0)`, cut-out
   `translateY(4vh to 0)` at a different rate, background `scale(1.08 to 1)`: three speeds = depth. Fallback without a
   cut-out: put the headline above the photo with `mix-blend-mode: overlay`/`difference` (static, no per-frame cost)
   or fill the letters with the photo (`background-clip:text`) over a darkened copy. Phone: same layers, word sized
   to width with a fit-text measure on load.
2. **Split word around the product** (Heel & Crown, Marea, Mire). Two spans `BRI` / `CHE` in one line with a gap
   element between. Scroll: left half `translateX(-g/2)`, right half `translateX(+g/2)` where `g` = product width
   (measured once), product `scale(.6 to 1)` + `opacity`. Change the word per chapter by crossfading two stacked
   lines. Keep letter-spacing >= -0.03em and never clip the halves.
3. **Word frames the subject from the corners** (Nopal "DRINK / THE / DESERT", Firnlight). Three absolutely placed
   lines at three corners; on scroll each slides outward a little while the subject scales up: a "lens" feel.
4. **Headline wraps around the subject** (Heliotrope). Two-column grid: first half of the headline right-aligned left of
   the subject, second half left-aligned right of it, the subject in the middle column overlapping both. On phones
   stack: line 1 above the subject, line 2 below.
5. **Italic accent word** (everywhere). One word per headline in the italic of the serif, in the accent colour. Make it
   the word that carries the concept ("before the *petals fall*"). Animate it last: a 120 ms later fade/rise.
6. **Ghost giant wordmark** (Sprig, Coldfront, Parrot, Sanctum, Photo Stack). Brand name at 30-40vw, outline
   (`-webkit-text-stroke: 1px`) or 6-10% opacity, behind content, parallax `translateY(p * -8vh)`. Appears at the end
   of the intro as the "signature".
7. **Outlined italic marquee band** (Eclose, Vivant). Duplicate the row twice, CSS keyframes `translateX(-50%)`,
   linear 40s. Optional `rotate(-3deg)` band with a solid fill. Pause with IntersectionObserver
   (`animation-play-state`). Scroll can add a small extra offset on a wrapper.
8. **Paired words weight swap** (Either "Stay in. / Go out."). Two stacked copies of each word (light 300 and black
   900); crossfade their opacity by scroll position or by tap. No variable-font animation per frame.
9. **Type-on headline with a strike** (Lacuna). Characters appear on a 45 ms timer (one-shot); a strike line is a
   `span::after` with `transform: scaleX(0 to 1)` from the left; then the replacement word types after it. Reserve
   the final width first (render full text invisible) so nothing reflows.
10. **Decode / scramble labels** (Molt, Midnight Sun, Split-flap caption). For short mono labels only: cycle random
    glyphs for 300-500 ms, settling left to right. Monospace + fixed width = no layout shift.
11. **Word-by-word light-up paragraph with image pills** (Ondine, Tarn, Oddball). Split into spans; class `.on` when
    `index < n(p)`; CSS `opacity: .16 to 1` transition 200 ms. Insert inline pills `<span class="pill"><img></span>`
    (`display:inline-block; height:.78em; aspect-ratio:2/1; border-radius:999px; vertical-align:-.08em`). Our
    motion.js already does the light-up; add the pills.
12. **Odometer digits** (Goldie price, Heel & Crown total, Cold Club 212 to 62, Valmora 1,400, Volta). Each digit is a
    column `0-9` stacked; `translateY(-d * 1em)` with `transition: transform .6s cubic-bezier(.2,.8,.2,1)`; tabular
    numbers (`font-variant-numeric: tabular-nums`). Clip the column with a fixed-height inline-block (the column, not
    the letters of a headline).

### 5.2 Transitions between worlds (all transform-only)

13. **Transform-only wipe (counter-translate mask).** The core trick for every "wipe": outer `div` with `overflow:hidden`
    moves `translateX(100% to 0)`, its inner content moves `translateX(-100% to 0)` at the same time, so the content
    looks static while the edge sweeps. Works for vertical wipes too. No clip-path animation.
14. **Bowed / liquid wipe** (Apricity, Vinterlys, Sprig flood, Coldfront melt). Same as 13 but the moving edge is curved:
    give the outer element a huge `border-radius: 0 50% 50% 0 / 0 50% 50% 0` (or an oversized ellipse) and make it
    150vh tall so only the bulge shows. For a wavy liquid edge, put a wide SVG wave image on the leading edge and move
    it with the wipe; add a slight `scaleY` wobble. Bonus: the outgoing word gets a WebGL ripple (effect 30).
15. **Circle reveal from a point** (Koma colour flood, Coldfront, Shoal). A circle element (`border-radius:50%`,
    size = 2 x the screen diagonal) centred on the tap/anchor point with `overflow:hidden`; animate `scale(0.001 to 1)`;
    the content inside gets `scale(1/s)` with the same origin so it stays put. Compute in the frame from s only.
16. **Pane / glass sweep** (Etoffe). A tall translucent panel (`background: rgba(255,255,255,.18)`, NO backdrop-filter on
    phones) with a soft gradient edge crosses the screen; the scene swap happens under it at the midpoint (opacity
    swap of the two photos).
17. **Torn-edge / ink reveal** (Marble Scroll, Murasaki). The next section slides up from below with a torn-paper or ink
    edge: an image of the edge (WebP with alpha) sits on top of the incoming section and moves WITH it. No animated
    mask.
18. **Halftone / dither dissolve between photos** (Grana, Plum, Heliotrope, Umbra). WebGL fragment shader with two
    photo textures; `cell = floor(uv * N)`; dot radius from luminance; `progress` grows the dot size and swaps the
    texture at 0.5. Abstract processing of real photos = allowed. Phone: half-resolution canvas, DPR 1.
19. **Colour-world switch** (Coldfront, Tabiji, Sprig, Heel & Crown tint). Never animate `background-color` of the whole
    page per frame. Stack one full-screen layer per colour and crossfade opacity, or put the colour on the wipe
    element (13/14). Text colour changes happen at the swap point, not gradually.
20. **Day to night** (Arete, Aerie, Nordlys clock, Apogee). Two or three stacked gradient/photo layers (dawn, dusk,
    night) with opacity from p; a mono clock that counts through times (text update only when the minute changes);
    a sun/moon disc translated along an arc (`rotate` on a parent with the disc offset).

### 5.3 Pinned stages and camera moves

21. **Chapter stage with the subject handed through** (Rhea, Ember & Crumb, Heel & Crown, Seve). One pinned stage, N
    chapters; the product photo stays centred and changes pose (crossfade between 2 photos) while copy blocks swap
    around it; a counter (02 / 06) and a progress rail. Each chapter: in 0.15, hold 0.7, out 0.15 of its segment.
22. **Build-the-product stack** (Heel & Crown, Ember & Crumb). Layers are separate photos (bun, patty, cheese...) that
    drop in from above (`translateY(-40vh to 0)` + small rotate, easeOutBack) and settle on the previous layer; a
    side ticket adds a line per layer and the total rolls (effect 12). Works great for food, cocktails, skincare
    routines, renovation steps.
23. **Camera push through photos** (replacing filmed sequences: Rann Mahal, Umbral, Mirage, Threshold, Mariana). Pick
    3-6 real photos that go "deeper" (exterior, door, hall, room, detail). Photo A scales `1 to 3` with the
    transform-origin on the doorway; B fades in under it at `scale(1.3 to 1)`; repeat. Copy blocks fade in on
    alternating sides between pushes (Rann Mahal). This is our cheap, phone-safe "film".
24. **Z-stack / time stack** (Time Stack, Image Tunnel, Rotunda tunnel). Container with `perspective:1200px`; cards at
    `translateZ(-i * 600px)`; scroll moves a wrapper `translateZ(p * total)`; card opacity falls to 0 as it passes the
    camera (z > 400). Fog = opacity falloff by depth. Keep under 12 cards; phones under 8.
25. **Layered parallax plates** (Selene, Nordlys, Mariana). Use real photo layers that have natural separation: sky
    photo, a mountain/building cut-out, a foreground foliage/rock PNG blurred and dark. Speeds 0.2 / 0.5 / 1.2.
    Plus a text layer at its own speed between them. A "dust clears" intro = a grain/fog layer fading and scaling
    away (opacity + scale only).
26. **Horizontal reel on vertical scroll** (Selene mission reel, Etoffe lineup, Updraft panels). Pinned stage; track
    `translateX(-p * (trackW - vw))` with `trackW` measured once. Phones: either the same (short track) or a native
    `overflow-x:auto` + `scroll-snap` row, which feels better under the thumb.
27. **Triptych of one image** (Updraft). Three tall panels with gaps, each showing the same wide photo with
    `background-position` set so together they read as one image; panels slide in staggered from the right and later
    split apart. Static backgrounds, transformed panels.
28. **Receding queue / depth carousel** (Odaline, Landside, Standby). Items laid on a diagonal with `scale` and
    `opacity` falling with depth; advancing = every item moves one slot (transform transition 700 ms). Do NOT animate
    blur; pre-render a softened copy for rear items or rely on scale + opacity + a light overlay.
29. **3D ring / arc of photos** (Arc Wave, Carousel Ring, Halo, Sable shelf, Oeuvre fan). Items get
    `rotateY(i * a) translateZ(R)` inside a parent; scroll rotates the parent (`rotateY(-p * total)`). Use
    `backface-visibility:hidden`. On phones reduce to a flat arc (`rotateZ` fan) with 5-7 items.

### 5.4 Image and light treatments (abstract WebGL allowed)

30. **Photo displacement / ripple transition** (Apricity liquid word, Liquid Carousel). One fullscreen-triangle shader,
    two textures + a noise texture; `uv += (noise - .5) * amp * sin(progress * PI)`; mix at progress. Drive progress by
    scroll segment. Cap DPR at 1.5, render at 0.5 scale on phones, stop the loop when the canvas is off screen.
31. **Abstract shader background families** (their 177 shaders). Good choices for real-photo sites: grain orbs (3 soft
    radial gradients moving on Lissajous paths + grain), caustics light over a dark photo, silk/ribbon light (Noctis),
    aurora curtains, halftone dot screen, Bayer dither, mesh gradient, fluted glass. One shader per demo, low
    contrast, behind type. Phones: render at 1/2 resolution and 30 fps, or swap for a static poster frame.
32. **Fluted / reeded glass over a photo** (Fluted Glass, their "fluted" shaders). CSS-only static version: 24 vertical
    strips each showing the photo with `background-position-x` offset by a small sine, plus a light gradient per strip.
    Zero per-frame cost. Hover can shift the strips once (transition on transform of an inner layer).
33. **Halftone / dither print of a real photo** (Heliotrope, Lacuna, Umbra). Shader: luminance to dot size or Bayer
    threshold, two inks (e.g. cream on forest green). Gives a strong art-print hero from any portrait or object photo.
    Static frame on phones if needed.
34. **Leader-line callouts pinned to photo points** (Katana, Valmora, Nopal, Vinterlys). Store points in image space
    (0-1). With `object-fit:cover`, map to screen once per resize: `s = max(W/iw, H/ih); x = (px*iw*s) - (iw*s-W)/2`.
    Line = a 1px div with `transform: rotate(angle) scaleX(0 to 1)` from its origin; dot = small circle that scales in;
    label fades. Labels in mono caps.
35. **Foreground particles in front of the headline** (Lysning snow, Pappus seeds, Envoi petals). Canvas 2D with 60-120
    particles, drawn small; on phones 30 and DPR 1. Pause off screen. Petals can be tiny photo sprites.

### 5.5 UI details that sell "premium"

36. **Instrument frame:** four-corner mono metadata (place, coordinates, live clock via `Intl.DateTimeFormat` updated
    once a second on one small element, chapter 01 / 06), hairline rules, crosshair corner marks, a vertical tick rail
    on the right with the active label. Cheap, and it is what makes their pages look expensive.
37. **Built-in product moment in the hero:** price odometer, size pills, colour swatch dots that recolour the scene
    (one CSS variable change per click, not per frame), an "Add" button that drops a chip into a bag counter.
38. **Sticky stacked cards** (Cold Club steps, Ember & Crumb panels, Kiln). `position:sticky; top: calc(10vh + i*14px)`;
    as the next card arrives, the previous one `scale(1 to .94)` and an overlay layer goes to `opacity .35`.
39. **Morphing pill CTA** (Pappus waitlist, Slide to Confirm, Morph Pill Card). The pill's background is a separate
    layer that `scaleX`es to the input width (measured once); label crossfades to the input; success = a check drawn
    with a `scaleX` stroke + colour layer fade. Rotating circular text badge (SVG `textPath`, CSS `rotate` 20s linear)
    for "Order / Book" stamps.
40. **Living footer with a full wordmark** (Naiade, Sykea, Radish, Hark, Cetus). Full-bleed photo with gentle motion
    (slow scale + a light shader or particles), link columns in the empty area, and the brand name set to fit the full
    width (fit-text measured once). Unlike Scrolltide, do not crop the wordmark off the bottom (our letters-never-cut
    rule): let it sit fully visible on the edge.

---

## 6. Recipe snippets (our own code, starting points)

```js
// cached measurement + one loop
const stages = [...document.querySelectorAll('[data-stage]')].map(el => ({ el, top: 0, h: 0, p: 0, cur: 0 }));
let vh = innerHeight, lastW = innerWidth, dirty = true;
const coarse = matchMedia('(pointer: coarse)').matches;
function measure() {
  if (innerWidth !== lastW) { vh = innerHeight; lastW = innerWidth; }
  for (const s of stages) { let t = 0, n = s.el; while (n) { t += n.offsetTop; n = n.offsetParent; } s.top = t; s.h = s.el.offsetHeight; }
  dirty = true;
}
new ResizeObserver(measure).observe(document.body);
addEventListener('scroll', () => dirty = true, { passive: true });
function frame() {
  let moving = false; const y = scrollY;
  for (const s of stages) {
    s.p = Math.min(1, Math.max(0, (y - s.top) / (s.h - vh)));
    s.cur = coarse ? s.p : s.cur + (s.p - s.cur) * 0.12;
    if (Math.abs(s.p - s.cur) > 1e-4) moving = true;
    if (dirty || moving) s.el.__render?.(s.cur);
  }
  dirty = false; requestAnimationFrame(frame);
}
```

```js
// transform-only wipe (effect 13): outer moves in, inner moves the opposite way
function wipe(outer, inner, t) { // t 0..1
  const x = (1 - t) * 100;
  outer.style.transform = `translate3d(${x}%,0,0)`;
  inner.style.transform = `translate3d(${-x}%,0,0)`;
}
// circle reveal (effect 15): circle scaled s, content counter-scaled 1/s around the same origin
function circle(circleEl, contentEl, t) {
  const s = Math.max(0.001, t * t);
  circleEl.style.transform = `translate(-50%,-50%) scale(${s})`;
  contentEl.style.transform = `scale(${1 / s})`;
}
```

```css
/* odometer digit (effect 12) */
.digit { display:inline-block; height:1em; line-height:1; overflow:hidden; vertical-align:top; }
.digit > span { display:block; transition: transform .7s cubic-bezier(.2,.8,.2,1); }
/* JS: col.style.transform = `translateY(${-d}em)` where the column holds 0..9 stacked */
```

---

## 7. Fonts seen and Google Fonts equivalents

- Didone / Bodoni wordmarks (Valente, Naiade, Noctis): **Bodoni Moda**, **Playfair Display**, **Gloock**.
- High-contrast serif with italic accent (Envoi, Sepal, Platen, Ember & Crumb, Lysning): **Instrument Serif**,
  **Fraunces**, **Newsreader**, **Cormorant Garamond**, **DM Serif Display**, **Young Serif**.
- Ultra-condensed display (Apricity, Mire, Heel & Crown, Oddball, Midnight Sun): **Anton**, **Bebas Neue**,
  **Big Shoulders Display**, **Antonio**, **League Gothic**, **Oswald**.
- Wide / extended (Selene, Kael-9, Earshot, Marlin): **Unbounded**, **Syncopate**, **Michroma**, **Archivo** (wdth
  axis), **Krona One**.
- Grotesk body/UI: **Inter Tight**, **Space Grotesk**, **Bricolage Grotesque**, **Familjen Grotesk**, **Schibsted
  Grotesk**, **Manrope**, **Hanken Grotesk**.
- Mono microtype: **JetBrains Mono**, **IBM Plex Mono**, **DM Mono**, **Space Mono**.
- Accents: blackletter **UnifrakturMaguntia** (Aerflora), pixel **Silkscreen** / **Pixelify Sans** (Mitten), typewriter
  **Courier Prime** (Lacuna), puffy rounded **Fredoka** (Goldie).

## 8. Palettes that worked
- Cream + near-black + one hot accent (Heel & Crown, Perch, Platen red full stop).
- Two-colour poster pairs that swap (Apricity: plum/butter, indigo/butter, lilac/black).
- Deep forest green + cream (Heliotrope), black + teal + cream (Naiade), oxblood + gold + cream (Valmora), cobalt +
  orange (Cold Club), crimson + cream (Either), saturated yellow + white (Goldie), mint/celadon monochrome (Seve),
  rice paper + violet ink (Murasaki).

## 9. Quick checklist to "out-perform Scrolltide" on each demo
1. A concept, not an effect: the brand's product turned into the page's mechanic (like the burger ticket).
2. Hero = depth sandwich or split word + real photo + italic accent + instrument frame + one live detail.
3. Intro is a short pinned stage that glides to a stop when the headline is in (`data-stop-y`).
4. 3-6 chapters, numbered, each with one transform-only transition from section 5.2.
5. One commerce/real-number moment (price, specs, hours, menu) and one tactile control.
6. Designed 390px layout (not stacked desktop), no cursor dependence, under 3 MB, no preloader.
7. Specific copy, no fake proof, letters never cut, reduced-motion final states.
