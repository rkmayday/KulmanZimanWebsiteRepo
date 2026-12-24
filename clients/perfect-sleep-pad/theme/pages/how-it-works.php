<?php
/* Template Name: How it works */
get_header(); ?>
<section class="lead"><div class="wrap split">
 <div><h1><?php psp('Top of the page|title', 'Water moves heat better than air does.') ?></h1>
 <p class="lede"><?php psp('Top of the page|intro', 'The Perfect Sleep Pad is a heating and cooling pad for your mattress with precise temperature control, from 55 to 118 degrees Fahrenheit.') ?></p><div class="cta"><a class="btn" href="<?php echo esc_url(home_url('/sleeping-pads/')) ?>">Choose your size</a></div></div>
 <img class="cut" src="<?php psp_img('Top of the page|picture', 'unit.webp') ?>" alt="The Perfect Sleep Pad control unit and its remote" width="1500" height="1352">
</div></section>
<section class="trace"><div class="wrap">
 <h2 class="rv"><?php psp('The loop|heading', 'Follow the water.') ?></h2>
 <div class="tg"><div class="pipe" aria-hidden="true"><i class="fill"></i><i class="tip"></i></div>
 <ol class="steps">
  <li><h3><?php psp('The loop|step_1', 'It starts beside the bed') ?></h3><p><?php psp('The loop|step_1_text', 'You fill the control unit from the top. Any temperature change happens in here, and only water ever flows through the pad.') ?></p><img src="<?php psp_img('The loop|step_1_picture', 'pour.webp') ?>" alt="Water being poured into the control unit" width="1920" height="1080" loading="lazy"></li>
  <li><h3><?php psp('The loop|step_2', 'You pick the temperature') ?></h3><p><?php psp('The loop|step_2_text', 'Use the panel on the unit or the hand-held remote. It moves one degree at a time, so you can find the exact setting you sleep best at.') ?></p><img src="<?php psp_img('The loop|step_2_picture', 'remote.webp') ?>" alt="The control unit with its remote" width="1920" height="1080" loading="lazy"></li>
  <li><h3><?php psp('The loop|step_3', 'It runs through soft tubes') ?></h3><p><?php psp('The loop|step_3_text', 'A network of micro tubes inside the pad carries the water under you. That changes the temperature of the surface you sleep on, not the whole room.') ?></p><img src="<?php psp_img('The loop|step_3_picture', 'zone-two.webp') ?>" alt="Someone smoothing the quilted pad over a mattress" width="1100" height="821" loading="lazy"></li>
  <li><h3><?php psp('The loop|step_4', 'Then it goes around again') ?></h3><p><?php psp('The loop|step_4_text', 'The water returns to the unit and keeps circulating all night, at under 40 dBa. You can control your side without disturbing your partner.') ?></p><img src="<?php psp_img('The loop|step_4_picture', 'night.webp') ?>" alt="Two people asleep" width="1920" height="1080" loading="lazy"></li>
 </ol></div>
</div></section>
<?php psp_part('range'); ?>
<section class="plain"><div class="wrap two">
 <h2 class="rv"><?php psp('Why cooler|heading', 'Why people sleep better cool.') ?></h2>
 <ul class="ticks rv"><li><?php psp('Why cooler|point_1', 'Reduces hot flashes and night sweats') ?></li><li><?php psp('Why cooler|point_2', 'Sleeping cool helps you fall asleep faster and get more deep sleep') ?></li><li><?php psp('Why cooler|point_3', 'Uses a fraction of the electricity that air conditioning does') ?></li><li><?php psp('Why cooler|point_4', 'Switches from cooling to warming with one control') ?></li></ul>
</div></section>
<section class="helps"><div class="wrap"><h2 class="rv"><?php psp('Set up and help|heading', 'Already have yours?') ?></h2><ul class="hl rv">
 <li><a href="<?php echo esc_url(home_url('/wp-content/uploads/2020/02/PSP-Manual.pdf')) ?>"><h3>Download the manual</h3><p>Setup, cleaning and care, as a PDF.</p></a></li>
 <li><a href="<?php echo esc_url(home_url('/how-to-sync-my-remote-with-my-perfect-sleep-pad/')) ?>"><h3>Sync your remote</h3><p>Pair the remote with your control unit.</p></a></li>
 <li><a href="<?php echo esc_url(home_url('/mattress-cooling-system/')) ?>"><h3>Register your product</h3><p>So we have your purchase date on file.</p></a></li>
</ul></div></section>
<?php psp_part('faq'); get_footer();
