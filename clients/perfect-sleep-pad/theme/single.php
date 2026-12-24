<?php get_header(); while (have_posts()): the_post(); $first = preg_match('/<h1[\s>]/i', get_the_content()); ?>
<article class="post"><header class="wrap ph1"><p class="crumb"><a href="<?php echo esc_url(home_url('/the-perfect-sleep-pad-news/')) ?>">Articles</a><span aria-hidden="true">/</span><time datetime="<?php echo esc_attr(get_the_date('c')) ?>"><?php echo esc_html(get_the_date()) ?></time></p><h1><?php the_title() ?></h1></header>
<?php if (has_post_thumbnail()): ?><div class="wrap ptg"><?php the_post_thumbnail('large', ['fetchpriority' => 'high', 'loading' => 'eager']) ?></div><?php endif ?>
<div class="wrap pgr"><div class="old txt"><?php echo str_ireplace(['<h1', '</h1>'], ['<h2', '</h2>'], apply_filters('the_content', get_the_content())); wp_link_pages() ?></div>
<aside class="side-buy"><?php if ($g = psp_good('queen')): ?><img src="<?php echo esc_url(psp_url('dual.webp')) ?>" alt="" loading="lazy"><h2>The Perfect Sleep Pad</h2><p>Heats and cools the bed you already own, from 55°F to 118°F.</p><p class="xp"><?php $s = psp_good('single'); echo 'From ' . ($s ? psp_money('single') : psp_money('queen')) ?></p><a class="btn" href="<?php echo esc_url(home_url('/sleeping-pads/')) ?>">Choose your size</a><?php endif ?></aside></div></article>
<section class="news"><div class="wrap"><div class="sh"><h2>Read next</h2><a class="lnk" href="<?php echo esc_url(home_url('/the-perfect-sleep-pad-news/')) ?>">All articles</a></div><ul><?php
$rel = get_posts(['numberposts' => 3, 'post__not_in' => [get_the_ID()], 'category__in' => wp_get_post_categories(get_the_ID())]) ?: get_posts(['numberposts' => 3, 'post__not_in' => [get_the_ID()]]);
foreach ($rel as $p) echo psp_card($p) ?></ul></div></section>
<?php endwhile; get_footer();
