<?php
/* Template Name: Articles (all posts) */
global $wp_query; $keep = $wp_query; $wp_query = new WP_Query(['post_type' => 'post', 'posts_per_page' => 12, 'paged' => max(1, get_query_var('paged'), get_query_var('page'))]);
include get_theme_file_path('index.php'); $wp_query = $keep;
