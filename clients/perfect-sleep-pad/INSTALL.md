**Contact with this client: calls and email only. Texts to the number do not go through. Never promise to text anything.**
# Installing on the store (staging copy first, never the live site)
Start only on Ryder's go-ahead. Nothing here deletes his pages, products, articles or addresses.
1. SiteGround: full backup, then make a staging copy. Work only there.
2. `python3 clients/perfect-sleep-pad/make-theme.py out.zip`, then Appearance > Themes > Add New > Upload, and activate.
3. WordPress opens Appearance > Site setup by itself. Press "Turn on the new designs": it sets the template on all six pages below
   (the second button puts the old ones back). Copy the Report box and send it: pages, SKUs and prices, payment methods, plugins.
   If a page says MISSING, set it by hand: Pages > the page > Template. Old content stays saved underneath.
   Home = Home page; /sleeping-pads/ = Sleep pads; /how-it-works-...-chili-technology/ = How it works;
   /cooling-pad-heating-pad-the-perfect-sleep-pad/ = Reviews; /contact/ = Contact; /the-perfect-sleep-pad-news/ = Articles.
   Warranty page: he said "not yet" to the $50 page (Dec 24), so it is NOT in the theme. If he says yes, move extras/warranty.php to
   theme/pages/, rebuild, and use it facts confirmed by email Dec 24, 2026: pad and connecting
   hose one year, new orders only; control unit two years; leaking pad replaced only within the warranty; customer pays return shipping;
   ships within two days. Free shipping on every order confirmed for the US and Canada. His old guarantee page (/natural-sleep-remedies/), product
   pages and PDF manual may still say 90 days: find and fix those on staging, or they contradict the new page.
4. Appearance > Customize > Store details: phone, email, WhatsApp number, video, newsletter form shortcode.
5. Check SKUs match inc/goods.php, then prices in USD and CAD, in a private window with no cookies.
   WP Rocket saves Canadian prices and shows them to US visitors today; inc/goods.php keeps one saved copy per currency. Clear its cache.
6. Settings to look at: Yoast default share picture, payment buttons on product, cart and checkout, WooCommerce emails.
7. PHP update last. If WPBakery 5.0.1 breaks, switch it off: inc/legacy.php draws its pages.
8. Test an order in USD and CAD, show him, get his OK in writing, then (on Ryder's go-ahead) go live.
   Do NOT push the staging database over the live one: orders placed since the copy was made would be lost. Fresh backup, then either
   push files only and repeat the page and settings steps on live, or pause orders for a moment and re-copy first. Test an order after.

## Where it stands (Dec 30, 2026)
The DNS record is in and points to the right place (checked Dec 30). The copy still needs its own security certificate (step one in SiteGround), then
steps 2 to 7. Not live until: orders tested in USD and CAD, client OK in writing, second payment, and a fresh backup.

## Earlier (Dec 26, 2026)
Full backup and a password-protected private copy exist (made Dec 24 by the Claude extension in Ryder's Chrome). Waiting on the client to add one
DNS record at his registrar so the copy opens (asked Dec 24, 9 PM; follow up Monday Dec 28, 10 AM). Then steps 2 to 7 on the copy.
Another person has worked on this site before (older copies exist): do not touch those, ask the client.
Sale bars: he runs holiday sales, so the new design must show them. Today TWO plugins (Top Bar Pro and My Sticky Bar) print the same sale. Keep one,
check it does not cover our top bar with the currency switch, and fix its "2-Year Warranty" text (two years is the control unit only).
The live site keeps changing: compare it with the copy again before going live.
