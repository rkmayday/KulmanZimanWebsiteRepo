<?php get_header(); while (have_posts()): the_post(); $prod = psp_has_product(); $wc = function_exists('is_cart') && (is_cart() || is_checkout() || is_account_page()); ?>
<div class="wrap <?php echo $prod ? 'shop' : ($wc ? 'shop acct' : 'doc') ?>">
<?php if (!$prod && !preg_match('/<h1[\s>]|vc_custom_heading[^\]]*tag:h1/i', get_the_content())): ?><h1 class="dt1"><?php the_title() ?></h1><?php endif ?>
<div class="old<?php echo $prod ? ' op' : '' ?>"><?php the_content(); wp_link_pages() ?></div>
</div>
<?php endwhile; get_footer();
