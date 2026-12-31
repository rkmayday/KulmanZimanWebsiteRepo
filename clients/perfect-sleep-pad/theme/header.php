<?php defined('ABSPATH') || exit; $home = is_front_page(); ?>
<!doctype html>
<html <?php language_attributes() ?>>
<head>
<meta charset="<?php bloginfo('charset') ?>">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<script>document.documentElement.classList.add('js')</script>
<?php wp_head() ?>
</head>
<body <?php body_class() ?>>
<?php wp_body_open() ?>
<a class="skip" href="#main">Skip to content</a>
<?php if ($sale = psp_sale()): ?><a class="sale" href="<?php echo esc_url(home_url('/sleeping-pads/')) ?>"><?php echo esc_html($sale) ?></a><?php endif ?>
<div class="util"><p><?php echo esc_html(psp_opt('bar')) ?></p><nav aria-label="Account"><a class="t" href="<?php echo esc_url(psp_tel()) ?>"><?php echo esc_html(psp_opt('phone')) ?></a><a class="t" href="<?php echo esc_url(home_url('/dealer-enquiries/')) ?>">Dealer enquiries</a><a class="t" href="<?php echo esc_url(home_url('/my-account/')) ?>">My account</a><?php echo psp_cur() ?></nav></div>
<header class="bar">
 <nav aria-label="Products"><button class="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span></button><?php echo psp_menu('left', 'm') ?></nav>
 <a class="logo" href="<?php echo esc_url(home_url('/')) ?>" aria-label="Perfect Sleep Pad, home page"><img src="<?php echo esc_url(psp_url('logo-halo.webp')) ?>" alt="Perfect Sleep Pad" width="402" height="330"></a>
 <nav aria-label="More"><?php echo psp_menu('right', 't') ?><button type="button" class="abt t" aria-expanded="false" aria-controls="mega">About<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg></button><a class="bagb" href="<?php echo esc_url(function_exists('wc_get_cart_url') ? wc_get_cart_url() : home_url('/cart/')) ?>" aria-label="Open the cart"><?php echo psp_svg('cart') ?><b class="cq" aria-hidden="true"></b></a><a class="btn" href="<?php echo esc_url(home_url('/sleeping-pads/')) ?>">Shop pads</a></nav>
<div class="mega" id="mega"><div class="wrap"><?php echo psp_lists() ?></div></div>
<div class="sheet"><?php echo psp_menu('left') . psp_menu('right') ?><a class="btn" href="<?php echo esc_url(home_url('/sleeping-pads/')) ?>">Shop pads</a><div class="sl"><?php echo psp_lists() ?></div></div>
</header>
<main id="main">
