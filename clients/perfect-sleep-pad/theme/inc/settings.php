<?php
defined('ABSPATH') || exit;
/* Appearance > Customize > Store details */
function psp_opts() { return [
	'bar' => ['Text in the top bar', 'Free shipping on every order', 'text'],
	'sale' => ['Sale message above the menu (empty hides it)', '', 'text'],
	'sale_end' => ['Last day of the sale (it hides itself after this day)', '', 'date'],
	'phone' => ['Phone number', '1-888-535-7446', 'text'],
	'email' => ['Email address', 'info@perfectsleeppad.com', 'text'],
	'whatsapp' => ['WhatsApp number, with country code (empty hides the button)', '', 'text'],
	'us' => ['US address', '2501 Broadway, Buffalo, NY 14227, USA', 'text'],
	'ca' => ['Canadian address', '5787 Steeles Ave W, North York, ON M9L 2W3, Canada', 'text'],
	'video' => ['Home page video (link to an .mp4 in the Media Library)', 'https://www.perfectsleeppad.com/wp-content/uploads/2024/03/Perfectsleeppad-Banner-Video.mp4', 'url'],
	'news' => ['Newsletter form shortcode (empty hides that section)', '', 'text'],
]; }
function psp_opt($k) { return get_theme_mod("psp_$k", psp_opts()[$k][1]); }
add_action('customize_register', function ($c) {
	$c->add_section('psp', ['title' => 'Store details', 'priority' => 20]);
	foreach (psp_opts() as $k => [$l, $d, $t]) {
		$c->add_setting("psp_$k", ['default' => $d, 'sanitize_callback' => $t === 'url' ? 'esc_url_raw' : 'sanitize_text_field']);
		$c->add_control("psp_$k", ['label' => $l, 'section' => 'psp', 'type' => $t]);
	}
});
/* the sale strip: hides itself once the last day is over, in the store's own time zone */
function psp_sale() { $t = trim((string) psp_opt('sale')); $e = (string) psp_opt('sale_end'); return $t && (!preg_match('/^\d{4}-\d\d-\d\d$/', $e) || wp_date('Y-m-d') <= $e) ? $t : ''; }
function psp_tel() { return 'tel:+' . preg_replace('/\D/', '', psp_opt('phone')); }
function psp_wa() { $n = preg_replace('/\D/', '', psp_opt('whatsapp')); return $n ? "https://wa.me/$n" : ''; }
