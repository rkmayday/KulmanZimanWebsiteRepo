<?php defined('ABSPATH') || exit ?>
<section class="news"><div class="wrap"><div class="sh"><h2><?php psp('Blog|news_from_the_blog', 'From the blog') ?></h2><a class="lnk" href="<?php echo esc_url(home_url('/the-perfect-sleep-pad-news/')) ?>"><?php psp('Blog|news_all_articles', 'All articles') ?></a></div><ul><?php psp_news() ?></ul></div></section>
