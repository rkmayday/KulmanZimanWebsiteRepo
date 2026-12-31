<?php
defined('ABSPATH') || exit;
/* The older pages and articles were written with WPBakery 5 (2016), which newer PHP versions can break. While that plugin is on, it
   draws them. If it is ever switched off, these small stand-ins keep every one of those pages readable, in this theme's style. */
add_action('init', function () {
	if (shortcode_exists('vc_row')) return;
	$in = fn($c) => do_shortcode(shortcode_unautop(trim((string) $c)));
	$link = function ($s) { $o = []; foreach (explode('|', (string) $s) as $p) { [$k, $v] = array_pad(explode(':', $p, 2), 2, ''); $o[$k] = rawurldecode($v); } return $o; };
	$row = fn($a, $c = '') => '<div class="vrow">' . $in($c) . '</div>';
	$col = function ($a, $c = '') use ($in) { $w = $a['width'] ?? '1/1'; [$x, $y] = array_map('intval', explode('/', $w) + [1 => 1]); return '<div class="vcol" style="--c:' . ($y ? round(12 * $x / $y) : 12) . '">' . $in($c) . '</div>'; };
	foreach (['vc_row', 'vc_row_inner', 'vc_section'] as $t) add_shortcode($t, $row);
	foreach (['vc_column', 'vc_column_inner'] as $t) add_shortcode($t, $col);
	add_shortcode('vc_column_text', fn($a, $c = '') => '<div class="vt">' . do_shortcode(shortcode_unautop(wpautop(preg_replace('/^<\/p>|<p>$/', '', trim((string) $c))))) . '</div>');
	add_shortcode('vc_custom_heading', function ($a) use ($link) {
		$t = preg_match('/tag:(h[1-6]|p|div)/', $a['font_container'] ?? '', $m) ? $m[1] : 'h2'; $l = $link($a['link'] ?? ''); $x = wp_kses_post($a['text'] ?? '');
		return "<$t>" . (!empty($l['url']) ? '<a href="' . esc_url($l['url']) . '">' . $x . '</a>' : $x) . "</$t>";
	});
	$img = fn($id, $s = 'large') => ctype_digit((string) $id) ? wp_get_attachment_image((int) $id, in_array($s, ['thumbnail', 'medium', 'medium_large', 'large', 'full'], true) ? $s : 'large') : '';
	add_shortcode('vc_single_image', function ($a) use ($img) { $i = $img($a['image'] ?? '', $a['img_size'] ?? 'large'); $u = $a['link'] ?? $a['img_link'] ?? ''; return $i ? '<figure>' . ($u ? '<a href="' . esc_url($u) . "\">$i</a>" : $i) . '</figure>' : ''; });
	add_shortcode('vc_gallery', fn($a) => '<div class="vg">' . implode('', array_map($img, explode(',', $a['images'] ?? ''))) . '</div>');
	add_shortcode('vc_images_carousel', fn($a) => '<div class="vg">' . implode('', array_map($img, explode(',', $a['images'] ?? ''))) . '</div>');
	foreach (['vc_btn', 'vc_button', 'vc_button2', 'vc_cta'] as $t) add_shortcode($t, function ($a, $c = '') use ($link, $in) { $l = $link($a['link'] ?? ''); $u = $l['url'] ?? ($a['href'] ?? ''); $n = $a['title'] ?? $l['title'] ?? 'Read more'; return $in($c) . ($u ? '<p><a class="btn" href="' . esc_url($u) . '">' . esc_html($n) . '</a></p>' : ''); });
	add_shortcode('vc_video', fn($a) => !empty($a['link']) ? '<div class="vv">' . (wp_oembed_get($a['link']) ?: '<a href="' . esc_url($a['link']) . '">Watch the video</a>') . '</div>' : '');
	add_shortcode('vc_raw_html', fn($a, $c = '') => do_shortcode(rawurldecode((string) base64_decode(wp_strip_all_tags((string) $c)))));
	add_shortcode('vc_separator', fn() => '<hr>'); add_shortcode('vc_text_separator', fn($a) => '<h3>' . esc_html($a['title'] ?? '') . '</h3>'); add_shortcode('vc_empty_space', fn() => '');
	$sec = fn($a, $c = '') => '<details><summary>' . esc_html($a['title'] ?? 'More') . '</summary><div>' . $in($c) . '</div></details>';
	foreach (['vc_toggle', 'vc_tta_section', 'vc_accordion_tab', 'vc_tab'] as $t) add_shortcode($t, $sec);
	foreach (['vc_tta_accordion', 'vc_tta_tabs', 'vc_tta_tour', 'vc_tta_pageable', 'vc_accordion', 'vc_tabs', 'vc_tour'] as $t) add_shortcode($t, fn($a, $c = '') => $in($c));
}, 99);
