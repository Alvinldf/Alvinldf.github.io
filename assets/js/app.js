/**
 * Alvin Sulca Vega — Portfolio & Bio Hub Controller
 * Handles EN/ES bilingual switching, Dark/Light theme, project filtering,
 * Instagram/GitHub UTM detection, clean URL hygiene, and analytics hooks.
 */

const UI_STRINGS = {
  en: {
    bioBannerText: 'Visiting from social media? Jump straight to all quick links & tutorials.',
    bioBannerCta: 'Open /links →',
    navPillars: 'Pillars',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navStack: 'Stack',
    navBeyond: 'Beyond Work',
    heroStatus: 'Software Developer @ Molycop Technologies · Peru',
    heroRole: 'Full-Stack Data Engineer · Economics, AI & Industrial Telemetry',
    heroBio:
      'I bridge economic thinking, data science, and production software engineering—with 5+ years of experience building cloud data pipelines, real-time industrial alerting systems, and applied AI/MLOps architectures.',
    ctaProjects: 'Explore Projects',
    ctaContact: 'Get in Touch',
    cardEducation: 'M.Sc. Data Science & AI · B.Sc. Economics',
    pillarsEyebrow: '01 / Core Intersection',
    pillarsTitle: 'Where Economic Rigor Meets Production Engineering',
    pillarsSubtitle:
      'Combining causal thinking from economics with scalable cloud pipelines and real-time operational software.',
    pillar1Title: 'Industrial Telemetry & Alerting',
    pillar1Body:
      'Designing full-stack operational monitoring, dynamic state thresholds, and hybrid cloud/on-prem pipelines for heavy industry and mining SAG mills.',
    pillar2Title: 'Applied AI, MLOps & Forecasting',
    pillar2Body:
      'Building containerized time-series forecasting, GenAI/RAG workflows, and MLflow lifecycle tracking across AWS App Runner, GCP, and InfluxDB.',
    pillar3Title: 'Economic & Business Intelligence',
    pillar3Body:
      'Translating econometric models and API data integrations into measurable commercial outcomes—from marketing ROI attribution to inventory optimization.',
    projectsEyebrow: '02 / Featured Work',
    projectsTitle: 'Open-Source Architecture & Enterprise Impact',
    projectsSubtitle: 'Selected repositories from github.com/Alvinldf alongside production case highlights.',
    filterAll: 'All',
    filterData: 'Data & AI',
    filterEng: 'Engineering',
    filterEcon: 'Economics & BI',
    viewRoleImpact: 'Role Highlights →',
    expEyebrow: '03 / Career & Credentials',
    expTitle: 'Professional Experience & Academic Foundation',
    eduHeading: 'Education',
    creatorHeading: 'Technical Content · @alvinldf',
    creatorBody:
      'Sharing practical tutorials in Spanish on Python, data storytelling, web scraping, and applied analytics for aspiring data professionals.',
    creatorCta: 'Watch on YouTube',
    stackEyebrow: '04 / Technical Arsenal',
    stackTitle: 'Production Tech Stack',
    beyondEyebrow: '05 / Beyond the Terminal',
    beyondTitle: 'Curiosity, Sports & Exploration',
    beyondSubtitle:
      'Outside data engineering, you will find me traveling across Peru, on the football pitch, or learning new disciplines.',
    capMachu: 'Machu Picchu · Travel & Exploration',
    capEsan: 'Universidad ESAN · SEDIPRO Project Leadership',
    capFootball: 'Football & Competitive Sports',
    capCohort: 'Global Markets & Economics Roots',
    contactEyebrow: "06 / Let's Connect",
    contactTitle: 'Building a Data Pipeline, AI Product, or Analytical System?',
    contactBody:
      'Whether you want to collaborate on data engineering, discuss industrial AI, or connect from YouTube and GitHub, my inbox is open.',
    copyEmailBtn: 'Copy Email',
    emailCopied: 'Email copied to clipboard!',
    footerTag: 'Built for speed, clarity, and real-time insight.',
    linksBackPortfolio: 'Full Portfolio',
    linksBio: 'Full-Stack Data Engineer · Economics, AI & Real-Time Industrial Telemetry',
    tilePortfolioTitle: 'Interactive Portfolio & Case Studies',
    tilePortfolioSub: 'Experience at Molycop, RIMAC & open-source systems',
    tileYoutubeSub: 'Python, Data Storytelling & AI tutorials',
    tileLinkedinSub: 'Connect professionally & view full background',
    tileGithubSub: 'Open-source MLOps, forecasting & econometrics repos',
    tileForecasterTitle: 'Featured: Stock Forecasting Architecture',
    tileIgSub: 'Tech journey, travel & behind the scenes',
    tileEmailSub: 'Direct email for projects & collaborations'
  },
  es: {
    bioBannerText: '¿Vienes desde Instagram o redes? Accede directo a mis enlaces rápidos y tutoriales.',
    bioBannerCta: 'Abrir /links →',
    navPillars: 'Pilares',
    navProjects: 'Proyectos',
    navExperience: 'Experiencia',
    navStack: 'Stack',
    navBeyond: 'Personal',
    heroStatus: 'Software Developer @ Molycop Technologies · Perú',
    heroRole: 'Ingeniero de Datos Full-Stack · Economía, IA y Telemetría Industrial',
    heroBio:
      'Uno el rigor analítico de la economía con la ciencia de datos y la ingeniería de software en producción: más de 5 años construyendo pipelines cloud, alertas industriales en tiempo real y arquitecturas de IA/MLOps.',
    ctaProjects: 'Ver Proyectos',
    ctaContact: 'Contactar',
    cardEducation: 'M.Sc. Ciencia de Datos e IA · Economía ESAN',
    pillarsEyebrow: '01 / Intersección Clave',
    pillarsTitle: 'Donde el Rigor Económico se Une a la Ingeniería en Producción',
    pillarsSubtitle:
      'Combinando análisis causal y econométrico con infraestructura escalable en la nube y software operativo en tiempo real.',
    pillar1Title: 'Telemetría Industrial y Alertas',
    pillar1Body:
      'Diseño de sistemas full-stack de monitoreo operativo, umbrales dinámicos y pipelines híbridos cloud/on-premise para minería y molinos SAG.',
    pillar2Title: 'IA Aplicada, MLOps y Forecasting',
    pillar2Body:
      'Arquitecturas contenerizadas de pronóstico de series temporales, flujos GenAI/RAG y trazabilidad con MLflow sobre AWS App Runner, GCP e InfluxDB.',
    pillar3Title: 'Economía y Business Intelligence',
    pillar3Body:
      'Modelos econométricos e integraciones vía API orientados a impacto medible: desde atribución de ROI digital hasta optimización de inventarios.',
    projectsEyebrow: '02 / Proyectos Destacados',
    projectsTitle: 'Arquitectura Open-Source e Impacto Empresarial',
    projectsSubtitle: 'Repositorios seleccionados de github.com/Alvinldf junto a casos reales en producción.',
    filterAll: 'Todos',
    filterData: 'Datos e IA',
    filterEng: 'Ingeniería',
    filterEcon: 'Economía y BI',
    viewRoleImpact: 'Ver Experiencia →',
    expEyebrow: '03 / Trayectoria y Formación',
    expTitle: 'Experiencia Profesional y Base Académica',
    eduHeading: 'Educación',
    creatorHeading: 'Contenido Técnico · @alvinldf',
    creatorBody:
      'Tutoriales prácticos en español sobre Python, data storytelling, web scraping y analítica aplicada en mi canal de YouTube.',
    creatorCta: 'Ver en YouTube',
    stackEyebrow: '04 / Arsenal Técnico',
    stackTitle: 'Stack Tecnológico en Producción',
    beyondEyebrow: '05 / Más Allá del Código',
    beyondTitle: 'Curiosidad, Deporte y Exploración',
    beyondSubtitle:
      'Fuera de la ingeniería de datos, disfruto recorrer el Perú, jugar fútbol y aprender nuevas disciplinas.',
    capMachu: 'Machu Picchu · Viajes y Exploración',
    capEsan: 'Universidad ESAN · Liderazgo en SEDIPRO',
    capFootball: 'Fútbol y Deporte Competitivo',
    capCohort: 'Mercados Globales y Raíces en Economía',
    contactEyebrow: '06 / Conectemos',
    contactTitle: '¿Construyendo un Pipeline de Datos, Producto de IA o Sistema Analítico?',
    contactBody:
      'Ya sea para colaborar en ingeniería de datos, conversar sobre IA industrial o conectar desde YouTube y GitHub, escríbeme directo.',
    copyEmailBtn: 'Copiar Correo',
    emailCopied: '¡Correo copiado al portapapeles!',
    footerTag: 'Construido con foco en velocidad, claridad e impacto real.',
    linksBackPortfolio: 'Portafolio Completo',
    linksBio: 'Ingeniero de Datos Full-Stack · Economía, IA y Telemetría Industrial',
    tilePortfolioTitle: 'Portafolio Interactivo y Proyectos',
    tilePortfolioSub: 'Experiencia en Molycop, RIMAC y sistemas open-source',
    tileYoutubeSub: 'Tutoriales de Python, Data Storytelling e IA',
    tileLinkedinSub: 'Conecta profesionalmente y revisa mi trayectoria',
    tileGithubSub: 'Repositorios de MLOps, forecasting y econometría',
    tileForecasterTitle: 'Destacado: Arquitectura de Forecasting Financiero',
    tileIgSub: 'Tecnología, viajes y detrás de cámaras',
    tileEmailSub: 'Contacto directo para proyectos y colaboraciones'
  }
};

let profileData = null;
let currentLang = 'en';

function detectInitialTheme() {
  const saved = localStorage.getItem('alvin_theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return 'dark';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('alvin_theme', theme);
}

function detectInitialLang(params) {
  const urlLang = params.get('lang');
  if (urlLang === 'en' || urlLang === 'es') return urlLang;
  const saved = localStorage.getItem('alvin_lang');
  if (saved === 'en' || saved === 'es') return saved;
  if (params.get('utm_source') === 'ig') return 'es';
  if (params.get('utm_source') === 'github') return 'en';
  return navigator.language && navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('lang', lang);
  localStorage.setItem('alvin_lang', lang);

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
  });

  const dict = UI_STRINGS[lang] || UI_STRINGS.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  if (!profileData) return;

  profileData.metrics.forEach((m, idx) => {
    const el = document.querySelector(`[data-i18n="metric${idx}"]`);
    if (el && m.label[lang]) el.textContent = m.label[lang];
  });

  profileData.projects.forEach((proj, idx) => {
    const badgeEl = document.querySelector(`[data-proj-badge="${idx}"]`);
    const titleEl = document.querySelector(`[data-proj-title="${idx}"]`);
    const sumEl = document.querySelector(`[data-proj-summary="${idx}"]`);
    if (badgeEl && proj.badge[lang]) badgeEl.textContent = proj.badge[lang];
    if (titleEl && proj.title[lang]) titleEl.textContent = proj.title[lang];
    if (sumEl && proj.summary[lang]) sumEl.textContent = proj.summary[lang];
  });

  profileData.experience.forEach((exp, idx) => {
    const roleEl = document.querySelector(`[data-exp-role="${idx}"]`);
    const periodEl = document.querySelector(`[data-exp-period="${idx}"]`);
    const bulletsEl = document.querySelector(`[data-exp-bullets="${idx}"]`);
    if (roleEl && exp.role[lang]) roleEl.textContent = exp.role[lang];
    if (periodEl && exp.period[lang]) periodEl.textContent = exp.period[lang];
    if (bulletsEl && exp.highlights[lang]) {
      bulletsEl.innerHTML = exp.highlights[lang].map((item) => `<li>${item}</li>`).join('');
    }
  });

  profileData.education.forEach((edu, idx) => {
    const degEl = document.querySelector(`[data-edu-deg="${idx}"]`);
    if (degEl && edu.degree[lang]) degEl.textContent = edu.degree[lang];
  });

  profileData.techStack.forEach((group, idx) => {
    const labelEl = document.querySelector(`[data-stack-label="${idx}"]`);
    if (labelEl && group.label[lang]) labelEl.textContent = group.label[lang];
  });
}

function initAnalyticsAndReferral(params, analyticsCfg = {}) {
  const utmSource = params.get('utm_source') || '';
  const utmMedium = params.get('utm_medium') || '';
  const utmContent = params.get('utm_content') || '';

  if (utmSource === 'ig' || utmContent === 'link_in_bio' || utmMedium === 'social') {
    const banner = document.getElementById('bio-banner');
    if (banner) banner.classList.add('visible');
  }

  if (utmSource) {
    sessionStorage.setItem(
      'alvin_referral',
      JSON.stringify({ utmSource, utmMedium, utmContent, landedAt: new Date().toISOString() })
    );
  }

  if (analyticsCfg.umamiWebsiteId) {
    const script = document.createElement('script');
    script.defer = true;
    script.src = analyticsCfg.umamiScriptUrl || 'https://cloud.umami.is/script.js';
    script.setAttribute('data-website-id', analyticsCfg.umamiWebsiteId);
    document.head.appendChild(script);
  }

  if (analyticsCfg.ga4MeasurementId && typeof window.gtag !== 'function') {
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsCfg.ga4MeasurementId)}`;
    document.head.appendChild(gtagScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', analyticsCfg.ga4MeasurementId);
  }

  // Strip noisy fbclid token after referral capture while keeping clean URLs
  if (analyticsCfg.stripTrackingNoise !== false && params.has('fbclid') && window.history.replaceState) {
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete('fbclid');
    window.history.replaceState({}, document.title, cleanUrl.toString());
  }
}

function trackEvent(eventName, meta = {}) {
  const referral = JSON.parse(sessionStorage.getItem('alvin_referral') || '{}');
  const payload = { ...referral, ...meta };
  if (window.umami && typeof window.umami.track === 'function') {
    window.umami.track(eventName, payload);
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}

function setupInteractions() {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang-btn');
      applyLanguage(next);
      trackEvent('switch_language', { lang: next });
    });
  });

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      trackEvent('switch_theme', { theme: next });
    });
  }

  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.project-card').forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !match;
      });
      trackEvent('filter_projects', { category: filter });
    });
  });

  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'alvinldf@gmail.com';
      await navigator.clipboard.writeText(email);
      if (toast) {
        toast.textContent = (UI_STRINGS[currentLang] || UI_STRINGS.en).emailCopied;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2400);
      }
    });
  }

  document.querySelectorAll('[data-track]').forEach((el) => {
    el.addEventListener('click', () => {
      trackEvent(el.getAttribute('data-track'));
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

async function bootstrap() {
  const params = new URLSearchParams(window.location.search);
  applyTheme(detectInitialTheme());
  currentLang = detectInitialLang(params);
  applyLanguage(currentLang);
  setupInteractions();

  try {
    const dataUrl = new URL('../../data/profile.json', import.meta.url);
    const res = await fetch(dataUrl);
    if (res.ok) {
      profileData = await res.json();
      applyLanguage(currentLang);
      initAnalyticsAndReferral(params, profileData.analytics);
      return;
    }
  } catch {
    // Fallback gracefully if opened via file:// protocol
  }
  initAnalyticsAndReferral(params, {});
}

bootstrap();
