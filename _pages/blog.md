---
layout: page
permalink: /blog/
title: Blog
title_es: Blog
nav: true
nav_order: 3
nav_categories: [mathematics, computation, other-areas] # a post in these categories marks Blog in the menu
---

<!-- The essays, by area: one section each (posts with categories mathematics, computation, other-areas) -->

<section class="page-section" id="matematicas">
  <h2>{% include t.liquid es="Matemáticas" en="Mathematics" %}</h2>
  {% assign section_posts = site.posts | where: "categories", "mathematics" %}
  {% include post_feed.liquid posts=section_posts %}
</section>

<section class="page-section" id="computacion">
  <h2>{% include t.liquid es="Ciencias de la computación" en="Computer science" %}</h2>
  {% assign section_posts = site.posts | where: "categories", "computation" %}
  {% include post_feed.liquid posts=section_posts %}
</section>

<section class="page-section" id="filosofia">
  <h2>{% include t.liquid es="Filosofía" en="Philosophy" %}</h2>
  {% assign section_posts = site.posts | where: "categories", "other-areas" %}
  {% include post_feed.liquid posts=section_posts %}
</section>
