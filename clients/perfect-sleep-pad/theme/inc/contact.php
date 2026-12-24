<?php
defined('ABSPATH') || exit;
/* the contact form: emails the store, no plugin needed */
function psp_form() {
	$s = $_GET['sent'] ?? '';
	if ($s === '1') { echo '<div class="done" role="status"><h3>Thank you, we have your message.</h3><p>We will reply to the email address you gave us.</p></div>'; return; }
	if ($s === '0') echo '<p class="bad" role="alert">That did not go through. Please check the boxes, or call ' . esc_html(psp_opt('phone')) . '.</p>';
	echo '<form class="cf" method="post" action="' . esc_url(admin_url('admin-post.php')) . '"><input type="hidden" name="action" value="psp_contact"><input type="hidden" name="back" value="' . esc_url(get_permalink()) . '"><p class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>'
		. '<label><span>Your name</span><input type="text" name="n" autocomplete="name" maxlength="120" required></label><label><span>Your email</span><input type="email" name="e" autocomplete="email" maxlength="160" required></label><label class="full"><span>What is it about?</span><select name="t"><option>Choosing a size</option><option>An order I placed</option><option>Help with my pad</option><option>Returns and warranty</option><option>Something else</option></select></label><label class="full"><span>Your message</span><textarea name="m" rows="6" maxlength="5000" required></textarea></label><button class="btn" type="submit">Send message</button></form>';
}
function psp_contact() {
	$in = wp_unslash($_POST); $back = wp_validate_redirect(esc_url_raw($in['back'] ?? ''), home_url('/contact/'));
	$n = sanitize_text_field($in['n'] ?? ''); $e = sanitize_email($in['e'] ?? ''); $m = sanitize_textarea_field($in['m'] ?? ''); $t = sanitize_text_field($in['t'] ?? '');
	$ip = 'psp_cf_' . md5($_SERVER['REMOTE_ADDR'] ?? ''); $tries = (int) get_transient($ip); $ok = false;
	if (!empty($in['website'])) $ok = true;
	elseif ($n && is_email($e) && $m && $tries < 5) { set_transient($ip, $tries + 1, HOUR_IN_SECONDS); $ok = wp_mail(psp_opt('email'), "Website message: $t", "From: $n <$e>\nAbout: $t\n\n$m", ['Reply-To: ' . $e]); }
	wp_safe_redirect(add_query_arg('sent', $ok ? '1' : '0', $back) . '#form'); exit;
}
add_action('admin_post_psp_contact', 'psp_contact'); add_action('admin_post_nopriv_psp_contact', 'psp_contact');
