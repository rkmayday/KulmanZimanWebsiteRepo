<?php defined('ABSPATH') || exit; $wa = psp_wa(); ?>
</main>
<footer id="contact"><div class="wrap cols">
 <div><img class="logo2" src="<?php echo esc_url(psp_url('logo-halo.webp')) ?>" alt="Perfect Sleep Pad" width="172" height="141" loading="lazy"><p><?php echo esc_html(psp_opt('us')) ?><br><?php echo esc_html(psp_opt('ca')) ?></p><p><a href="<?php echo esc_url(psp_tel()) ?>"><?php echo esc_html(psp_opt('phone')) ?></a></p><p><a href="mailto:<?php echo esc_attr(psp_opt('email')) ?>"><?php echo esc_html(psp_opt('email')) ?></a></p><?php echo psp_svg('soc') ?><p class="zc" style="margin-top:14px;font-size:13px;color:#93a1b0">Built by <a href="https://zimansites.com/ryderziman">Ryder Ziman</a>, <a href="https://zimansites.com">Ziman Sites</a></p></div>
 <?php echo psp_lists() ?>
</div><div class="wrap fin"><p>© <?php echo esc_html(wp_date('Y')) ?> The Perfect Sleep Pad. All rights reserved.</p><?php echo psp_svg('pay') ?></div></footer>
<?php if ($wa): ?><div class="wa"><div class="hub" role="dialog" aria-label="Contact Perfect Sleep Pad"><a href="<?php echo esc_url($wa) ?>" target="_blank" rel="noopener"><?php echo psp_svg('wa') ?><span>WhatsApp<small>Chat with us from your phone</small></span></a><a href="<?php echo esc_url(psp_tel()) ?>"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 4 10 8.500 8 10.500a11 11 0 0 0 5.500 5.500l2-2 4.500 2.500c0 2-1.500 3.500-3.500 3.500C10 19.500 4.500 14 4 7.500 4 5.500 5.500 4 7.500 4z" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/></svg><span><?php echo esc_html(psp_opt('phone')) ?><small>Call us</small></span></a><p role="status"></p></div><button type="button" class="wo" aria-expanded="false"><?php echo psp_svg('wa') ?><span>WhatsApp</span></button></div><?php endif ?>
<?php if (function_exists('WC')): ?><div class="scrim"></div>
<aside class="drawer" role="dialog" aria-modal="true" aria-label="Your cart" tabindex="-1"><div class="dt"><h2>Your cart</h2><button type="button" class="dx" aria-label="Close the cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>
 <?php echo psp_drawer_list() ?>
 <div class="db"><div class="dc"><?php echo psp_cur() ?><p>Subtotal<strong class="sbt"></strong></p></div><p class="ds">Free shipping. 30 days to change your mind.</p><a class="btn co" href="<?php echo esc_url(wc_get_checkout_url()) ?>">Check out</a><p class="vc"><a class="lnk" href="<?php echo esc_url(wc_get_cart_url()) ?>">View the full cart</a></p></div><span class="sr" role="status"></span></aside><?php endif ?>
<dialog class="play" aria-label="Video"><button type="button" aria-label="Close the video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><div></div></dialog>
<?php wp_footer() ?>
</body>
</html>
