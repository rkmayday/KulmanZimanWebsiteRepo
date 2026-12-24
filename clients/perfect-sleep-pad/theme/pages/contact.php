<?php
/* Template Name: Contact */
get_header(); $wa = psp_wa(); $sc = trim((string) psp_get('The form|form_shortcode', '')); ?>
<section class="lead contact"><div class="wrap cgrid">
 <div><h1><?php psp('Top of the page|title', 'Ask us anything about your bed.') ?></h1>
  <p class="lede"><?php psp('Top of the page|intro', 'Not sure about a size, a zone or an order? Call, or send a message and we will write back.') ?></p>
  <p class="big"><a href="<?php echo esc_url(psp_tel()) ?>"><?php echo esc_html(psp_opt('phone')) ?></a></p>
  <p class="cta"><?php if ($wa): ?><a class="btn g" href="<?php echo esc_url($wa) ?>" target="_blank" rel="noopener"><?php echo psp_svg('wa') ?>WhatsApp</a><?php endif ?><a class="lnk" href="mailto:<?php echo esc_attr(psp_opt('email')) ?>"><?php echo esc_html(psp_opt('email')) ?></a></p>
  <dl class="adr"><div><dt>United States</dt><dd><?php echo esc_html(psp_opt('us')) ?></dd></div><div><dt>Canada</dt><dd><?php echo esc_html(psp_opt('ca')) ?></dd></div></dl></div>
 <div class="card-f" id="form"><h2><?php psp('The form|heading', 'Send a message') ?></h2><?php $sc ? print(do_shortcode($sc)) : psp_form() ?><span hidden><?php /* psp('The form|form_shortcode', '') */ ?></span></div>
</div></section>
<section class="plain"><div class="wrap"><ul class="prom"><li><h3>30-day guarantee</h3><p><?php psp('Promises|guarantee', 'Sleep worry free for 30 days. If the pad is not right for you, send it back to us.') ?></p></li><li><h3>Returns</h3><p><?php psp('Promises|returns', 'If you are not 100% satisfied, return it within 30 days of receiving it for a full refund. You pay for return shipping.') ?></p></li><li><h3>Warranty</h3><p><?php psp('Promises|warranty', 'The control unit is covered for two years, and the pad and connecting hose for one year on new orders.') ?> <a class="lnk" href="<?php echo esc_url(home_url('/natural-sleep-remedies/')) ?>">Read the warranty</a></p></li></ul></div></section>
<?php psp_part('faq'); get_footer();
