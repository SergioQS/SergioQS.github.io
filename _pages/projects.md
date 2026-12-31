---
layout: page
permalink: /projects/
title: Projects
title_es: Proyectos
nav: true
nav_order: 4
nav_categories: [projects, software-projects] # a post in these categories marks this menu link
---

<!-- Practical projects: tools and experiments (posts with categories projects and software-projects) -->

{% assign project_posts = site.posts | where: "categories", "projects" %}
{% if project_posts.size > 0 %}
<section class="page-section">
  {% include post_feed.liquid posts=project_posts %}
</section>
{% endif %}

<section class="page-section" id="software">
  <h2>{% include t.liquid t=site.data.i18n.categories.software-projects %}</h2>
  <p class="page-section-intro l-es" lang="es">
    Proyectos de software desarrollados usando herramientas como Claude Code.
  </p>
  <p class="page-section-intro l-en" lang="en">
    Software projects developed using tools such as Claude Code.
  </p>
  {% assign software_posts = site.posts | where: "categories", "software-projects" %}
  {% include post_feed.liquid posts=software_posts %}
</section>
