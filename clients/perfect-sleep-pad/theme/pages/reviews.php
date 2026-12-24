<?php
/* Template Name: Reviews */
get_header(); $GLOBALS['psp_page'] = psp_home_id(); $R = psp_reviews(); $GLOBALS['psp_page'] = 0; ?>
<section class="lead"><div class="wrap">
 <h1><?php psp('Top of the page|title', 'What happens after they sleep on it.') ?></h1>
 <p class="lede"><?php psp('Top of the page|intro', 'Every review here was given to us by a customer.') ?></p>
 <div class="rbar"><div class="tabs rfil" role="group" aria-label="Show reviews about"><i class="lens" aria-hidden="true"></i><button type="button" data-w="" aria-pressed="true">All</button><button type="button" data-w="sweat|hot |flash|heat|summer|cool" aria-pressed="false">Sleeping hot</button><button type="button" data-w="husband|wife|both|my side" aria-pressed="false">Couples</button><button type="button" data-w="recover|athlet|years" aria-pressed="false">Recovery</button><button type="button" data-w="service|Henry" aria-pressed="false">Service</button></div><p class="rcount" role="status"><?php echo count($R) ?> reviews</p></div>
 <div class="rgrid"><?php echo psp_figs($R) ?></div>
 <p class="cr"><span>Consumer Reports tested the Perfect Sleep Pad.</span><a class="lnk" href="<?php echo esc_url(home_url('/2021/04/19/consumer-reports-ranks-perfect-sleep-pad-as-one-of-the-best-mattress-cooling-pads/')) ?>">Read the report</a></p>
</div></section>
<?php foreach (['vids', 'ath', 'press'] as $p) psp_part($p); ?>
<section class="plain end"><div class="wrap two"><h2 class="rv"><?php psp('End of the page|heading', 'Try it on your own bed for 30 days.') ?></h2><div class="rv"><p><?php psp('End of the page|text', 'If it isn’t right for you, send it back within 30 days of receiving it for a full refund. You pay for return shipping.') ?></p><p class="cta"><a class="btn" href="<?php echo esc_url(home_url('/sleeping-pads/')) ?>">Choose your size</a></p></div></div></section>
<?php get_footer();
