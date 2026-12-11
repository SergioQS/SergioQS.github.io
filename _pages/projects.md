---
layout: page
permalink: /projects/
title: Projects
title_es: Proyectos
nav: true
nav_order: 4
nav_categories: [projects, claude-projects] # a post in these categories marks this menu link
---

<!-- Practical projects: tools and experiments (posts with categories projects and claude-projects) -->

{% assign project_posts = site.posts | where: "categories", "projects" %}
{% if project_posts.size > 0 %}
<section class="page-section">
  {% include post_feed.liquid posts=project_posts %}
</section>
{% endif %}

<section class="page-section" id="ia">
  <h2>{% include t.liquid t=site.data.i18n.categories.claude-projects %}</h2>
  <p class="page-section-intro l-es" lang="es">
    Herramientas y experimentos que hice con ayuda de agentes de Claude (Anthropic). No lo oculto: me interesa ver qué se puede construir hoy con estas herramientas, y en cada proyecto explico cómo las usé.
  </p>
  <p class="page-section-intro l-en" lang="en">
    Tools and experiments I made with the help of Claude agents (Anthropic). I do not hide it: I am interested in seeing what can be built today with these tools, and in each project I explain how I used them.
  </p>
  {% assign ai_posts = site.posts | where: "categories", "claude-projects" %}
  {% include post_feed.liquid posts=ai_posts %}
</section>
