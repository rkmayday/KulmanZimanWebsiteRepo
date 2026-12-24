<?php defined('ABSPATH') || exit ?>
<section class="faq"><div class="wrap cols"><div class="l"><h2><?php psp('Questions|faq_before_you_buy', 'Before you buy') ?></h2><p><?php psp('Questions|faq_still_deciding_ask_a', 'Still deciding? Ask a person.') ?></p><div class="ask"><?php if (psp_wa()): ?><a class="btn g wab" href="<?php echo esc_url(psp_wa()) ?>" target="_blank" rel="noopener"><?php echo psp_svg('wa') ?>WhatsApp</a><?php endif ?><a class="btn w2" href="<?php echo esc_attr(psp_tel()) ?>">1-888-535-7446</a></div></div><div>
 <?php psp_faq() ?>
</div></div></section>
