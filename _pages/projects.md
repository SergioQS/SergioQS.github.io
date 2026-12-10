---
layout: default
permalink: /projects/
title: Projects
title_es: Proyectos
nav: true
nav_order: 5
nav_categories: [projects, claude-projects] # a post in these categories marks this menu link
---

<div class="post">

  <header class="post-header">
    <h1 class="post-title">{% include t.liquid es=page.title_es en=page.title %}</h1>
  </header>

{% comment %}
Projects holds two kinds of posts: projects (category "projects") and mini projects made with
Claude (category "claude-projects"). Each item says which kind it is.
{% endcomment %}
{% assign postlist = site.posts | where_exp: "post", "post.categories contains 'projects' or post.categories contains 'claude-projects'" %}

  <div class="post-feed">
    {% for post in postlist %}
      {% comment %} notebook_words: text and code of embedded notebooks (_plugins/notebooks.rb) {% endcomment %}
      {% assign words = post.content | number_of_words | plus: post.notebook_words %}
      {% assign read_time = words | divided_by: 180 | plus: 1 %}
      {% assign kind = post.categories | first %}
      {% assign kind_t = site.data.i18n.categories[kind] %}
      <a href="{{ post.url | relative_url }}" class="post-feed-item {% if post.image %}has-thumb{% endif %}">
        <div class="post-feed-body">
          <div class="post-feed-meta">
            <span class="post-feed-category">{% include t.liquid t=kind_t %}</span>
            <span class="post-feed-date">{% include i18n_date.liquid date=post.date %} &middot; {{ read_time }} {% include t.liquid k="min_read" %}</span>
          </div>
          <h4 class="post-feed-title">{{ post.title }}</h4>
          {% if post.description %}
            <p class="post-feed-desc">{{ post.description | truncate: 120 }}</p>
          {% endif %}
        </div>
        {% if post.image %}
          <div class="post-feed-thumb">
            <img src="{{ post.image | relative_url }}" alt="{{ post.title | escape }}" loading="lazy" />
          </div>
        {% endif %}
      </a>
    {% else %}
      <p>{% include t.liquid k="no_posts" %}</p>
    {% endfor %}
  </div>

</div>
