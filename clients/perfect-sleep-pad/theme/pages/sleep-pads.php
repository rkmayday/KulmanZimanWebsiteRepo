<?php
/* Template Name: Sleep pads */
get_header();
$sizes = ['twin' => [38, 75], 'xl' => [38, 80], 'dbl' => [53, 75], 'queen' => [60, 80], 'king' => [76, 80]];
?>
<section id="sizes" class="lead line-lead"><div class="wrap">
 <h1><?php psp('Top of the page|title', 'Every size, side by side.') ?></h1>
 <p class="lede"><?php psp('Top of the page|intro', 'The Perfect Sleep Pad fits over the mattress you already own and runs temperature-controlled water through a network of microtubes. Pick your bed, then pick any temperature from 55°F to 118°F.') ?></p>
 <ul class="lineup rv">
 <?php foreach ($sizes as $k => [$w, $h]): $g = psp_good($k); if (!$g) continue; $two = $w > 55 ?>
  <li style="--w:<?php echo $w ?>;--h:<?php echo $h ?>"><a href="<?php echo esc_url($g->url) ?>"><span class="lm<?php echo $two ? ' two' : '' ?>" aria-hidden="true"><i></i><?php if ($two): ?><i></i><?php endif ?></span><strong><?php echo esc_html($g->name) ?></strong><span class="ld"><?php echo "$h × $w in" ?></span><span class="ld"><?php echo $two ? 'Two zones' : 'One zone' ?></span><span class="lp"><?php echo psp_money($k) ?></span></a><?php echo psp_add($k, 'Add to cart', 'btn sm') ?></li>
 <?php endforeach ?>
 </ul>
 <p class="lnote"><?php psp('Top of the page|note', 'Drawn to scale. Pads with two colors have two zones, one for each side of the bed.') ?><?php if ($s = psp_good('single')): ?> Need something smaller? <a class="lnk" href="<?php echo esc_url($s->url) ?>">The Single is <?php echo psp_money('single') ?></a>.<?php endif ?></p>
</div></section>
<section class="plain"><div class="wrap two">
 <h2 class="rv"><?php psp('What it does|heading', 'One pad for July and January.') ?></h2>
 <div class="rv"><p><?php psp('What it does|text_1', 'It suits hot sleepers who want a cooler bed, cold sleepers who want a warm one, and couples who prefer different temperatures. Use cooling on warm nights or when night sweats keep you awake, and switch to heating in winter, all with the same pad and the same control unit.') ?></p><p><?php psp('What it does|text_2', 'Because the water does the work, there is no fan blowing air across your bed. The system runs quietly at about 40 dBa, is 20x more energy-efficient than air conditioning, and has an EMF-free design.') ?></p></div>
</div></section>
<?php psp_part('zone'); ?>
<section class="inbox"><div class="wrap">
 <h2 class="rv"><?php psp('In the box|heading', 'Everything you need comes in the box.') ?></h2>
 <ul class="box rv"><li><img src="<?php psp_img('In the box|picture_pad', 'box-pad.webp') ?>" alt="" width="640" height="640" loading="lazy"><p>Mattress pad with microtubes</p></li><li><img class="u" src="<?php psp_img('In the box|picture_unit', 'unit.webp') ?>" alt="" width="1500" height="1352" loading="lazy"><p>Control unit, two with Queen and King</p></li><li><img src="<?php psp_img('In the box|picture_tube', 'box-tube.webp') ?>" alt="" width="640" height="640" loading="lazy"><p>Extension tube</p></li><li><img src="<?php psp_img('In the box|picture_remote', 'box-remote.webp') ?>" alt="" width="640" height="640" loading="lazy"><p>Remote control</p></li></ul>
</div></section>
<?php psp_part('xtra'); psp_part('faq'); get_footer();
