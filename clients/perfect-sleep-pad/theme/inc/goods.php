<?php
defined('ABSPATH') || exit;
/* The products the designed pages talk about, found by SKU, so prices, stock and names always come from WooCommerce.
   key => [SKU, short name, address of its page, picture used in the design] */
function psp_map() { return [
	'single' => ['PSP08', 'Single', '/perfect-sleep-pad-single/', 'single.webp'], 'twin' => ['PSP09', 'Twin', '/perfect-sleep-pad-twin/', 'single.webp'],
	'xl' => ['PSP10', 'Twin XL', '/perfect-sleep-pad-twin-xl/', 'single.webp'], 'dbl' => ['PSP11', 'Double', '/perfect-sleep-pad-double/', 'single.webp'],
	'queen' => ['PSP12', 'Queen', '/perfect-sleep-pad-queen/', 'dual.webp'], 'king' => ['PSP13', 'King', '/perfect-sleep-pad-king/', 'dual.webp'],
	'unit' => ['PSP01', 'Control unit', '/replacement-control-unit-2/', 'unit.webp'], 'tube' => ['PSP14', 'Extension tube', '/extension-tube/', 'x-tube.webp'],
	'split' => ['PSP22', 'Splitter', '/splitter/', 'x-split.webp'], 'multi' => ['PSP20', 'Multi-use pad', '/multi-use-pad/', 'multi.webp'],
	'r-single' => ['PSP02', 'Single', '/replacement-pad-single/', 'x-pad.webp'], 'r-twin' => ['PSP03', 'Twin', '/replacement-pad-twin/', 'x-pad.webp'],
	'r-xl' => ['PSP04', 'Twin XL', '/replacement-pad-twin-xl/', 'x-pad.webp'], 'r-full' => ['PSP05', 'Full', '/full-replacement-pad/', 'x-pad.webp'],
	'r-queen' => ['PSP06', 'Queen', '/replacement-pad-queen/', 'x-pad.webp'], 'r-king' => ['PSP07', 'King', '/replacement-pad-king/', 'x-pad.webp'],
	'lumbar' => ['PSP19', 'Lumbar belt', '/lumbar-belt/', 'lumbar.webp'], 'knee' => ['PSP21', 'Knee pad', '/knee-pad/', 'knee.webp'],
	'foot' => ['PSP18', 'Foot pad', '/foot-pad/', 'foot.webp'], 'vest' => ['PSP16', 'Therapy vest', '/cooling-heating-vest/', 'vest.webp'],
	'pillow' => ['PSP16-1', 'Pillow cooling pad', '/pillow-cooling-pad/', 'x-pillow.webp'],
]; }
function psp_good($k) {
	static $c = [];
	if (array_key_exists($k, $c)) return $c[$k];
	$m = psp_map()[$k] ?? null; $id = $m && function_exists('wc_get_product_id_by_sku') ? wc_get_product_id_by_sku($m[0]) : 0; $p = $id ? wc_get_product($id) : null;
	if (!$p || $p->get_status() !== 'publish') return $c[$k] = null;
	return $c[$k] = (object) ['id' => $id, 'p' => $p, 'name' => $m[1], 'price' => (float) wc_get_price_to_display($p), 'buy' => $p->is_purchasable() && $p->is_in_stock(), 'url' => psp_page_url($m[2], $p), 'img' => $m[3]];
}
function psp_page_url($path, $p) { $g = get_page_by_path(trim($path, '/')); return $g && $g->post_status === 'publish' ? get_permalink($g) : $p->get_permalink(); }
function psp_goods_js() {
	$o = [];
	foreach (array_keys(psp_map()) as $k) if ($g = psp_good($k)) $o[$k] = ['id' => $g->id, 'n' => $g->name, 'p' => $g->price, 'u' => $g->url, 'b' => $g->buy];
	return $o ?: new stdClass;
}
function psp_fmt($n) { return html_entity_decode(wp_strip_all_tags(wc_price($n, ['decimals' => fmod($n, 1) ? 2 : 0]))); }
function psp_money($k) { $g = psp_good($k); return $g ? '<span class="mny">' . esc_html(psp_fmt($g->price)) . '</span>' : ''; }
function psp_add($k, $t = 'Add to cart', $c = 'btn') {
	$g = psp_good($k); if (!$g) return '';
	return $g->buy ? '<button type="button" class="' . $c . ' add" data-id="' . esc_attr($k) . '" data-pid="' . $g->id . '">' . esc_html($t) . '</button>' : '<span class="out">Out of stock</span>';
}
/* USD / CAD: uses the currency plugin the store already runs. Without it there is one currency and no switch. */
function psp_cur() {
	$list = apply_filters('psp_currencies', class_exists('WOOMULTI_CURRENCY_Data') || class_exists('WOOMULTI_CURRENCY') ? ['USD', 'CAD'] : []);
	if (count($list) < 2) return '';
	$now = get_woocommerce_currency(); $o = '<div class="tabs cur" role="group" aria-label="Currency"><i class="lens" aria-hidden="true"></i>';
	foreach ($list as $c) $o .= '<button type="button" data-cur="' . esc_attr($c) . '" aria-pressed="' . ($c === $now ? 'true' : 'false') . '">' . esc_html($c) . '</button>';
	return $o . '</div>';
}
/* a page showing prices must never be stored in one currency and shown to someone using the other */
add_filter('rocket_cache_dynamic_cookies', fn($c) => array_merge((array) $c, ['wmc_current_currency']));
