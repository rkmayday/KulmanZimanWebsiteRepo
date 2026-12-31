<?php
defined('ABSPATH') || exit;
define('PSP_VER', wp_get_theme()->get('Version'));
foreach (['settings', 'fields', 'goods', 'blocks', 'woo', 'schema', 'contact', 'legacy', 'setup'] as $f) require get_theme_file_path("inc/$f.php");

add_action('after_setup_theme', function () {
	add_theme_support('title-tag');
	add_theme_support('post-thumbnails');
	add_theme_support('automatic-feed-links');
	add_theme_support('responsive-embeds');
	add_theme_support('html5', ['search-form', 'gallery', 'caption', 'style', 'script']);
	add_theme_support('woocommerce', ['thumbnail_image_width' => 640, 'single_image_width' => 1100]);
	add_theme_support('wc-product-gallery-lightbox');
	add_theme_support('wc-product-gallery-slider');
	register_nav_menus(['left' => 'Top menu, left side', 'right' => 'Top menu, right side', 'learn' => 'Footer: Learn', 'support' => 'Footer: Support', 'shop' => 'Footer: Shop', 'company' => 'Footer: Company']);
});

/* the home page effects only load on pages that use them */
function psp_asset($f) { return get_theme_file_uri("assets/$f") . '?v=' . PSP_VER; }
add_action('wp_enqueue_scripts', function () {
	wp_enqueue_style('psp', get_theme_file_uri('assets/site.css'), [], PSP_VER);
	wp_enqueue_style('psp-inner', get_theme_file_uri('assets/inner.css'), ['psp'], PSP_VER);
	wp_enqueue_script('psp', get_theme_file_uri('assets/site.js'), [], PSP_VER, ['in_footer' => true, 'strategy' => 'defer']);
	$on = function_exists('WC');
	wp_localize_script('psp', 'PSP', [
		'video' => psp_opt('video'), 'goods' => $on ? psp_goods_js() : new stdClass, 'cur' => $on ? get_woocommerce_currency() : 'USD',
		'ajax' => $on ? WC_AJAX::get_endpoint('%%endpoint%%') : '',
	]);
}, 20);
/* the store strips version numbers from file addresses, so browsers kept old styles for a year after an update: put ours back last */
foreach (['style_loader_src', 'script_loader_src'] as $f) add_filter($f, fn($u) => is_string($u) && strpos($u, '/themes/' . get_template() . '/assets/') !== false ? strtok($u, '?') . '?v=' . PSP_VER : $u, PHP_INT_MAX);
add_action('wp_head', function () {
	echo '<link rel="preload" href="' . esc_url(get_theme_file_uri('assets/img/outfit.woff2')) . '" as="font" type="font/woff2" crossorigin>' . "\n";
	if (!has_site_icon()) echo '<link rel="icon" type="image/png" href="' . esc_url(get_theme_file_uri('assets/img/icon.png')) . '">' . "\n";
}, 2);

/* menus: his own once he makes them in Appearance > Menus, these until then */
function psp_menu($loc, $class = '') {
	static $d = null;
	$d ??= json_decode(file_get_contents(get_theme_file_path('inc/menus.json')), true);
	$locs = get_nav_menu_locations(); $out = '';
	$items = !empty($locs[$loc]) ? array_map(fn($i) => [$i->url, $i->title], wp_get_nav_menu_items($locs[$loc]) ?: []) : array_map(fn($i) => [home_url($i[0]), $i[1]], $d[$loc] ?? []);
	foreach ($items as [$u, $t]) $out .= $class === 'li' ? '<li><a href="' . esc_url($u) . '">' . esc_html($t) . '</a></li>' : '<a href="' . esc_url($u) . '"' . ($class ? ' class="' . esc_attr($class) . '"' : '') . '>' . esc_html($t) . '</a>';
	return $out;
}
function psp_lists() {
	$o = '';
	foreach (['learn' => 'Learn', 'support' => 'Support', 'shop' => 'Shop', 'company' => 'Company'] as $k => $t) $o .= "<div><h3>$t</h3><ul>" . psp_menu($k, 'li') . '</ul></div>';
	return $o;
}
function psp_svg($n) {
	static $s = null;
	$s ??= json_decode(file_get_contents(get_theme_file_path('inc/icons.json')), true);
	return $s[$n] ?? '';
}
/* old pages may still hold the previous builder's codes: never show raw [codes] to a visitor */
add_filter('the_content', function ($c) {
	return is_admin() ? $c : preg_replace('/\[\/?(?:affiliate_area|affiliate_login|affiliate_registration|trustindex|smartslider3|vc_[a-z_]+|rev_slider)\b[^\]]*\]/i', '', $c);
}, 99);
add_filter('get_the_excerpt', fn($t) => preg_replace('/^[\s:;,.\x{2013}\x{2014}-]+/u', '', (string) $t) ?? $t, 99);
add_filter('excerpt_length', fn() => 24);
add_filter('excerpt_more', fn() => '...');
