---
layout: default
---

# Galeria

Galeria zdjęć, które zrobiłem ostatnio. 

<div class="gallery">
{% for photo in site.data.gallery %}<img class="gallery-photo" src="{{'/assets/thumbnails/' | append: photo.name | relative_url}}" alt="{{photo.alt}}" width="300" height="300" loading="lazy">{% endfor %}
</div>