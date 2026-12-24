<?php
defined('ABSPATH') || exit;
function psp_anchor($id) { return is_page_template('pages/home.php') || $id === 'sizes' && is_page_template('pages/sleep-pads.php') ? "#$id" : home_url("/#$id"); }
function psp_plus() { return '<i aria-hidden="true"></i>'; }
function psp_faq() {
	$r = psp_rows('Questions|faq', 'question,answer', 'faq'); if (is_front_page()) psp_faq_schema($r);
	foreach ($r as [$q, $a]) echo '<div class="q"><button type="button" aria-expanded="false">' . esc_html($q) . psp_plus() . '</button><div class="a"><div><p>' . wp_kses_post($a) . "</p></div></div></div>\n";
}
function psp_figs($r, $o = 0) { $s = ''; foreach (array_values($r) as $i => [$q, $n]) $s .= '<figure class="k' . (($i + $o) % 6 + 1) . '"><blockquote>“' . esc_html(trim($q, '“”"')) . '”</blockquote><figcaption>' . esc_html($n) . '</figcaption></figure>'; return $s; }
function psp_reviews() { return psp_rows('Customer reviews|reviews', 'quote,name', 'reviews'); }
function psp_wall() {
	$r = psp_reviews();
	echo '<div class="wall">' . psp_figs(array_slice($r, 0, 6)) . '</div><div class="rest" id="rest"><div><div class="wall">' . psp_figs(array_slice($r, 6), 6) . '</div></div></div>';
}
function psp_videos() {
	foreach (psp_rows('Videos|videos', 'title,line under it,YouTube code,picture', 'videos') as [$t, $s, $v, $p])
		echo '<li><button type="button" data-v="' . esc_attr($v) . '" aria-label="Play: ' . esc_attr($t) . '"><span class="vi' . ($p === 'unit.webp' ? ' u' : '') . '"><img src="' . esc_url(psp_url($p)) . '" alt="" loading="lazy"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.750 5.500v13l10.500-6.500z" fill="currentColor"/></svg></i></span><strong>' . esc_html($t) . '</strong><span class="vs">' . esc_html($s) . '</span></button></li>';
}
function psp_benefits() { foreach (psp_rows('Benefits|benefits', 'title,text', 'benefits') as [$t, $x]) echo '<li><h3>' . esc_html($t) . '</h3><p>' . esc_html($x) . '</p></li>'; }
/* [product key, line about it]; 'rep' is the replacement pad with its size list */
function psp_extras() {
	foreach (psp_rows('Parts and extras|extras', 'product,text', 'extras') as [$k, $d]) {
		$rep = $k === 'rep'; $g = psp_good($rep ? 'r-queen' : $k); if (!$g) continue;
		$im = $rep ? 'x-pad.webp' : $g->img;
		echo '<li' . ($rep ? ' class="xr"' : '') . '><a href="' . esc_url($g->url) . '" tabindex="-1" aria-hidden="true"><img' . ($k === 'unit' ? ' class="u"' : '') . ' src="' . esc_url(psp_url($im)) . '" alt="" width="640" height="560" loading="lazy"></a><h3><a href="' . esc_url($g->url) . '">' . ($rep ? 'Replacement pad' : esc_html($g->name)) . '</a></h3><p>' . esc_html($d) . '</p><div class="xb"><span class="xp">' . psp_money($rep ? 'r-queen' : $k) . '</span>';
		if ($rep) { echo '<label><span class="sr">Size</span><select>'; foreach (psp_map() as $r => $m) if (str_starts_with($r, 'r-') && psp_good($r)) echo '<option value="' . $r . '"' . selected($r, 'r-queen', false) . '>' . esc_html($m[1]) . '</option>'; echo '</select></label>'; }
		echo psp_add($rep ? 'r-queen' : $k, 'Add', 'btn sm') . '</div></li>';
	}
}
function psp_therapy($w) {
	$i = 0;
	foreach (psp_rows('Therapy pads|therapy', 'product,text', 'therapy') as [$k, $b]) {
		$g = psp_good($k); if (!$g) continue; $first = !$i++;
		if ($w === 'img') { echo '<img' . ($first ? '' : ' class="off"') . ' src="' . esc_url(psp_url($k === 'split' ? 'splitter.webp' : $g->img)) . '" alt="' . esc_attr($g->name) . '" loading="lazy"' . ($k === 'lumbar' ? ' data-fit' : '') . '>'; continue; }
		echo '<div class="q"><button type="button" aria-expanded="' . ($first ? 'true' : 'false') . '"><span>' . esc_html($g->name) . '</span><span class="tpx">' . psp_money($k) . '</span>' . psp_plus() . '</button><div class="a"><div><ul>';
		foreach (array_filter(explode("\n", $b)) as $l) echo '<li>' . esc_html($l) . '</li>';
		echo '</ul><p class="tb">' . psp_add($k, 'Add to cart', 'btn sm') . '<a class="lnk" href="' . esc_url($g->url) . '">See the full page</a></p></div></div></div>';
	}
}
function psp_card($p) {
	$im = get_the_post_thumbnail($p, 'medium_large', ['alt' => '', 'loading' => 'lazy']) ?: psp_first_img($p);
	return '<li><a href="' . esc_url(get_permalink($p)) . '"><span class="im">' . $im . '</span><h3>' . esc_html(get_the_title($p)) . '</h3><p>' . esc_html(wp_trim_words(get_the_excerpt($p), 22, '...')) . '</p></a></li>';
}
/* older articles have no main picture: use the first one inside, or one of the store's own */
function psp_first_img($p) {
	if (preg_match('/<img[^>]+src=["\'](https?:[^"\']+|\/[^"\']+)["\']/i', get_post($p)->post_content, $m)) return '<img src="' . esc_url($m[1]) . '" alt="" loading="lazy">';
	$s = ['n-pad.webp', 'n-calm.webp', 'zone-two.webp', 'room.webp', 'zone-one.webp', 'night.webp'];
	return '<img src="' . esc_url(psp_url($s[get_post($p)->ID % count($s)])) . '" alt="" loading="lazy">';
}
function psp_news() { foreach (get_posts(['numberposts' => 3]) as $p) echo psp_card($p); }
