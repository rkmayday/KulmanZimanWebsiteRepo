<?php defined('ABSPATH') || exit ?>
<?php if (psp_opt('news')): ?>
<section class="mail"><div class="wrap"><div><h2><?php psp('Newsletter|mail_sleep_tips_and_exclusive', 'Sleep tips and exclusive offers, by email.') ?></h2><p><?php psp('Newsletter|mail_get_expert_sleep_advice', 'Get expert sleep advice, product updates and special offers delivered straight to your inbox.') ?></p></div>
 <div class="nf"><?php echo do_shortcode(psp_opt('news')) ?></div></div></section>
<?php endif ?>
