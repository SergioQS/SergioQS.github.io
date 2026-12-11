---
layout: page
permalink: /research/
title: Research
title_es: Investigación
description: "Long-form research of my own: articles published in peer-reviewed journals, posters and computational essays in the Wolfram Community."
description_es: "Investigación propia de largo formato: Artículos publicados en revistas revisadas por pares, posters y ensayos computacionales en la comunidad Wolfram."
nav: true
nav_order: 2
---

<!-- Posts about research: blog posts and Wolfram Community posts (_data/wolfram.yml) tagged "research" -->
<section class="page-section">
  {% assign research_posts = site.posts | where_exp: "p", "p.tags contains 'research'" %}
  {% assign research_wolfram = site.data.wolfram | where_exp: "w", "w.tags contains 'research'" %}
  {% assign research_items = research_posts | concat: research_wolfram | sort: "date" | reverse %}
  {% include post_feed.liquid posts=research_items %}
</section>

<!-- Publications from _bibliography/papers.bib, grouped by year -->
<section class="page-section" id="publicaciones">
  <h2>{% include t.liquid es="Publicaciones" en="Publications" %}</h2>
  <div class="publications">

{% bibliography %}

  </div>
</section>
