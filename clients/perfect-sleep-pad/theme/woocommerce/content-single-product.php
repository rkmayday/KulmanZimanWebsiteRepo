<?php
/* One layout for every product. All of WooCommerce's own hooks still run, so payment buttons and plugins keep working. @version 3.6.0 */
defined('ABSPATH') || exit;
global $product;
do_action('woocommerce_before_single_product');
if (post_password_required()) { echo get_the_password_form(); return; }
$k = psp_key($product); $ids = array_values(array_unique(array_filter(array_merge([$product->get_image_id()], $product->get_gallery_image_ids())))); $specs = psp_specs($k);
?>
<div id="product-<?php the_ID() ?>" <?php wc_product_class('pd', $product) ?>>
 <div class="ptop">
  <div class="pgal">
   <?php if ($product->is_on_sale()) wc_get_template('single-product/sale-flash.php') ?>
   <div class="big<?php echo $k === 'unit' ? ' u' : '' ?>"><?php echo $ids ? wp_get_attachment_image($ids[0], 'woocommerce_single', false, ['alt' => psp_name($product), 'fetchpriority' => 'high', 'loading' => 'eager']) : ($k ? '<img src="' . esc_url(psp_url(psp_map()[$k][3])) . '" alt="' . esc_attr(psp_name($product)) . '">' : wc_placeholder_img('woocommerce_single')) ?></div>
   <?php if (count($ids) > 1): ?><div class="th"><?php foreach ($ids as $i => $id): ?><button type="button" data-src="<?php echo esc_url(wp_get_attachment_image_url($id, 'woocommerce_single')) ?>" aria-current="<?php echo $i ? 'false' : 'true' ?>" aria-label="Picture <?php echo $i + 1 ?>"><?php echo wp_get_attachment_image($id, 'thumbnail', false, ['loading' => 'lazy']) ?></button><?php endforeach ?></div><?php endif ?>
  </div>
  <div class="summary entry-summary"><?php do_action('woocommerce_single_product_summary') ?></div>
 </div>
 <?php if ($specs): ?><dl class="specs"><?php foreach ($specs as $a => $b): ?><div><dt><?php echo esc_html($a) ?></dt><dd><?php echo esc_html($b) ?></dd></div><?php endforeach ?></dl><?php endif ?>
 <div class="pmore"><?php do_action('woocommerce_after_single_product_summary') ?></div>
</div>
<div class="buybar" aria-hidden="true"><p><strong><?php echo esc_html(psp_name($product)) ?></strong><span><?php echo wp_kses_post($product->get_price_html()) ?></span></p><?php if ($product->is_purchasable() && $product->is_in_stock()): ?><button type="button" class="btn sm" tabindex="-1">Add to cart</button><?php endif ?></div>
<?php do_action('woocommerce_after_single_product');
