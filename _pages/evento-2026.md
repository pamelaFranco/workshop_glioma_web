---
permalink: /evento-2026/
title: "Evento 2026"
excerpt: "Workshop IA Neurooncología: Decodificando la severidad tumoral mediante resonancia multimodal"
author_profile: true
---

<!-- Índice rápido interno de la pestaña Evento 2026 -->
<p style="background: #f4f6f8; padding: 0.75rem 1rem; border-radius: 6px; font-size: 0.9em;">
  <strong>Secciones:</strong> 
  <a href="#sobre-el-workshop">Sobre el Workshop</a> · 
  <a href="#charlas">Charlas</a> · 
  <a href="#hands-on">Hands-on</a> · 
  <a href="#resumenes">Resúmenes</a> · 
  <a href="#apoyos">Apoyos</a> · 
  <a href="#faq">FAQ</a> · 
  <a href="#galeria">Galería</a>
</p>

## Sobre el Workshop {#sobre-el-workshop}

*(Pega aquí el contenido descriptivo que tenías en tu antiguo `about.md` del workshop)*

Bienvenidas y bienvenidos al **Workshop de IA en Neurooncología 2026**. Este espacio interinstitucional (**UNAB - UC - FALP**) convoca a investigadores, médicos y especialistas en el cruce entre Inteligencia Artificial, neuroimagenología e interpretabilidad clínica para decodificar la severidad tumoral en gliomas mediante resonancia multimodal[cite: 1, 4].

---

## Charlas {#charlas}

{% if site.charlas.size > 0 %}
  {% for charla in site.charlas %}
  <div class="archive__item">
    <h3><a href="{{ charla.url | relative_url }}">{{ charla.title }}</a></h3>
    {% if charla.excerpt %}<p>{{ charla.excerpt | markdownify | strip_html }}</p>{% endif %}
  </div>
  {% endfor %}
{% else %}
  <p>Próximamente se publicará el programa de charlas.</p>
{% endif %}

---

## Hands-on {#hands-on}

{% assign handson_page = site.pages | where: "url", "/hands-on/" | first %}
{% if handson_page %}
  {{ handson_page.content }}
{% else %}
  <p>Sesiones prácticas y talleres aplicados de análisis de neuroimágenes y modelos interpretables.</p>
{% endif %}

---

## Resúmenes {#resumenes}

{% if site.resumenes.size > 0 %}
  <ul>
  {% for resumen in site.resumenes %}
    <li>
      <strong><a href="{{ resumen.url | relative_url }}">{{ resumen.title }}</a></strong>
      {% if resumen.authors %} — {{ resumen.authors }}{% endif %}
    </li>
  {% endfor %}
  </ul>
{% else %}
  <p>No hay resúmenes publicados aún.</p>
{% endif %}

---

## Apoyos {#apoyos}

{% if site.apoyos.size > 0 %}
  <div style="display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: center;">
  {% for apoyo in site.apoyos %}
    <div>
      {% if apoyo.image %}
        <img src="{{ apoyo.image | relative_url }}" alt="{{ apoyo.title }}" style="max-height: 80px;">
      {% else %}
        <strong>{{ apoyo.title }}</strong>
      {% endif %}
    </div>
  {% endfor %}
  </div>
{% endif %}

---

## FAQ {#faq}

{% if site.faq.size > 0 %}
  {% for item in site.faq %}
  <details style="margin-bottom: 0.75rem;">
    <summary><strong>{{ item.title }}</strong></summary>
    <div style="padding-top: 0.5rem;">{{ item.content }}</div>
  </details>
  {% endfor %}
{% endif %}

---

## Galería {#galeria}

Registro visual del Workshop de Gliomas 2026[cite: 1].

{% if site.galeria.size > 0 %}
  <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem;">
  {% for foto in site.galeria %}
    <div>
      {% if foto.image %}
        <img src="{{ foto.image | relative_url }}" alt="{{ foto.title }}" style="width: 100%; border-radius: 8px;">
      {% endif %}
      {% if foto.title %}<p><small>{{ foto.title }}</small></p>{% endif %}
    </div>
  {% endfor %}
  </div>
{% endif %}