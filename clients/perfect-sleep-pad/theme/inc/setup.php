<?php
defined('ABSPATH') || exit;
/* Appearance > Site setup: one button puts the new designs on the right pages, one puts everything back, and a report lists
   what is on this site (no passwords, keys, customers or orders in it). */
function psp_setup_pages() { return ['sleeping-pads' => 'sleep-pads', 'how-it-works-benefits-of-the-perfect-sleep-pad-vs-chili-technology' => 'how-it-works', 'cooling-pad-heating-pad-the-perfect-sleep-pad' => 'reviews', 'contact' => 'contact', 'the-perfect-sleep-pad-news' => 'articles']; }
function psp_setup_list() {
	$o = [['Home', (int) get_option('page_on_front'), 'home']];
	foreach (psp_setup_pages() as $s => $t) { $p = get_page_by_path($s); $o[] = [$s, $p ? $p->ID : 0, $t]; }
	return $o;
}
add_action('admin_menu', fn() => add_theme_page('Site setup', 'Site setup', 'switch_themes', 'psp-setup', 'psp_setup_screen'));
add_action('after_switch_theme', fn() => set_transient('psp_go_setup', 1, 300));
add_action('admin_init', function () { if (get_transient('psp_go_setup') && current_user_can('switch_themes') && !wp_doing_ajax()) { delete_transient('psp_go_setup'); wp_safe_redirect(admin_url('themes.php?page=psp-setup')); exit; } });
add_action('admin_post_psp_setup', function () {
	if (!current_user_can('switch_themes')) wp_die('Not allowed.'); check_admin_referer('psp_setup');
	$undo = isset($_POST['undo']); $was = (array) get_option('psp_setup_was', []);
	if ($undo) { foreach ($was as $id => $t) $t === '' ? delete_post_meta($id, '_wp_page_template') : update_post_meta($id, '_wp_page_template', $t); delete_option('psp_setup_was'); }
	else {
		foreach (psp_setup_list() as [$n, $id, $t]) if ($id) { if (!isset($was[$id])) $was[$id] = (string) get_post_meta($id, '_wp_page_template', true); update_post_meta($id, '_wp_page_template', "pages/$t.php"); }
		update_option('psp_setup_was', $was, false);
	}
	if (function_exists('rocket_clean_domain')) rocket_clean_domain(); wp_cache_flush();
	wp_safe_redirect(admin_url('themes.php?page=psp-setup&done=' . ($undo ? 'undo' : '1'))); exit;
});
function psp_setup_report() {
	require_once ABSPATH . 'wp-admin/includes/plugin.php'; $l = [];
	$l[] = 'WordPress ' . get_bloginfo('version') . ' | PHP ' . PHP_VERSION . ' | WooCommerce ' . (defined('WC_VERSION') ? WC_VERSION : 'missing') . ' | theme ' . wp_get_theme()->get('Version') . ' | ' . home_url();
	$l[] = "\nPAGES"; foreach (psp_setup_list() as [$n, $id, $t]) $l[] = ($id ? 'ok      ' : 'MISSING ') . "$n -> " . ($id ? (get_post_meta($id, '_wp_page_template', true) ?: 'default') : $t);
	if (function_exists('WC')) {
		$l[] = "\nPRODUCTS WE LINK TO"; $known = [];
		foreach (psp_map() as $k => $m) { $known[] = $m[0]; $g = psp_good($k); $l[] = ($g ? 'ok      ' : 'MISSING ') . "$m[0] $m[1]" . ($g ? ' | ' . $g->price . ' ' . get_woocommerce_currency() . ($g->buy ? '' : ' | cannot be bought') . ' | ' . wp_make_link_relative($g->url) : ''); }
		$l[] = "\nOTHER PRODUCTS"; foreach (wc_get_products(['limit' => 100, 'status' => ['publish', 'draft', 'private']]) as $p) if (!in_array($p->get_sku(), $known, true)) $l[] = '#' . $p->get_id() . ' ' . ($p->get_sku() ?: 'no SKU') . ' | ' . $p->get_name() . ' | ' . $p->get_type() . ' | ' . $p->get_status();
		$l[] = "\nPAYMENTS"; foreach (WC()->payment_gateways()->payment_gateways() as $g) if ($g->enabled === 'yes') $l[] = $g->id . ' | ' . wp_strip_all_tags($g->get_method_title());
		foreach (['cart', 'checkout'] as $p) { $c = get_post(wc_get_page_id($p)); $l[] = "$p page: " . (!$c ? 'MISSING' : (has_block("woocommerce/$p", $c) ? 'block' : 'classic')); }
	}
	$l[] = "\nPLUGINS"; $up = get_site_transient('update_plugins'); foreach (get_plugins() as $f => $p) $l[] = (is_plugin_active($f) ? 'on  ' : 'off ') . $p['Name'] . ' ' . $p['Version'] . (isset($up->response[$f]) ? ' -> ' . $up->response[$f]->new_version : '');
	return implode("\n", $l);
}
function psp_setup_screen() {
	$done = $_GET['done'] ?? ''; $on = (bool) get_option('psp_setup_was');
	echo '<div class="wrap"><h1>Site setup</h1>';
	if ($done) echo '<div class="notice notice-success"><p>' . ($done === 'undo' ? 'Every page is back to the design it had before.' : 'Done. The new designs are on.') . ' <a href="' . esc_url(home_url('/')) . '" target="_blank">See the site</a></p></div>';
	echo '<p style="font-size:15px;max-width:46em">Puts the new designs on the Home, Sleep Pads, How It Works, Reviews, Contact and Articles pages. Nothing is deleted: the old text stays saved, and the second button puts it all back.</p><form method="post" action="' . esc_url(admin_url('admin-post.php')) . '"><input type="hidden" name="action" value="psp_setup">';
	wp_nonce_field('psp_setup'); echo '<p><button class="button button-primary button-hero" name="go" value="1">Turn on the new designs</button> ' . ($on ? '<button class="button button-hero" name="undo" value="1">Put the old ones back</button>' : '') . '</p></form>';
	echo '<h2>Report</h2><p>Click in the box, copy everything and send it to Ziman Sites. It has no passwords, customers or orders in it.</p><textarea readonly onclick="this.select()" style="width:100%;max-width:1000px;height:420px;font:13px/1.5 monospace">' . esc_textarea(psp_setup_report()) . '</textarea></div>';
}
