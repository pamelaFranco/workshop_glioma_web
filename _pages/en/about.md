---
permalink: /en/
title: ""
lang: en
author_profile: true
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

  /* ASYMMETRIC HERO WITH 3D VIEWER */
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

  /* SYMMETRIC COMPACT 2x2 BUTTON GRID */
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

  /* HERO RADIOLOGICAL VIEWER */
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

  /* SECTION HEADERS */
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

  /* NEUROIMAGING VISUAL SHOWCASE (DARK PACS CARDS) */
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

  /* RESEARCH LINES GRID WITH ICONS */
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

  /* IMPACT PILLARS GRID */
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

  /* FEATURED EVENT CALLOUT (DARK BANNER STYLE) */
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

  /* INSTITUTIONAL LOGOS */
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

  <!-- MAIN ASYMMETRIC HERO -->
  <div class="gl-hero-split">
    <div>
      <span class="gl-badge-top">UNAB · UC · Interinstitutional Network</span>
      <h1 class="gl-main-title">Glioma<span>Lab</span></h1>
      <span class="gl-subtitle">Research, outreach, and hands-on practice in <strong>Artificial Intelligence and clinical interpretability</strong> applied to neuro-oncology and multimodal magnetic resonance imaging.</span>
      <div class="gl-hero-actions">
        <a href="/en/evento-2026/" class="gl-btn-primary">
          Explore 2026 Event →
        </a>
        <a href="/en/proyectos/" class="gl-btn-secondary">
          Projects
        </a>
        <a href="/en/publicaciones/" class="gl-btn-secondary">
          Publications
        </a>
        <a href="/en/equipo/" class="gl-btn-secondary">
          Team
        </a>
      </div>
    </div>

    <!-- INTERACTIVE 3D VIEWER -->
    <div class="gl-viewer-hero">
      <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/Paciente1_3DbrainTumor.gif" alt="3D brain tumor reconstruction in MRI" />
      <div class="gl-viewer-caption">
        <span><span class="gl-live-dot"></span>3D Volumetric Reconstruction</span>
        <span>Multimodal MRI</span>
      </div>
    </div>
  </div>

  <!-- WHAT IS GLIOMALAB -->
  <div class="gl-section-header">
    <span class="gl-section-bar"></span>
    <h2>What is GliomaLab?</h2>
  </div>

  <p><strong>GliomaLab</strong> is a collaborative scientific initiative bringing together researchers, medical physicists, engineers, radiologic technologists, and clinical specialists in Chile to address the diagnostic and prognostic challenges of primary brain tumors, with a special focus on <strong>glioma</strong>.</p>

  <p>Our goal is to transform complex neuroimaging data into transparent, reproducible clinical tools by integrating the physical foundations of <strong>multimodal Magnetic Resonance Imaging (MRI)</strong> with advanced <strong>Machine Learning and Explainable Artificial Intelligence (XAI)</strong> models.</p>

  <!-- COMPUTATIONAL NEUROIMAGING SHOWCASE -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--accent);"></span>
    <h2>Computational Neuroimaging in Action</h2>
  </div>

  <div class="gl-showcase-grid">
    <!-- Card 1: Axial Segmentation -->
    <div class="gl-media-card">
      <div class="gl-media-frame">
        <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/axial_tumor.gif" alt="Slice-by-slice volumetric segmentation" />
      </div>
      <div class="gl-media-info">
        <span class="gl-media-tag">3D Segmentation</span>
        <h4>Axial Tumor Delineation</h4>
        <p>Slice-by-slice identification of tumor subregions for radiomic biomarker extraction.</p>
      </div>
    </div>

    <!-- Card 2: Tractography / Fibers -->
    <div class="gl-media-card">
      <div class="gl-media-frame">
        <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/Mosaico_Fibras_Vibrante.png" alt="Tractography and tumor lesion" />
      </div>
      <div class="gl-media-info">
        <span class="gl-media-tag" style="background: rgba(244, 63, 94, 0.2); color: #fb7185;">Connectomics &amp; DTI</span>
        <h4>Peritumoral Tractography</h4>
        <p>Assessment of displacement and infiltration of white matter tracts adjacent to the lesion.</p>
      </div>
    </div>

    <!-- Card 3: DTI DEC Vectors -->
    <div class="gl-media-card">
      <div class="gl-media-frame">
        <img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/06_DTI_DEC_Vectores_Calculados.png" alt="DTI principal diffusion direction maps" />
      </div>
      <div class="gl-media-info">
        <span class="gl-media-tag" style="background: rgba(52, 211, 153, 0.2); color: #34d399;">Diffusion Physics</span>
        <h4>Directionally Encoded Color (DEC) Maps</h4>
        <p>Tensor quantification of fractional anisotropy and axonal orientation across serial axial slices.</p>
      </div>
    </div>
  </div>

  <!-- RESEARCH LINES -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--secondary);"></span>
    <h2>Research and Development Lines</h2>
  </div>

  <div class="gl-grid-lines">
    <div class="gl-line-card" style="border-left-color: var(--secondary);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--secondary-soft); color: var(--secondary);">MRI</div>
        <h3>Multimodal Magnetic Resonance Imaging</h3>
      </div>
      <p>Quantitative integration of structural sequences, diffusion (DTI/tractography), perfusion, and functional mapping (fMRI) to characterize intratumoral heterogeneity and the brain microenvironment.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--primary);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--primary-soft); color: var(--primary);">XAI</div>
        <h3>Explainable AI and Radiomics</h3>
      </div>
      <p>Extraction of mineable shape, intensity, and texture biomarkers combined with explainability algorithms (SHAP, Grad-CAM, spatial attribution maps) to open the clinical "black box."</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--accent);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--accent-soft); color: var(--accent);">Φ</div>
        <h3>Medical Physics and Biophysical Modeling</h3>
      </div>
      <p>Hemodynamic simulation, tissue biomechanics, and Physics-Informed Neural Networks (PINNs) aimed at understanding the vascular and mechanical dynamics of tumor tissue.</p>
    </div>

    <div class="gl-line-card" style="border-left-color: var(--emerald);">
      <div class="gl-line-header">
        <div class="gl-icon-box" style="background: var(--emerald-soft); color: var(--emerald);">&lt;/&gt;</div>
        <h3>Open Science and Training</h3>
      </div>
      <p>Development of reproducible Python code, practical workshops (<em>hands-on</em>), and academic and international collaboration networks to democratize the rigorous use of AI in healthcare.</p>
    </div>
  </div>

  <!-- WORK PILLARS -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--accent);"></span>
    <h2>Interdisciplinary Approach</h2>
  </div>

  <div class="gl-pillars-grid">
    <div class="gl-pillar-card">
      <div class="gl-pillar-title" style="color: var(--secondary);">Clinical Care &amp; Oncology</div>
      <p style="margin: 0; font-size: 0.86rem; color: var(--text-muted);">Direct alignment with real-world needs in diagnosis, surgical planning, and neuro-oncological follow-up.</p>
    </div>
    <div class="gl-pillar-card">
      <div class="gl-pillar-title" style="color: var(--accent);">Physics &amp; Medical Imaging</div>
      <p style="margin: 0; font-size: 0.86rem; color: var(--text-muted);">Rigor in acquisition protocols, artifact control, and multicenter MRI reproducibility.</p>
    </div>
    <div class="gl-pillar-card">
      <div class="gl-pillar-title" style="color: var(--primary);">Data Science &amp; AI</div>
      <p style="margin: 0; font-size: 0.86rem; color: var(--text-muted);">Robust validation and auditable models that support clinical team confidence.</p>
    </div>
  </div>

  <!-- FEATURED 2026 EVENT BANNER -->
  <div class="gl-event-callout">
    <div style="flex: 1 1 380px;">
      <span style="display: inline-block; background: rgba(255,255,255,0.15); padding: 3px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #93c5fd; margin-bottom: 6px;">Featured Activity · ISMRT-Endorsed</span>
      <h3 style="margin: 4px 0 6px !important; font-size: 1.25rem; color: #ffffff !important;">Workshop: Interpretable AI in Neuro-oncology 2026</h3>
      <p style="margin: 0; font-size: 0.9rem; color: #cbd5e1;">Explore the full program, talks, hands-on workshops, abstracts, FAQ, and photo gallery of the event.</p>
    </div>
    <div>
      <a href="/en/evento-2026/" class="gl-btn-primary" style="box-shadow: 0 4px 16px rgba(0,0,0,0.35);">Go to 2026 Event →</a>
    </div>
  </div>

  <!-- HOST INSTITUTIONS -->
  <div class="gl-section-header">
    <span class="gl-section-bar" style="background: var(--secondary);"></span>
    <h2>Founding Institutions</h2>
  </div>

  <div class="gl-logo-grid">
    <div class="gl-logo-item"><img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/unab.png" alt="Universidad Andrés Bello (UNAB)" /></div>
    <div class="gl-logo-item"><img src="https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/uc.png" alt="Pontificia Universidad Católica de Chile (UC)" /></div>
  </div>

</div>