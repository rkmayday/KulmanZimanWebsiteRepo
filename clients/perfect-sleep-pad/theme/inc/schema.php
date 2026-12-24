<?php
defined('ABSPATH') || exit;
/* WooCommerce only prints product data for Google on its own product addresses. The store's main pads live on ordinary
   pages, so without this none of them had a name, price or stock that Google and AI search could read. */
add_filter('woocommerce_structured_data_type_for_page', function ($t) { if (is_page() && psp_has_product()) $t[] = 'product'; return $t; });
add_filter('woocommerce_structured_data_product', function ($m, $p) {
	$m['brand'] = ['@type' => 'Brand', 'name' => 'Perfect Sleep Pad'];
	$g = psp_good(psp_key($p)); /* point at the page people actually land on, not the address that redirects */
	if ($g) { $m['url'] = $g->url; foreach ($m['offers'] ?? [] as $i => $o) $m['offers'][$i]['url'] = $g->url; }
	return $m;
}, 10, 2);
/* question pages: the markup is made from the same words that are on the page */
function psp_faq_schema($rows) {
	$q = array_map(fn($r) => ['@type' => 'Question', 'name' => wp_strip_all_tags($r[0]), 'acceptedAnswer' => ['@type' => 'Answer', 'text' => wp_strip_all_tags($r[1])]], $rows);
	echo '<script type="application/ld+json">' . wp_json_encode(['@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => array_values($q)], JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . "</script>\n";
}
/* link previews and the tab icon: only when no SEO plugin or site icon already handles them */
add_action('wp_head', function () {
	if (!has_site_icon()) echo '<link rel="icon" href="' . esc_url(psp_url('icon.png')) . '">' . "\n";
	if (defined('WPSEO_VERSION') || defined('RANK_MATH_VERSION') || defined('AIOSEO_VERSION') || defined('SEOPRESS_VERSION')) return;
	$t = wp_get_document_title(); $d = is_singular() ? wp_trim_words(wp_strip_all_tags(get_the_excerpt(get_queried_object_id())), 28, '') : ''; $d = $d ?: 'A water-based cooling and heating pad for the mattress you already own, from 55°F to 118°F.';
	$i = is_singular('post') && has_post_thumbnail() ? get_the_post_thumbnail_url(null, 'large') : psp_url('share.jpg'); $u = is_singular() ? get_permalink() : home_url(add_query_arg([]));
	foreach (['og:type' => 'website', 'og:site_name' => 'Perfect Sleep Pad', 'og:title' => $t, 'og:description' => $d, 'og:url' => $u, 'og:image' => $i] as $k => $v) echo '<meta property="' . $k . '" content="' . esc_attr($v) . "\">\n";
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n" . '<meta name="description" content="' . esc_attr($d) . "\">\n";
}, 5);
