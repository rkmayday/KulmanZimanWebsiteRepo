<?php
/* Template Name: Warranty, returns and reliability */
$W = [
 'leaks' => ['Leaks and care', [
  ['What happens if my pad leaks?', psp_get('Leaks and care|if_it_leaks', 'If the pad leaks during its warranty period, we replace it. Contact us and we will take care of it.')],
  ['What should I do first?', psp_get('Leaks and care|what_to_do', 'Turn the control unit off, unplug it, and take the pad off the bed. Then call or message us with your order details and we will arrange the replacement.')],
  ['How do I look after the pad and tube?', psp_get('Leaks and care|maintenance', 'Check the tube now and then for wear, cracks or poor circulation. If you notice any of those, the extension tube can be replaced on its own. The manual covers cleaning and storage.')]]],
 'warranty' => ['Warranty', [
  ['How long is the warranty?', psp_get('Warranty|how_long', 'The control unit is covered for two years from the date you bought it. The pad and connecting hose are covered for one year on orders placed on or after December 24, 2026. Earlier orders keep the cover they were sold with.')],
  ['What does it cover?', psp_get('Warranty|what_it_covers', 'Defects in materials or workmanship under normal use, for the original buyer.')],
  ['What is not covered?', psp_get('Warranty|not_covered', 'Commercial use, improper maintenance, damage from misuse or accidents, use outside the country where it was bought, and pads bought from someone who is not an authorized dealer.')]]],
 'support' => ['Support and shipping', [
  ['How do I reach you?', psp_get('Support and shipping|reach', 'Call 1-888-535-7446, email info@perfectsleeppad.com, or use the form on our contact page.')],
  ['How soon will my order ship?', psp_get('Support and shipping|shipping_time', 'Orders ship within two days.')],
  ['What does shipping cost?', psp_get('Support and shipping|shipping_cost', 'Shipping is free on every order.')]]],
 'returns' => ['Returns and refunds', [
  ['Can I return it if I don’t like it?', psp_get('Returns and refunds|can_i_return', 'Yes. Return it within 30 days of receiving it and you get a full refund.')],
  ['How do I start a return?', psp_get('Returns and refunds|how_to_return', 'Contact us before you send it back, and we will tell you where to ship it.')],
  ['Who pays for return shipping?', psp_get('Returns and refunds|return_shipping', 'You do. The refund covers the full price you paid for the product.')]]],
 'heat' => ['Heating and cooling', [
  ['How cold and how warm does it go?', psp_get('Heating and cooling|range', 'From 55°F up to 118°F, one degree at a time.')],
  ['Can each side of the bed be different?', psp_get('Heating and cooling|two_sides', 'Yes, with the Queen and King. They have two zones, each with its own control unit and remote.')],
  ['How loud is it?', psp_get('Heating and cooling|sound', 'About 40 dBa, close to a desktop computer fan.')]]],
];
add_action('wp_head', fn() => psp_faq_schema(array_merge(...array_map(fn($s) => $s[1], array_values($W)))));
get_header(); ?>
<section class="lead"><div class="wrap">
 <h1><?php psp('Top of the page|title', 'Warranty, returns and reliability.') ?></h1>
 <p class="lede"><?php psp('Top of the page|intro', 'What we cover, for how long, and what happens if something goes wrong.') ?></p>
 <div class="cover rv" role="img" aria-label="How long each promise lasts"><div style="--v:1"><b><?php psp('The coverage bars|unit_name', 'Control unit') ?></b><span><i></i></span><em><?php psp('The coverage bars|unit', '2 years') ?></em></div><div style="--v:<?php echo esc_attr((float) psp_get('The coverage bars|pad_days', '365') / 730) ?>"><b><?php psp('The coverage bars|pad_name', 'Pad and hose') ?></b><span><i></i></span><em><?php psp('The coverage bars|pad', '1 year') ?></em></div><div style="--v:.0411"><b><?php psp('The coverage bars|refund_name', 'Full refund') ?></b><span><i></i></span><em><?php psp('The coverage bars|refund', '30 days') ?></em></div></div>
</div></section>
<section class="plain"><div class="wrap rgr"><nav class="rail" aria-label="On this page"><?php foreach ($W as $id => $s): ?><a href="#<?php echo $id ?>"><?php echo esc_html($s[0]) ?></a><?php endforeach ?><a href="#reviews-w">Customer reviews</a></nav><div>
 <?php foreach ($W as $id => $s): ?><div class="qa" id="<?php echo $id ?>"><h2><?php echo esc_html($s[0]) ?></h2><?php foreach ($s[1] as [$q, $a]): ?><h3><?php echo esc_html($q) ?></h3><p><?php echo wp_kses_post($a) ?></p><?php endforeach ?></div><?php endforeach ?>
 <div class="qa" id="reviews-w"><h2>Customer reviews</h2><div class="rgrid sm"><?php $GLOBALS['psp_page'] = psp_home_id(); $r = psp_reviews(); $GLOBALS['psp_page'] = 0; echo psp_figs(array_values(array_filter($r, fn($x) => preg_match('/service|years|quality|reliab/i', $x[0]))) ?: array_slice($r, 0, 4)) ?></div><p><a class="lnk" href="<?php echo esc_url(home_url('/cooling-pad-heating-pad-the-perfect-sleep-pad/')) ?>">Read all the reviews</a></p></div>
</div></div></section>
<?php get_footer();
