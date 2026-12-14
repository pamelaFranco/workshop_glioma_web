---
permalink: /
title: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<style>
  :root {
    --primary: #A63737;
    --primary-soft: #fdf2f2;
    --secondary: #074E8C;
    --secondary-soft: #f0f7ff;
    --accent: #402C7C;
    --accent-soft: #f5f3ff;
    --emerald: #15803d;
    --emerald-soft: #f0fdf4;
    --heading-match: #494e52;
    --text-body: #334155;
    --text-muted: #64748b;
    --surface: #ffffff;
    --surface-subtle: #f8fafc;
    --border-color: #e2e8f0;
    --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.04);
    --shadow-md: 0 8px 24px rgba(15, 23, 42, 0.06);
    --shadow-hover: 0 12px 28px rgba(15, 23, 42, 0.1);
    --radius-lg: 14px;
    --radius-md: 10px;
    --font-base: -apple-system, BlinkMacSystemFont, "Roboto", "Segoe UI", "Helvetica Neue", "Lucida Grande", Arial, sans-serif;
  }

  .gl-wrapper {
    font-family: var(--font-base);
    color: var(--text-body);
    line-height: 1.65;
  }

  .gl-hero {
    text-align: center;
    padding: 18px 0 30px;
    border-bottom: 1px solid var(--border-color);
    margin-bottom: 32px;
  }

  .gl-badge-top {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--secondary-soft);
    border: 1.5px solid var(--secondary);
    color: var(--secondary);
    padding: 6px 16px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 0.78rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .gl-main-title {
    font-family: var(--font-base) !important;
    font-size: clamp(1.75rem, 3vw, 2.2rem);
    font-weight: 700;
    color: var(--heading-match);
    margin: 0 0 10px;
    line-height: 1.25;
  }

  .gl-subtitle {
    display: block;
    font-size: clamp(1rem, 1.8vw, 1.15rem);
    color: var(--text-muted);
    font-weight: 500;
    max-width: 720px;
    margin: 0 auto 22px;
  }

  .gl-hero-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
  }

  .gl-btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--primary);
    color: #ffffff !important;
    padding: 11px 22px;
    border-radius: var(--radius-md);
    font-weight: 700;
    font-size: 0.92rem;
    text-decoration: none !important;
    box-shadow: 0 4px 14px rgba(166, 55, 55, 0.25);
    transition: transform 0.2s ease, filter 0.2s ease;
  }

  .gl-btn-primary:hover {
    transform: translateY(-2px);
    filter: brightness(106%);
  }

  .gl-btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--surface);
    border: 1.5px solid var(--secondary);
    color: var(--secondary) !important;
    padding: 10px 20px;
    border-radius: var(--radius-md);
    font-weight: 700;
    font-size: 0.92rem;
    text-decoration: none !important;
    transition: all 0.2s ease;
  }

  .gl-btn-secondary:hover {
    background: var(--secondary);
    color: #ffffff !important;
    transform: translateY(-2px);
  }

  .gl-section-header {
    margin: 36px 0 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid var(--border-color);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .gl-section-header h2 {
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    font-family: var(--font-base) !important;
    font-size: 1.42rem;
    font-weight: 700;
    color: var(--heading-match);
  }

  .gl-section-bar {
    width: 6px;
    height: 22px;
    border-radius: 4px;
    background: var(--primary);
    flex-shrink: 0;
  }

  /* Grid Líneas de Investigación */
  .gl-grid-lines {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    margin: 22px 0 32px;
  }

  @media (max-width: 680px) {
    .gl-grid-lines {
      grid-template-columns: 1fr;
    }
  }

  .gl-line-card {
    background: var(--surface);
    border: 1px solid var(--border-color);
    border-left: 4px solid var(--secondary);
    border-radius: var(--radius-lg);
    padding: 20px;
    box-shadow: var(--shadow-sm);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .gl-line-card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-hover);
  }

  .gl-line-card h3 {
    margin: 0 0 8px !important;
    font-family: var(--font-base) !important;
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--heading-match);
  }

  .gl-line-card p {
    margin: 0 !important;
    font-size: 0.9rem;
    color: var(--text-muted);
    line-height: 1.5;
  }

  /* Grid Ejes de Impacto */
  .gl-pillars-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin: 20px 0 32px;
  }

  @media (max-width: 820px) {
    .gl-pillars-grid {
      grid-template-columns: 1fr;
    }
  }

  .gl-pillar-card {
    background: var(--surface-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 18px;
    text-align: center;
  }

  .gl-pillar-title {
    font-size: 0.98rem;
    font-weight: 700;
    color: var(--heading-match);
    margin-bottom: 6px;
  }

  /* Callout Evento Destacado */
  .gl-event-callout {
    background: linear-gradient(135deg, #ffffff 0%, var(--primary-soft) 100%);
    border: 1px solid #fecaca;
    border-left: 5px solid var(--primary);
    border-radius: var(--radius-lg);
    padding: 22px 24px;
    margin: 28px 0;
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  /* Logos Institucionales */
  .gl-logo-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 28px 40px;
    margin: 20px 0;
    padding: 24px 20px;
    background: var(--surface);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
  }

  .gl-logo-item img {
    max-height: 54px;
    width: auto;
    object-fit: contain;
    transition: transform 0.25s ease;
  }

  .gl-logo-item img:hover {
    transform: scale(1.06);
  }
</style>

<div class="gl-wrapper">

  <!-- HERO PRINCIPAL GLIOMALAB -->
  <div class="gl-hero">
    <span class="gl-badge-top">UNAB · UC · FALP · Red Interinstitucional</span>
    <h1 class="gl-main-title">GliomaLab</h1>
    <span class="gl-subtitle">Espacio interinstitucional de investigación, difusión y práctica sobre Inteligencia Artificial e interpretabilidad clínica aplicada a la neurooncología.</span>
    <div class="gl-hero-actions">
      <a href="/evento-2026/" class="gl-btn-primary">
        Explorar Evento 2026 →
      </a>
      <a href="/publicaciones/" class="gl-btn-secondary">
        Ver Publicaciones
      </a>
      <a href="/equipo/" class="gl-btn-secondary">
        Conocer al Equipo
      </a>
    </div>
  </div>

  <!-- QUÉ ES GLIOMALAB -->
  <div class="gl-section-header">
    <span class="gl-section-bar"></span>
    <h2>¿Qué es GliomaLab?</h2>
  </div>

  <p><strong>GliomaLab</strong> es una iniciativa científica colaborativa que articula a investigadores, físicos médicos, ingenieros, tecnólogos médicos y especialistas clínicos en Chile para abordar los desafíos diagnósticos y pronósticos de los tumores cerebrales primarios, con énfasis en el estudio del <strong>glioma</strong>.</p>

  <p>Nuestro propósito es transformar datos complejos de neuroimagenología en herramientas clínicas transparentes y reproducibles, integrando los fundamentos físicos de la <strong>Resonancia Magnética (RM) multimodal</strong> con modelos avanzados de <strong>Aprendizaje Automático e Inteligencia Artificial Interpretable (XAI)</strong>.</p>

  <!-- LÍNEAS DE INVESTIGACIÓN -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--secondary);"></span>
    <h2>Líneas de Investigación y Desarrollo</h2>
  </div>

  <div class="gl-grid-lines">
    <div class="gl-line-card" style="border-left-color: var(--secondary);">
      <h3>Resonancia Magnética Multimodal</h3>
      <p>Integración cuantitativa de secuencias estructurales, difusión (DTI/tractografía), perfusión y mapeo funcional (fMRI) para caracterizar la heterogeneidad intratumoral y el microambiente cerebral.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--primary);">
      <h3>IA Interpretable y Radiómica</h3>
      <p>Extracción de biomarcadores minables de forma, intensidad y textura combinados con algoritmos de explicabilidad (SHAP, Grad-CAM, mapas de atribución espacial) para abrir la "caja negra" clínica.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--accent);">
      <h3>Física Médica y Modelado Biofísico</h3>
      <p>Simulación hemodinámica, biomecánica tisular y redes neuronales informadas por la física (PINNs) orientadas a comprender la dinámica vascular y mecánica del tejido tumoral.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--emerald);">
      <h3>Ciencia Abierta y Formación</h3>
      <p>Desarrollo de código reproducible en Python, talleres prácticos (<em>hands-on</em>) y redes de colaboración académica e internacional para democratizar el uso riguroso de IA en salud.</p>
    </div>
  </div>

  <!-- PILARES DE TRABAJO -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--accent);"></span>
    <h2>Enfoque Interdisciplinario</h2>
  </div>

  <div class="gl-pillars-grid">
    <div class="gl-pillar-card">
      <div class="gl-pillar-title" style="color: var(--secondary);">Clínica y Oncología</div>
      <p style="margin: 0; font-size: 0.86rem; color: var(--text-muted);">Alineación directa con necesidades reales de diagnóstico, planificación quirúrgica y seguimiento neurooncológico.</p>
    </div>
    <div class="gl-pillar-card">
      <div class="gl-pillar-title" style="color: var(--accent);">Física e Imagenología</div>
      <p style="margin: 0; font-size: 0.86rem; color: var(--text-muted);">Rigor en protocolos de adquisición, control de artefactos y reproducibilidad multicéntrica en RM.</p>
    </div>
    <div class="gl-pillar-card">
      <div class="gl-pillar-title" style="color: var(--primary);">Ciencia de Datos e IA</div>
      <p style="margin: 0; font-size: 0.86rem; color: var(--text-muted);">Validación robusta y modelos auditables que respalden la confianza del equipo médico.</p>
    </div>
  </div>

  <!-- BANNER DESTACADO EVENTO 2026 -->
  <div class="gl-event-callout">
    <div style="flex: 1 1 380px;">
      <span style="font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--primary);">Actividad Destacada · ISMRT-Endorsed</span>
      <h3 style="margin: 4px 0 6px !important; font-size: 1.2rem; color: var(--heading-match);">Workshop: IA Interpretable en Neurooncología 2026</h3>
      <p style="margin: 0; font-size: 0.9rem; color: var(--text-body);">Revisa el programa completo, charlas, talleres hands-on, resúmenes, FAQ y galería fotográfica del encuentro.</p>
    </div>
    <div>
      <a href="/evento-2026/" class="gl-btn-primary">Ir a Evento 2026</a>
    </div>
  </div>

  <!-- INSTITUCIONES BASE -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--secondary);"></span>
    <h2>Instituciones Articuladoras</h2>
  </div>

  <div class="gl-logo-grid">
    <div class="gl-logo-item"><img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/unab.png" alt="Universidad Andrés Bello (UNAB)" /></div>
    <div class="gl-logo-item"><img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/uc.png" alt="Pontificia Universidad Católica de Chile (UC)" /></div>
    <div class="gl-logo-item"><img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/falp.png" alt="Fundación Arturo López Pérez (FALP)" /></div>
  </div>

</div>