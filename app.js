const translations = {
  es: {
    pageTitle: "Eduardo Estefanía Ovejero — Portfolio",
    skipToContent: "Saltar al contenido principal",
    nav: {
      projects: "Proyectos",
      education: "Educación",
      skills: "Habilidades",
      contact: "Contacto",
    },
    hero: {
      badge: "Disponible para prácticas y oportunidades junior",
      subtitle:
        "Estudiante de último curso de Ingeniería Informática (Mención en Computación) en CUNEF Universidad. Apasionado por la Inteligencia Artificial, el Procesamiento de Lenguaje Natural, el Machine Learning y el desarrollo web full-stack.",
      downloadCv: "Descargar CV (PDF)",
      viewProjects: "Explorar proyectos",
    },
    stats: {
      gpa: "Nota media · 180 ECTS",
      english: "Inglés · Cambridge Advanced",
      repos: "Proyectos en GitHub",
      location: "Pozuelo de Alarcón, España",
    },
    projects: {
      eyebrow: "Portafolio técnico",
      title: "Proyectos Destacados",
      filterAll: "Todos",
      filterAi: "IA & ML",
      filterWeb: "Web",
      filterSystems: "Sistemas",
      featured: "Destacado",
      viewCode: "Ver en GitHub",
    },
    education: {
      eyebrow: "Trayectoria académica",
      title: "Educación y Formación",
      degreeDate: "2023 – Actualidad (previsto 2027)",
      degreeTitle: "Grado en Ingeniería Informática (Mención en Computación)",
      degreeDesc:
        "Nota media: 7,56 / 10 (180 ECTS superados). Destacando en Redes Neuronales (8,8), Aprendizaje Automático (8,7) y Computación Numérica (8,5).",
      hsTitle: "Bachillerato Tecnológico",
    },
    extras: {
      languagesTitle: "Idiomas",
      spanishLabel: "Español:",
      spanishLevel: "Nativo",
      englishLabel: "Inglés:",
      englishLevel: "C1 — Cambridge Advanced (CAE)",
      trainingTitle: "Formación Complementaria",
      utad: "<strong>Hacking School I y II</strong> (Ciberseguridad y Nuevas Tecnologías) — Universidad U-tad (2017).",
      dublin:
        "<strong>Estancias en el extranjero:</strong> Cursos intensivos de inglés en Dublín, Irlanda (Veranos 2014–2016).",
      volunteeringTitle: "Voluntariado",
      volunteeringDesc:
        "Fundación Madrina (reparto de alimentos) y Fundación Gil Gayarre (apoyo social).",
    },
    skills: {
      eyebrow: "Stack tecnológico",
      title: "Habilidades Técnicas",
      languages: "Lenguajes",
      ai: "IA y Datos",
      web: "Web y Herramientas",
      db: "Bases de Datos",
    },
    contact: {
      eyebrow: "Hablemos",
      title: "Contacto",
      desc: "¿Quieres comentar un proyecto, colaborar o conectar profesionalmente? Escríbeme y hablamos.",
      copy: "Copiar email",
      copied: "¡Copiado!",
      cv: "CV (PDF)",
    },
    footer: {
      lastUpdated: "Última actualización:",
      backTop: "Volver arriba ↑",
    },
  },
  en: {
    pageTitle: "Eduardo Estefanía Ovejero — Portfolio",
    skipToContent: "Skip to main content",
    nav: {
      projects: "Projects",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      badge: "Open to internships & junior roles",
      subtitle:
        "Final-year Computer Science student (Computing specialization) at CUNEF University. Passionate about Artificial Intelligence, Natural Language Processing, Machine Learning, and full-stack web development.",
      downloadCv: "Download CV (PDF)",
      viewProjects: "Explore projects",
    },
    stats: {
      gpa: "GPA · 180 ECTS completed",
      english: "English · Cambridge Advanced",
      repos: "GitHub Repositories",
      location: "Madrid, Spain",
    },
    projects: {
      eyebrow: "Technical portfolio",
      title: "Featured Projects",
      filterAll: "All",
      filterAi: "AI & ML",
      filterWeb: "Web",
      filterSystems: "Systems",
      featured: "Featured",
      viewCode: "View on GitHub",
    },
    education: {
      eyebrow: "Academic background",
      title: "Education & Training",
      degreeDate: "2023 – Present (expected 2027)",
      degreeTitle: "B.Sc. in Computer Science (Computing Specialization)",
      degreeDesc:
        "GPA: 7.56 / 10 (180 ECTS completed). Top grades in Neural Networks (8.8), Machine Learning (8.7), and Numerical Computing (8.5).",
      hsTitle: "Technological Baccalaureate",
    },
    extras: {
      languagesTitle: "Languages",
      spanishLabel: "Spanish:",
      spanishLevel: "Native",
      englishLabel: "English:",
      englishLevel: "C1 — Cambridge Advanced (CAE)",
      trainingTitle: "Additional Training",
      utad: "<strong>Hacking School I & II</strong> (Cybersecurity & Emerging Technologies) — U-tad University (2017).",
      dublin:
        "<strong>International stays:</strong> Intensive English courses in Dublin, Ireland (Summers 2014–2016).",
      volunteeringTitle: "Volunteering",
      volunteeringDesc:
        "Fundación Madrina (food distribution) and Fundación Gil Gayarre (social support).",
    },
    skills: {
      eyebrow: "Tech stack",
      title: "Technical Skills",
      languages: "Languages",
      ai: "AI & Data",
      web: "Web & Tools",
      db: "Databases",
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Contact",
      desc: "Interested in discussing a project, collaborating, or connecting professionally? Feel free to reach out.",
      copy: "Copy email",
      copied: "Copied!",
      cv: "CV (PDF)",
    },
    footer: {
      lastUpdated: "Last updated:",
      backTop: "Back to top ↑",
    },
  },
};

const projects = [
  {
    id: "nlp-esperanto",
    category: "ai",
    featured: true,
    url: "https://github.com/EduardoEO/nlp-esperanto-practice",
    tags: ["Python", "NLP", "Scikit-Learn", "ETL", "GitHub Actions", "MkDocs"],
    date: { es: "Noviembre 2026", en: "November 2026" },
    title: {
      es: "NLP Esperanto — Librería de NLP y Clasificación Científica",
      en: "NLP Esperanto — Rule-Based NLP Library & Scientific Classification",
    },
    description: {
      es: "Librería de Procesamiento de Lenguaje Natural en Python puro con API estilo spaCy y sistema completo de clasificación temática sobre corpus de Vikipedio.",
      en: "Pure-Python rule-based NLP library featuring a spaCy-inspired API and an end-to-end scientific text classification pipeline built from Wikipedia.",
    },
    highlights: {
      es: [
        "Tokenizador exacto, POS tagging universal, lematizador y análisis morfológico sin librerías externas de NLP.",
        "Pipeline ETL (1.500 párrafos), integración con Scikit-Learn (StratifiedGroupKFold, GridSearchCV) y CI automatizada.",
      ],
      en: [
        "Exact tokenizer, Universal POS tagger, lemmatizer, and morphological analyzer with zero external NLP dependencies.",
        "Reproducible ETL pipeline (1,500 paragraphs), Scikit-Learn integration (StratifiedGroupKFold, GridSearchCV), and CI.",
      ],
    },
  },
  {
    id: "employee-attrition",
    category: "ai",
    featured: true,
    url: "https://github.com/EduardoEO/employee-attrition-prediction",
    tags: ["Python", "NumPy", "Scikit-Learn", "SMOTE", "Jupyter"],
    date: { es: "Abril 2026", en: "April 2026" },
    title: {
      es: "Predicción de Fuga de Talentos (Employee Attrition)",
      en: "Employee Attrition Prediction",
    },
    description: {
      es: "Modelado iterativo de clasificación binaria para predecir rotación de empleados frente a un fuerte desbalanceo de clases (~16%).",
      en: "Iterative binary classification workflow predicting employee turnover under strong class imbalance (~16% attrition rate).",
    },
    highlights: {
      es: [
        "Regresión Logística implementada desde cero en NumPy con descenso de gradiente y cálculo matricial.",
        "Optimización de Recall mediante Random Undersampling, SMOTE y búsqueda de hiperparámetros (GridSearchCV).",
      ],
      en: [
        "From-scratch Logistic Regression implemented in NumPy using matrix calculus and gradient descent.",
        "Recall optimization through Random Undersampling, SMOTE, and hyperparameter tuning (GridSearchCV).",
      ],
    },
  },
  {
    id: "pistaya",
    category: "web",
    featured: true,
    url: "https://github.com/EduardoEO/pistaya",
    tags: ["Node.js", "Express", "MongoDB", "JavaScript", "Docker", "OpenAPI 3"],
    date: { es: "Noviembre 2026", en: "November 2026" },
    title: {
      es: "PistaYa — Aplicación Web de Reserva de Pistas Deportivas",
      en: "PistaYa — Sports Court Booking Web App",
    },
    description: {
      es: "Aplicación web full-stack para consultar disponibilidad en tiempo real, reservar pistas deportivas y gestionar métricas administrativas.",
      en: "Full-stack web application for real-time sports court availability, booking rules, cancellations, and an admin analytics dashboard.",
    },
    highlights: {
      es: [
        "Desarrollo del frontend (HTML5, CSS3, ES Modules) y documentación OpenAPI 3 / Swagger UI sobre MVC con Node.js, Express y MongoDB.",
        "Despliegue con Docker Compose, CI en GitHub Actions, 29 tests automatizados y accesibilidad WCAG 2.1 AA.",
      ],
      en: [
        "Built the frontend (HTML5, CSS3, ES Modules) and OpenAPI 3 / Swagger UI docs on a layered MVC Node.js, Express & MongoDB backend.",
        "Containerized with Docker Compose, GitHub Actions CI, 29 automated tests, and verified WCAG 2.1 AA accessibility.",
      ],
    },
  },
  {
    id: "fertility-mlp",
    category: "ai",
    featured: false,
    url: "https://github.com/EduardoEO/fertility-prediction-mlp",
    tags: ["Python", "MLP", "Scikit-Learn", "SMOTE", "Deep Learning"],
    date: { es: "Abril 2026", en: "April 2026" },
    title: {
      es: "Predicción de Fertilidad mediante Redes Neuronales (MLP)",
      en: "Male Fertility Prediction with Neural Networks (MLP)",
    },
    description: {
      es: "Arquitectura de Perceptrón Multicapa (MLP) para cribado clínico no invasivo de alteraciones seminales sobre el dataset UCI Fertility.",
      en: "Multilayer Perceptron (MLP) neural network for non-invasive clinical screening of male fertility alterations on the UCI Fertility dataset.",
    },
    highlights: {
      es: [
        "Tratamiento de desbalanceo de clases con SMOTE y validación rigurosa de métricas de clasificación.",
      ],
      en: [
        "Handled class imbalance with SMOTE and comprehensive classification evaluation.",
      ],
    },
  },
  {
    id: "volcanolake",
    category: "ai",
    featured: false,
    url: "https://github.com/EduardoEO/VolcanoLake",
    tags: ["Python", "Q-Learning", "Gymnasium", "Reinforcement Learning"],
    date: { es: "Noviembre 2025", en: "November 2025" },
    title: {
      es: "VolcanoLake — Agente de Aprendizaje por Refuerzo",
      en: "VolcanoLake — Reinforcement Learning Agent (Q-Learning)",
    },
    description: {
      es: "Entorno personalizado basado en Gymnasium y agente Q-Learning entrenado en tres versiones evolutivas con movimiento en 8 direcciones.",
      en: "Custom Gymnasium environment and Q-Learning agent developed across three evolutionary versions with 8-directional movement.",
    },
    highlights: {
      es: [
        "Wrappers personalizados, mecánicas de deslizamiento estocástico en agua, obstáculos de lava y recolección de tesoros.",
      ],
      en: [
        "Custom wrappers, stochastic water slipping dynamics, lava hazards, and treasure collection rewards.",
      ],
    },
  },
  {
    id: "banking-cpp",
    category: "systems",
    featured: false,
    url: "https://github.com/EduardoEO/banking-system-oop",
    tags: ["C++17", "OOP", "CLI", "File Persistence"],
    date: { es: "Mayo 2025", en: "May 2025" },
    title: {
      es: "Simulador de Sistema Bancario en C++17",
      en: "Banking System Simulation in C++17",
    },
    description: {
      es: "Simulación bancaria modular en C++17 con menús interactivos en línea de comandos y persistencia de datos en ficheros.",
      en: "Modular C++17 banking system simulation featuring interactive CLI menus and persistent file-based data storage.",
    },
    highlights: {
      es: [
        "Gestión de cuentas, operaciones y almacenamiento persistente aplicando encapsulación y diseño modular.",
      ],
      en: [
        "Account operations, modular class hierarchy, and persistent file storage in modern C++17.",
      ],
    },
  },
  {
    id: "supermarket-java",
    category: "systems",
    featured: false,
    url: "https://github.com/EduardoEO/supermarket-management-system",
    tags: ["Java", "OOP", "Desktop App"],
    date: { es: "Noviembre 2024", en: "November 2024" },
    title: {
      es: "Sistema de Gestión de Supermercado",
      en: "Supermarket Management System",
    },
    description: {
      es: "Aplicación de escritorio en Java para la gestión integral de inventario, ventas y proveedores aplicando principios de Programación Orientada a Objetos.",
      en: "Java desktop application for managing supermarket inventory, sales processing, and supplier records using Object-Oriented Programming.",
    },
    highlights: {
      es: [
        "Arquitectura modular orientada a objetos para control de stock, facturación y registro de proveedores.",
      ],
      en: [
        "Modular object-oriented architecture covering stock control, sales workflows, and supplier management.",
      ],
    },
  },
];

let currentLang = localStorage.getItem("portfolio-lang") || "es";
let currentFilter = "all";
let lastUpdatedIso = "2026-12-01";

function renderLastUpdated() {
  const el = document.getElementById("last-updated-date");
  if (!el) return;

  const date = new Date(lastUpdatedIso);
  if (Number.isNaN(date.getTime())) return;

  const locale = currentLang === "es" ? "es-ES" : "en-US";
  el.dateTime = date.toISOString().slice(0, 10);
  el.textContent = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

async function initLastUpdated() {
  renderLastUpdated();
  try {
    const res = await fetch(
      "https://api.github.com/repos/EduardoEO/EduardoEO.github.io/commits?per_page=1",
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return;
    const commits = await res.json();
    const commitDate = commits?.[0]?.commit?.committer?.date;
    if (commitDate) {
      lastUpdatedIso = commitDate;
      renderLastUpdated();
    }
  } catch {
    // Keep fallback date if offline or rate-limited
  }
}

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function applyTranslations() {
  const dict = translations[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = getNestedValue(dict, key);
    if (typeof value === "string") {
      if (value.includes("<strong>")) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });

  document.querySelectorAll("[data-lang-indicator]").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-lang-indicator") === currentLang);
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.setAttribute(
      "aria-label",
      currentLang === "es" ? "Switch language to English" : "Cambiar idioma a español"
    );
  }
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const dict = translations[currentLang].projects;
  const filtered =
    currentFilter === "all"
      ? projects
      : projects.filter((project) => project.category === currentFilter);

  grid.innerHTML = filtered
    .map((project) => {
      const highlightsHtml = project.highlights[currentLang]
        .map((item) => `<li>${item}</li>`)
        .join("");

      const tagsHtml = project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

      const featuredBadge = project.featured
        ? `<span class="featured-badge">${dict.featured}</span>`
        : "";

      return `
        <article class="project-card">
          <div class="project-top">
            <div class="project-badges">
              ${featuredBadge}
            </div>
            <span class="project-date">${project.date[currentLang]}</span>
          </div>
          <h3 class="project-title">${project.title[currentLang]}</h3>
          <p class="project-desc">${project.description[currentLang]}</p>
          <ul class="project-highlights">${highlightsHtml}</ul>
          <div class="project-footer">
            <div class="tag-list">${tagsHtml}</div>
            <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="project-link">
              <span>${dict.viewCode}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const initialTheme = saved || "light";
  document.documentElement.setAttribute("data-theme", initialTheme);

  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

function initLanguage() {
  const langBtn = document.getElementById("lang-toggle");
  if (!langBtn) return;

  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    localStorage.setItem("portfolio-lang", currentLang);
    applyTranslations();
    renderProjects();
    renderLastUpdated();
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderProjects();
    });
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("eduardoestefaniao@gmail.com");
      copyBtn.textContent = translations[currentLang].contact.copied;
      setTimeout(() => {
        copyBtn.textContent = translations[currentLang].contact.copy;
      }, 2000);
    } catch {
      window.location.href = "mailto:eduardoestefaniao@gmail.com";
    }
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initLanguage();
  initFilters();
  initMobileMenu();
  initCopyEmail();
  applyTranslations();
  renderProjects();
  initLastUpdated();
  initReveal();
});
