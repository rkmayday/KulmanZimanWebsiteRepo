<?php
defined('ABSPATH') || exit;
if (!class_exists('WooCommerce')) return;
/* page frame for shop pages */
remove_action('woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10);
remove_action('woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10);
add_action('woocommerce_before_main_content', fn() => print('<div class="wrap shop">'), 10);
add_action('woocommerce_after_main_content', fn() => print('</div>'), 10);
remove_action('woocommerce_sidebar', 'woocommerce_get_sidebar', 10);
add_filter('woocommerce_breadcrumb_defaults', fn($d) => ['delimiter' => '<span aria-hidden="true">/</span>', 'wrap_before' => '<nav class="crumb" aria-label="Breadcrumb">', 'wrap_after' => '</nav>', 'home' => 'Home'] + $d);
add_filter('woocommerce_product_description_heading', '__return_empty_string');
add_filter('woocommerce_output_related_products_args', fn($a) => ['posts_per_page' => 4, 'columns' => 4] + $a);
add_filter('loop_shop_per_page', fn() => 24, 30);

/* long search-style product names get a clean short one on the page; the full name stays in WooCommerce and for Google */
function psp_key($p) { static $s = null; $s ??= array_map(fn($m) => $m[0], psp_map()); return array_search($p->get_sku(), $s, true) ?: ''; }
function psp_name($p) {
	$k = psp_key($p); if (!$k) return $p->get_name();
	$n = psp_map()[$k][1];
	return psp_is_pad($k) ? "Sleep pad, $n" : (str_starts_with($k, 'r-') ? "Replacement pad, $n" : $n);
}
function psp_is_pad($k) { return in_array($k, ['single', 'twin', 'xl', 'dbl', 'queen', 'king'], true); }

/* product cards in every list */
remove_action('woocommerce_shop_loop_item_title', 'woocommerce_template_loop_product_title', 10);
add_action('woocommerce_shop_loop_item_title', function () { global $product; echo '<h2 class="woocommerce-loop-product__title">' . esc_html(psp_name($product)) . '</h2>'; }, 10);

/* related products: only the ones the store sells today, never an old copy with other prices */
add_filter('woocommerce_related_products', function ($ids, $id) {
	$me = wc_get_product($id); $k = $me ? psp_key($me) : ''; if (!$k) return $ids;
	$set = psp_is_pad($k) ? ['unit', 'tube', 'split', 'multi', 'lumbar', 'knee'] : ['queen', 'king', 'tube', 'split', 'multi', 'lumbar'];
	$o = []; foreach ($set as $s) if ($s !== $k && ($g = psp_good($s)) && $g->buy) $o[] = $g->id;
	return $o ?: $ids;
}, 20, 2);

/* the drawer */
function psp_drawer_list() {
	$c = WC()->cart; $n = $c ? $c->get_cart_contents_count() : 0; $o = '';
	$sv = fn($p) => '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="' . $p . '" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
	if ($n) foreach ($c->get_cart() as $key => $i) {
		$p = $i['data']; if (!$p || !$p->exists() || $i['quantity'] < 1) continue; $t = esc_html(psp_name($p));
		$o .= '<li data-key="' . esc_attr($key) . '"><div>' . $p->get_image('woocommerce_thumbnail', ['alt' => '']) . '<div><strong>' . $t . '</strong><div class="qt"><button type="button" data-q="-1" aria-label="One less: ' . $t . '">' . $sv('M2 7h10') . '</button><span>' . (int) $i['quantity'] . '</span><button type="button" data-q="1" aria-label="One more: ' . $t . '">' . $sv('M2 7h10M7 2v10') . '</button></div></div><span class="mny">' . wp_kses_post($c->get_product_subtotal($p, $i['quantity'])) . '</span></div></li>';
	}
	return '<div class="dl" data-n="' . $n . '" data-sum="' . esc_attr($c ? html_entity_decode(wp_strip_all_tags($c->get_cart_subtotal())) : '') . '"><ul>' . $o . '</ul>' . ($n ? '' : '<p class="de">Nothing in here yet.</p>') . '</div>';
}
add_filter('woocommerce_add_to_cart_fragments', function ($f) { $f['div.dl'] = psp_drawer_list(); return $f; });
add_action('wc_ajax_psp_qty', function () {
	$k = wc_clean(wp_unslash($_POST['key'] ?? '')); $q = min(99, absint($_POST['qty'] ?? 0)); $i = WC()->cart->get_cart_item($k);
	if ($i) { $max = $i['data']->get_max_purchase_quantity(); WC()->cart->set_quantity($k, $max > 0 ? min($q, $max) : $q); }
	WC_AJAX::get_refreshed_fragments();
});

/* the same short names in the cart, at checkout and on receipts on the site */
add_filter('woocommerce_cart_item_name', function ($n, $i) { $p = $i['data'] ?? null; if (!$p || !psp_key($p)) return $n; $u = psp_good(psp_key($p))->url ?? $p->get_permalink(); return is_checkout() ? esc_html(psp_name($p)) : '<a href="' . esc_url($u) . '">' . esc_html(psp_name($p)) . '</a>'; }, 20, 2);
add_filter('the_title', fn($t, $id = 0) => $id && in_the_loop() && function_exists('is_order_received_page') && is_order_received_page() && (int) $id === wc_get_page_id('checkout') ? 'Thank you.' : $t, 10, 2);
/* product page */
remove_action('woocommerce_single_product_summary', 'woocommerce_template_single_title', 5);
remove_action('woocommerce_single_product_summary', 'woocommerce_template_single_rating', 10);
remove_action('woocommerce_single_product_summary', 'woocommerce_template_single_meta', 40);
add_action('woocommerce_single_product_summary', function () {
	global $product; $k = psp_key($product);
	echo '<h1 class="product_title">' . esc_html(psp_name($product)) . '</h1>';
}, 5);
add_filter('woocommerce_get_price_suffix', fn($s, $p = null) => $s, 10, 2);
add_action('woocommerce_single_product_summary', function () {
	global $product; $k = psp_key($product);
	if (psp_is_pad($k) || str_starts_with($k, 'r-')) {
		$set = psp_is_pad($k) ? ['single', 'twin', 'xl', 'dbl', 'queen', 'king'] : ['r-single', 'r-twin', 'r-xl', 'r-full', 'r-queen', 'r-king'];
		echo '<div class="sz"><p>Size</p><ul>';
		foreach ($set as $s) if ($g = psp_good($s)) echo '<li><a href="' . esc_url($g->url) . '"' . ($s === $k ? ' aria-current="page"' : '') . '>' . esc_html($g->name) . '</a></li>';
		echo '</ul></div>';
	}
}, 25);
add_action('woocommerce_single_product_summary', function () {
	global $product; if ((float) $product->get_price() >= 200 && $product->is_in_stock() && !$product->is_type('variable')) echo '<p class="four">Or 4 interest-free payments of ' . esc_html(psp_fmt(wc_get_price_to_display($product) / 4)) . '</p>';
}, 11);
add_action('woocommerce_single_product_summary', function () {
	echo '<ul class="sure"><li><strong>Free shipping</strong><span>On every order</span></li><li><strong>30 days to try it</strong><span>Full refund, you pay return shipping</span></li><li><strong>2-year warranty</strong><span>On the control unit, 1 year on the pad and hose</span></li></ul>';
}, 45);
/* facts for the sleep pads, from his own size list */
function psp_specs($k) {
	$d = ['twin' => '75 × 38 in', 'xl' => '80 × 38 in', 'dbl' => '75 × 53 in', 'queen' => '80 × 60 in', 'king' => '80 × 76 in'];
	if (!psp_is_pad($k)) return [];
	$two = in_array($k, ['queen', 'king'], true);
	return array_filter(['Pad size' => $d[$k] ?? '', 'Zones' => $two ? 'Two, one for each side of the bed' : 'One', 'Temperature' => '55°F to 118°F', 'Sound' => 'About 40 dBa', 'Power' => 'About 80 watts per control unit', 'In the box' => $two ? 'Pad, 2 control units, 2 tubes, 2 remotes' : 'Pad, control unit, tube, remote']);
}
/* the store's own product pages are ordinary pages with a product inside: give them everything a product page gets */
function psp_has_product($id = 0) { $p = get_post($id ?: get_queried_object_id()); return $p && $p->post_type === 'page' && has_shortcode($p->post_content, 'product_page'); }
add_filter('body_class', function ($c) { if (is_page() && psp_has_product()) $c[] = 'has-product'; return $c; });
/* old descriptions carry a note meant for whoever wrote them */
add_filter('the_content', fn($c) => preg_replace('/<h([1-6])[^>]*>[^<]*(?:<[^>]+>[^<]*)*?EEAT REINFORCEMENT BLOCK(?:[^<]|<(?!\/h\1))*<\/h\1>/iu', '', $c) ?? $c, 98);
