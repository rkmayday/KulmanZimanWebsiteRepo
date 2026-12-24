<?php
defined('ABSPATH') || exit;
/* Every line of text and every picture on the designed pages is a labelled box on that page's edit screen.
   A template asks for one with psp('Section|key', 'starting text'); the edit screen is built by reading the template. */
$GLOBALS['psp_page'] = 0;
function psp_home_id() { return (int) get_option('page_on_front'); }
function psp_part($n) { $was = $GLOBALS['psp_page']; $GLOBALS['psp_page'] = psp_home_id(); include get_theme_file_path("parts/$n.php"); $GLOBALS['psp_page'] = $was; }
function psp_get($k, $d = '') {
	static $m = [];
	$id = $GLOBALS['psp_page'] ?: get_queried_object_id();
	$m[$id] ??= (array) (get_post_meta($id, '_psp', true) ?: []);
	$k = explode('|', $k)[1];
	return $m[$id][$k] ?? $d;
}
function psp($k, $d = '') { echo wp_kses_post(psp_get($k, $d)); }
function psp_url($v, $size = 'large') { return is_numeric($v) ? (string) wp_get_attachment_image_url((int) $v, $size) : get_theme_file_uri("assets/img/$v"); }
function psp_img($k, $d) { echo esc_url(psp_url(psp_get($k, $d), 'full')); }
function psp_rows($k, $cols, $def) {
	static $d = null;
	$d ??= json_decode(file_get_contents(get_theme_file_path('inc/defaults.json')), true);
	return psp_get($k, null) ?? $d[$def];
}

/* the edit screen */
function psp_fields_of($file, &$out = [], &$shared = []) {
	$s = file_get_contents($file);
	preg_match_all('/psp(_img|_rows|_part)?\(\s*\'((?:[^\'\\\\]|\\\\.)*)\'(?:\s*,\s*\'((?:[^\'\\\\]|\\\\.)*)\')?(?:\s*,\s*\'([^\']*)\')?/', $s, $m, PREG_SET_ORDER);
	foreach ($m as $x) {
		$t = $x[1];
		if ($t === '_part') { $shared[] = $x[2]; continue; }
		if (!str_contains($x[2], '|')) continue;
		[$sec, $key] = explode('|', $x[2]);
		$out[$sec][$key] = ['type' => $t ?: 'text', 'def' => stripslashes($x[3] ?? ''), 'rows' => $x[4] ?? '', 'cols' => $t === '_rows' ? $x[3] : ''];
	}
	/* lists that live in blocks.php */
	$L = ['psp_faq()' => ['Questions', 'faq', 'question,answer', 'faq'], 'psp_wall()' => ['Customer reviews', 'reviews', 'quote,name', 'reviews'], 'psp_videos()' => ['Videos', 'videos', 'title,line under it,YouTube code,picture', 'videos'], 'psp_benefits()' => ['Benefits', 'benefits', 'title,text', 'benefits'], 'psp_extras()' => ['Parts and extras', 'extras', 'product,text', 'extras'], "psp_therapy('list')" => ['Therapy pads', 'therapy', 'product,text', 'therapy']];
	foreach ($L as $call => [$sec, $key, $cols, $def]) if (str_contains($s, "<?php $call")) $out[$sec][$key] = ['type' => '_rows', 'def' => '', 'rows' => $def, 'cols' => $cols];
	return $out;
}
function psp_tpl($id) { $t = get_page_template_slug($id); return $t && str_starts_with($t, 'pages/') ? get_theme_file_path($t) : ''; }
function psp_page_fields($id) {
	$tpl = psp_tpl($id); if (!$tpl) return [[], []];
	$out = $shared = []; psp_fields_of($tpl, $out, $shared);
	if (basename($tpl) === 'home.php') { foreach ($shared as $p) psp_fields_of(get_theme_file_path("parts/$p.php"), $out); $shared = []; }
	return [$out, $shared];
}
add_filter('use_block_editor_for_post', fn($u, $p) => psp_tpl($p->ID) ? false : $u, 10, 2);
add_action('add_meta_boxes_page', function ($p) {
	if (!psp_tpl($p->ID)) return;
	remove_post_type_support('page', 'editor');
	add_meta_box('psp', 'Page text and pictures', 'psp_box', 'page', 'normal', 'high');
});
add_action('admin_enqueue_scripts', function ($h) {
	if ($h !== 'post.php') return;
	wp_enqueue_media();
	wp_enqueue_script('psp-admin', get_theme_file_uri('assets/admin.js'), [], PSP_VER, true);
	wp_enqueue_style('psp-admin', get_theme_file_uri('assets/admin.css'), [], PSP_VER);
});
function psp_input($name, $v, $img, $long = null) {
	if ($img) return '<div class="psp-im"><img src="' . esc_url(psp_url($v, 'medium')) . '" alt=""><input type="hidden" name="' . esc_attr($name) . '" value="' . esc_attr($v) . '"><button type="button" class="button psp-pick">Change picture</button></div>';
	$long ??= strlen($v) > 70;
	return $long ? '<textarea rows="' . min(6, 1 + intdiv(strlen($v), 90)) . '" name="' . esc_attr($name) . '">' . esc_textarea($v) . '</textarea>' : '<input type="text" name="' . esc_attr($name) . '" value="' . esc_attr($v) . '">';
}
function psp_box($p) {
	[$F, $shared] = psp_page_fields($p->ID);
	$GLOBALS['psp_page'] = $p->ID;
	wp_nonce_field('psp', 'psp_n');
	echo '<p>Change any box and press Update. Empty a box and it goes back to the original.</p>';
	if ($shared) echo '<p class="psp-note">Some sections here are shared with the home page (sizes, videos, reviews, questions). <a href="' . esc_url(get_edit_post_link(psp_home_id())) . '">Edit those on the home page</a>.</p>';
	foreach ($F as $sec => $fs) {
		echo '<details class="psp-s"><summary>' . esc_html($sec) . '</summary>';
		foreach ($fs as $k => $f) {
			$lab = ucfirst(str_replace('_', ' ', preg_replace('/^[a-z0-9]+_(?=[a-z])/', '', $k)));
			echo '<div class="psp-f"><strong>' . esc_html($lab) . '</strong>';
			if ($f['type'] === '_rows') {
				$cols = explode(',', $f['cols']); $rows = psp_rows("x|$k", $f['cols'], $f['rows']);
				echo '<div class="psp-rows" data-n="' . count($rows) . '">';
				foreach (array_merge([array_fill(0, count($cols), '')], $rows) as $i => $r) {
					echo '<div class="psp-r' . ($i ? '' : ' psp-new') . '">';
					foreach ($cols as $c => $cn) echo '<label><span>' . esc_html(ucfirst($cn)) . '</span>' . str_replace($i ? '~~' : ' name=', $i ? '~~' : ' data-name=', psp_input("psp[$k][" . ($i ? $i : '__') . "][$c]", (string) ($r[$c] ?? ''), $cn === 'picture', in_array($cn, ['quote', 'answer', 'text'], true))) . '</label>';
					echo '<button type="button" class="button-link psp-del">Remove</button></div>';
				}
				echo '<button type="button" class="button psp-add">Add another</button></div>';
			} else echo psp_input("psp[$k]", (string) psp_get("x|$k", $f['def']), $f['type'] === '_img');
			echo '</div>';
		}
		echo '</details>';
	}
	$GLOBALS['psp_page'] = 0;
}
add_action('save_post_page', function ($id) {
	if (!isset($_POST['psp_n']) || !wp_verify_nonce($_POST['psp_n'], 'psp') || !current_user_can('edit_page', $id) || wp_is_post_autosave($id) || wp_is_post_revision($id)) return;
	[$F] = psp_page_fields($id); $in = wp_unslash((array) ($_POST['psp'] ?? [])); $save = [];
	$def = json_decode(file_get_contents(get_theme_file_path('inc/defaults.json')), true);
	foreach ($F as $fs) foreach ($fs as $k => $f) {
		if (!isset($in[$k])) continue;
		if ($f['type'] === '_rows') {
			$r = array_values(array_filter(array_map(fn($x) => array_map(fn($y) => wp_kses_post(trim((string) $y)), array_values((array) $x)), array_filter((array) $in[$k], 'is_array')), fn($x) => implode('', $x) !== ''));
			if ($r && $r != $def[$f['rows']]) $save[$k] = $r;
		} else { $v = wp_kses_post(trim((string) $in[$k])); if ($v !== '' && $v !== $f['def']) $save[$k] = $v; }
	}
	$save ? update_post_meta($id, '_psp', $save) : delete_post_meta($id, '_psp');
});
