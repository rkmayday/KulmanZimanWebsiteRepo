<?php
defined('ABSPATH') || exit;
/* WooCommerce only prints product data for Google on its own product addresses. The store's main pads live on ordinary
   pages, so without this none of them had a name, price or stock that Google and AI search could read. */
add_filter('woocommerce_structured_data_type_for_page', function ($t) { if (is_page() && psp_has_product()) $t[] = 'product'; return $t; });
add_filter('woocommerce_structured_data_product', function ($m, $p) {
	$m['brand'] = ['@type' => 'Brand', 'name' => 'Perfect Sleep Pad'];
	return $m;
}, 10, 2);
/* question pages: the markup is made from the same words that are on the page */
function psp_faq_schema($rows) {
	$q = array_map(fn($r) => ['@type' => 'Question', 'name' => wp_strip_all_tags($r[0]), 'acceptedAnswer' => ['@type' => 'Answer', 'text' => wp_strip_all_tags($r[1])]], $rows);
	echo '<script type="application/ld+json">' . wp_json_encode(['@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => array_values($q)], JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . "</script>\n";
}
