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
    --dark-canvas: #0b1120;
    --dark-card: #111827;
    --heading-match: #1e293b;
    --text-body: #334155;
    --text-muted: #64748b;
    --surface: #ffffff;
    --surface-subtle: #f8fafc;
    --border-color: #e2e8f0;
    --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.04);
    --shadow-md: 0 10px 28px rgba(15, 23, 42, 0.08);
    --shadow-hover: 0 14px 32px rgba(15, 23, 42, 0.14);
    --radius-lg: 16px;
    --radius-md: 10px;
    --font-base: -apple-system, BlinkMacSystemFont, "Roboto", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  }

  .gl-wrapper {
    font-family: var(--font-base);
    color: var(--text-body);
    line-height: 1.65;
  }

  /* HERO ASIMÉTRICO CON VISOR 3D */
  .gl-hero-split {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 28px;
    align-items: center;
    padding: 24px 0 36px;
    border-bottom: 1px solid var(--border-color);
    margin-bottom: 36px;
  }

  @media (max-width: 860px) {
    .gl-hero-split {
      grid-template-columns: 1fr;
      text-align: center;
    }
    .gl-hero-actions {
      justify-content: center;
      margin: 0 auto;
    }
  }

  .gl-badge-top {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--secondary-soft);
    border: 1.5px solid var(--secondary);
    color: var(--secondary);
    padding: 5px 14px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 14px;
  }

  .gl-main-title {
    font-family: var(--font-base) !important;
    font-size: clamp(2rem, 3.5vw, 2.55rem);
    font-weight: 800;
    color: var(--heading-match);
    margin: 0 0 12px;
    line-height: 1.15;
    letter-spacing: -0.02em;
  }

  .gl-main-title span {
    color: var(--primary);
  }

  .gl-subtitle {
    display: block;
    font-size: 1.05rem;
    color: var(--text-muted);
    font-weight: 400;
    margin-bottom: 24px;
    line-height: 1.55;
  }

  /* BOTONES SIMÉTRICOS Y COMPACTOS EN CUADRÍCULA 2x2 */
  .gl-hero-actions {
    display: grid;
    grid-template-columns: repeat(2, max-content);
    gap: 10px;
  }

  @media (max-width: 480px) {
    .gl-hero-actions {
      grid-template-columns: 1fr;
      max-width: 260px;
    }
  }

  .gl-btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: var(--primary);
    border: 1.5px solid var(--primary);
    color: #ffffff !important;
    padding: 9px 16px;
    border-radius: var(--radius-md);
    font-weight: 700;
    font-size: 0.85rem;
    text-decoration: none !important;
    text-align: center;
    box-shadow: 0 4px 14px rgba(166, 55, 55, 0.28);
    transition: transform 0.2s ease, filter 0.2s ease;
  }

  .gl-btn-primary:hover {
    transform: translateY(-2px);
    filter: brightness(108%);
  }

  .gl-btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: var(--surface);
    border: 1.5px solid var(--secondary);
    color: var(--secondary) !important;
    padding: 9px 16px;
    border-radius: var(--radius-md);
    font-weight: 700;
    font-size: 0.85rem;
    text-decoration: none !important;
    text-align: center;
    transition: all 0.2s ease;
  }

  .gl-btn-secondary:hover {
    background: var(--secondary);
    color: #ffffff !important;
    transform: translateY(-2px);
  }

  /* VISOR RADIOLÓGICO HERO */
  .gl-viewer-hero {
    background: #ffffff;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 12px;
    box-shadow: var(--shadow-md);
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .gl-viewer-hero img {
    width: 100%;
    max-height: 270px;
    object-fit: contain;
    border-radius: 10px;
    display: block;
    margin: 0 auto;
  }

  .gl-viewer-caption {
    margin-top: 8px;
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--text-muted);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4px 8px;
    background: var(--surface-subtle);
    border-radius: 6px;
  }

  .gl-live-dot {
    height: 8px;
    width: 8px;
    background-color: var(--emerald);
    border-radius: 50%;
    display: inline-block;
    margin-right: 5px;
  }

  /* HEADERS DE SECCIÓN */
  .gl-section-header {
    margin: 40px 0 20px;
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
    font-size: 1.38rem;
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

  /* VITRINA VISUAL DE NEUROIMAGEN (DARK PACS CARDS) */
  .gl-showcase-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin: 22px 0 36px;
  }

  @media (max-width: 820px) {
    .gl-showcase-grid {
      grid-template-columns: 1fr;
    }
  }

  .gl-media-card {
    background: var(--dark-canvas);
    border-radius: var(--radius-lg);
    overflow: hidden;
    border: 1px solid #1e293b;
    box-shadow: var(--shadow-md);
    display: flex;
    flex-direction: column;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .gl-media-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-hover);
  }

  .gl-media-frame {
    height: 200px;
    background: #000000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
    overflow: hidden;
  }

  .gl-media-frame img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.35s ease;
  }

  .gl-media-card:hover .gl-media-frame img {
    transform: scale(1.04);
  }

  .gl-media-info {
    padding: 14px 16px;
    background: var(--dark-card);
    color: #f8fafc;
    flex-grow: 1;
  }

  .gl-media-tag {
    display: inline-block;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 2px 8px;
    border-radius: 4px;
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
    margin-bottom: 6px;
  }

  .gl-media-info h4 {
    margin: 0 0 4px !important;
    font-size: 0.96rem;
    font-weight: 700;
    color: #ffffff;
  }

  .gl-media-info p {
    margin: 0 !important;
    font-size: 0.82rem;
    color: #94a3b8;
    line-height: 1.45;
  }

  /* GRID LÍNEAS DE INVESTIGACIÓN CON ICONOS */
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

  .gl-line-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }

  .gl-icon-box {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-weight: 700;
    font-size: 0.82rem;
  }

  .gl-line-card h3 {
    margin: 0 !important;
    font-family: var(--font-base) !important;
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--heading-match);
  }

  .gl-line-card p {
    margin: 0 !important;
    font-size: 0.9rem;
    color: var(--text-muted);
    line-height: 1.55;
  }

  /* GRID EJES DE IMPACTO */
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
    padding: 20px 18px;
    text-align: center;
    transition: background 0.2s ease;
  }

  .gl-pillar-card:hover {
    background: #ffffff;
    box-shadow: var(--shadow-sm);
  }

  .gl-pillar-title {
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 6px;
  }

  /* CALLOUT EVENTO DESTACADO (ESTILO BANNER OSCURO) */
  .gl-event-callout {
    background: linear-gradient(135deg, #074E8C 0%, #0f172a 100%);
    border-radius: var(--radius-lg);
    padding: 26px 28px;
    margin: 32px 0;
    box-shadow: var(--shadow-md);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    color: #ffffff;
  }

  /* LOGOS INSTITUCIONALES */
  .gl-logo-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 28px 48px;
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

  <!-- HERO PRINCIPAL ASIMÉTRICO -->
  <div class="gl-hero-split">
    <div>
      <span class="gl-badge-top">UNAB · UC · Red Interinstitucional</span>
      <h1 class="gl-main-title">Glioma<span>Lab</span></h1>
      <span class="gl-subtitle">Investigación, difusión y práctica sobre <strong>Inteligencia Artificial e interpretabilidad clínica</strong> aplicada a la neurooncología y resonancia magnética multimodal.</span>
      <div class="gl-hero-actions">
        <a href="/evento-2026/" class="gl-btn-primary">
          Explorar Evento 2026 →
        </a>
        <a href="/proyectos/" class="gl-btn-secondary">
          Proyectos
        </a>
        <a href="/publicaciones/" class="gl-btn-secondary">
          Publicaciones
        </a>
        <a href="/equipo/" class="gl-btn-secondary">
          Equipo
        </a>
      </div>
    </div>

    <!-- VISOR 3D INTERACTIVO -->
    <div class="gl-viewer-hero">
      <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/Paciente1_3DbrainTumor.gif" alt="Reconstrucción 3D de tumor cerebral en MRI" />
      <div class="gl-viewer-caption">
        <span><span class="gl-live-dot"></span>Reconstrucción Volumétrica 3D</span>
        <span>MRI Multimodal</span>
      </div>
    </div>
  </div>

  <!-- QUÉ ES GLIOMALAB -->
  <div class="gl-section-header">
    <span class="gl-section-bar"></span>
    <h2>¿Qué es GliomaLab?</h2>
  </div>

  <p><strong>GliomaLab</strong> es una iniciativa científica colaborativa que articula a investigadores, físicos médicos, ingenieros, tecnólogos médicos y especialistas clínicos en Chile para abordar los desafíos diagnósticos y pronósticos de los tumores cerebrales primarios, con énfasis en el estudio del <strong>glioma</strong>.</p>

  <p>Nuestro propósito es transformar datos complejos de neuroimagenología en herramientas clínicas transparentes y reproducibles, integrando los fundamentos físicos de la <strong>Resonancia Magnética (RM) multimodal</strong> con modelos avanzados de <strong>Aprendizaje Automático e Inteligencia Artificial Interpretable (XAI)</strong>.</p>

<!-- VITRINA DE NEUROIMAGENOLOGÍA COMPUTACIONAL -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--accent);"></span>
    <h2>Neuroimagenología Computacional en Acción</h2>
  </div>

  <div class="gl-showcase-grid">
    <!-- Tarjeta 1: Segmentación Axial -->
    <div class="gl-media-card">
      <div class="gl-media-frame">
        <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/axial_tumor.gif" alt="Segmentación volumétrica corte a corte" />
      </div>
      <div class="gl-media-info">
        <span class="gl-media-tag">Segmentación 3D</span>
        <h4>Delimitación Tumoral Axial</h4>
        <p>Identificación corte a corte de subregiones tumorales para extracción de biomarcadores radiómicos.</p>
      </div>
    </div>

    <!-- Tarjeta 2: Tractografía / Fibras -->
    <div class="gl-media-card">
      <div class="gl-media-frame">
        <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/Mosaico_Fibras_Vibrante.png" alt="Tractografía y lesión tumoral" />
      </div>
      <div class="gl-media-info">
        <span class="gl-media-tag" style="background: rgba(244, 63, 94, 0.2); color: #fb7185;">Conectómica & DTI</span>
        <h4>Tractografía Peritumoral</h4>
        <p>Evaluación del desplazamiento e infiltración de tractos de sustancia blanca adyacentes a la lesión.</p>
      </div>
    </div>

    <!-- Tarjeta 3: Vectores DTI DEC -->
    <div class="gl-media-card">
      <div class="gl-media-frame">
        <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/06_DTI_DEC_Vectores_Calculados.png" alt="Mapas de dirección principal de difusión DTI" />
      </div>
      <div class="gl-media-info">
        <span class="gl-media-tag" style="background: rgba(52, 211, 153, 0.2); color: #34d399;">Física de Difusión</span>
        <h4>Mapas Direccionales (DEC)</h4>
        <p>Cuantificación tensorial de anisotropía fraccional y orientación axonal en cortes axiales seriados.</p>
      </div>
    </div>
  </div>

  <!-- LÍNEAS DE INVESTIGACIÓN -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--secondary);"></span>
    <h2>Líneas de Investigación y Desarrollo</h2>
  </div>

  <div class="gl-grid-lines">
    <div class="gl-line-card" style="border-left-color: var(--secondary);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--secondary-soft); color: var(--secondary);">RM</div>
        <h3>Resonancia Magnética Multimodal</h3>
      </div>
      <p>Integración cuantitativa de secuencias estructurales, difusión (DTI/tractografía), perfusión y mapeo funcional (fMRI) para caracterizar la heterogeneidad intratumoral y el microambiente cerebral.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--primary);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--primary-soft); color: var(--primary);">XAI</div>
        <h3>IA Interpretable y Radiómica</h3>
      </div>
      <p>Extracción de biomarcadores minables de forma, intensidad y textura combinados con algoritmos de explicabilidad (SHAP, Grad-CAM, mapas de atribución espacial) para abrir la "caja negra" clínica.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--accent);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--accent-soft); color: var(--accent);">Φ</div>
        <h3>Física Médica y Modelado Biofísico</h3>
      </div>
      <p>Simulación hemodinámica, biomecánica tisular y redes neuronales informadas por la física (PINNs) orientadas a comprender la dinámica vascular y mecánica del tejido tumoral.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--emerald);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--emerald-soft); color: var(--emerald);">&lt;/&gt;</div>
        <h3>Ciencia Abierta y Formación</h3>
      </div>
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
      <span style="display: inline-block; background: rgba(255,255,255,0.15); padding: 3px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #93c5fd; margin-bottom: 6px;">Actividad Destacada · ISMRT-Endorsed</span>
      <h3 style="margin: 4px 0 6px !important; font-size: 1.25rem; color: #ffffff !important;">Workshop: IA Interpretable en Neurooncología 2026</h3>
      <p style="margin: 0; font-size: 0.9rem; color: #cbd5e1;">Revisa el programa completo, charlas, talleres hands-on, resúmenes, FAQ y galería fotográfica del encuentro.</p>
    </div>
    <div>
      <a href="/evento-2026/" class="gl-btn-primary" style="box-shadow: 0 4px 16px rgba(0,0,0,0.35);">Ir a Evento 2026 →</a>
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
  </div>

</div>