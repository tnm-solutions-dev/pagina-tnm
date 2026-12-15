const projects = [
    {
        id: 'quiensuena',
        name: '¿Quién Suena Primero?',
        tagline: 'El juego musical para tu evento',
        description: 'Juego musical en vivo para eventos: suena una canción y los participantes compiten desde sus celulares por reconocerla primero. La partida se proyecta en una pantalla compartida y se controla desde un panel de administración, con biblioteca de canciones propia. Se ofrece como servicio de alquiler por evento: consultá disponibilidad y precios en su sitio.',
        tech: ['Node.js', 'Express', 'WebSockets', 'Oracle Cloud'],
        year: '2026',
        type: 'Web App',
        url: 'https://quiensuena.dev.ar',
        urlLabel: 'quiensuena.dev.ar',
        images: [
            'imagenes/QuienSuena/QuienSuena-1.png',
            'imagenes/QuienSuena/QuienSuena-2.png',
            'imagenes/QuienSuena/QuienSuena-3.png',
            'imagenes/QuienSuena/QuienSuena-4.png'
        ],
        logo: '<img src="imagenes/QuienSuena/logoQuienSuena.svg" alt="Logo de ¿Quién Suena Primero?">',
        related: ['menumaster', 'lookerapp']
    },
    {
        id: 'menumaster',
        name: 'MenuMaster',
        tagline: 'Sistema completo de gestión de pedidos',
        description: 'Plataforma completa de gestión de pedidos para cantinas empresariales y establecimientos de comida. Interfaz intuitiva para clientes y panel administrativo robusto con métricas en tiempo real, gestión de inventario y análisis de tendencias de consumo.',
        tech: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
        year: '2026',
        type: 'Web App',
        images: [
            'imagenes/mMaster/mMaster-1.png',
            'imagenes/mMaster/mMaster-2.png',
            'imagenes/mMaster/mMaster-3.png',
            'imagenes/mMaster/mMaster-4.png'
        ],
        logo: '<img src="imagenes/mMaster/logoMmaster.webp" alt="Logo de MenuMaster">',
        related: ['viandify', 'lookerapp']
    },
    {
        id: 'viandify',
        name: 'Viandify',
        tagline: 'Gestión moderna de pedidos de viandas',
        description: 'Plataforma web moderna que digitaliza la gestión completa de pedidos de viandas para empresas. Permite a los administradores configurar menús diarios y a los empleados realizar sus pedidos de forma simple e intuitiva, incluyendo confirmación de entregas sin necesidad de autenticación.',
        tech: ['React', 'Vite', 'Firebase', 'Cloudflare Workers'],
        year: '2026',
        type: 'Web App',
        images: [
            'imagenes/Viandify/viandify-1.png',
            'imagenes/Viandify/viandify-2.png',
            'imagenes/Viandify/viandify-3.png',
            'imagenes/Viandify/viandify-4.png',
            'imagenes/Viandify/viandify-5.png',
            'imagenes/Viandify/viandify-6.png'
        ],
        logo: '🍱',
        related: ['menumaster', 'lookerapp']
    },
    {
        id: 'lookerapp',
        name: 'LookerApp',
        tagline: 'LookerApp: Mirá, elegí y gestioná',
        description: 'Plataforma integral para crear catálogos y cartas digitales de alto impacto. Con LookerApp, los negocios centralizan su inventario en un panel profesional y lo exhiben mediante una interfaz pública optimizada. Una solución Cloud-native que permite configurar tu identidad de marca y servir tus productos al instante, sin servidores ni complicaciones.',
        tech: ['React', 'Vite', 'Firebase', 'TailwindCSS'],
        year: '2026',
        type: 'Web App',
        images: [
            'imagenes/LookerApp/LookerApp-1.png',
            'imagenes/LookerApp/LookerApp-2.png',
            'imagenes/LookerApp/LookerApp-3.png',
            'imagenes/LookerApp/LookerApp-4.png',
            'imagenes/LookerApp/LookerApp-5.png',
            'imagenes/LookerApp/LookerApp-6.png',
            'imagenes/LookerApp/LookerApp-7.png',
            'imagenes/LookerApp/LookerApp-8.png',
            'imagenes/LookerApp/LookerApp-9.png',
            'imagenes/LookerApp/LookerApp-10.png'
        ],
        logo: '<img src="imagenes/LookerApp/logoLooker.webp" alt="Logo de LookerApp">',
        related: ['vendora', 'vendora-scp']
    },
    {
        id: 'vendora',
        name: 'Vendora',
        tagline: 'Tu tienda online completa',
        description: 'Plataforma de comercio electrónico full-stack que incluye un panel de administración avanzado y una tienda online moderna. Permite a cualquier negocio crear su propia tienda en línea con gestión de productos, pedidos, pagos integrados (Mercado Pago, UALA, Modo), y diseño completamente personalizable.',
        tech: ['React', 'Vite', 'Firebase', 'TailwindCSS'],
        year: '2026',
        type: 'Web App',
        images: [
            'imagenes/Vendora/Vendora (1).png',
            'imagenes/Vendora/Vendora (2).png',
            'imagenes/Vendora/Vendora (3).png',
            'imagenes/Vendora/Vendora (4).png',
            'imagenes/Vendora/Vendora (5).png',
            'imagenes/Vendora/Vendora (6).png',
            'imagenes/Vendora/Vendora (7).png',
            'imagenes/Vendora/Vendora (8).png',
            'imagenes/Vendora/Vendora (9).png',
            'imagenes/Vendora/Vendora (10).png'
        ],
        logo: '<img src="imagenes/Vendora/logoVendora.webp" alt="Logo de Vendora">',
        related: ['vendora-scp', 'lookerapp']
    },/*
    {
        id: 'vendora-scp',
        name: 'Vendora SCP',
        tagline: 'Control de Stock y Ventas',
        description: 'Sistema de control de stock y ventas para negocios que buscan una solución sencilla pero potente. Permite gestionar productos, registrar ventas, controlar inventario en tiempo real y generar reportes básicos, todo con una interfaz limpia y fácil de usar. Compatible con [Vendora](#vendora) para una experiencia de comercio electrónico completa.',
        tech: ['React', 'Vite', 'Firebase', 'TailwindCSS'],
        year: '2026',
        images: [
            'imagenes/Vendora-SCP/Vendora-SCP (1).png',
            'imagenes/Vendora-SCP/Vendora-SCP (2).png',
            'imagenes/Vendora-SCP/Vendora-SCP (3).png',
            'imagenes/Vendora-SCP/Vendora-SCP (4).png',
            'imagenes/Vendora-SCP/Vendora-SCP (5).png',
            'imagenes/Vendora-SCP/Vendora-SCP (6).png'
        ],
        logo: '<img src="imagenes/Vendora-SCP/logoVendoraSCP.webp" alt="Logo de Vendora SCP">',
        related: ['vendora', 'gestium']
    },*/
    {
        id: 'gestium',
        name: 'Gestium',
        tagline: 'Gestión empresarial inteligente',
        description: 'Sistema integral de gestión empresarial que centraliza operaciones, inventario, ventas y reportes. Diseñado para pequeñas y medianas empresas que buscan optimizar sus procesos administrativos con una solución moderna y escalable.',
        tech: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
        year: '2026',
        type: 'Web App, Android App, Windows App',
        images: [
            'imagenes/Gestium/Gestium (1).png',
            'imagenes/Gestium/Gestium (2).png',
            'imagenes/Gestium/Gestium (3).png',
            'imagenes/Gestium/Gestium (4).png',
            'imagenes/Gestium/Gestium (5).png',
            'imagenes/Gestium/Gestium (6).png',
            'imagenes/Gestium/Gestium (7).png',
            'imagenes/Gestium/Gestium (8).png',
            'imagenes/Gestium/Gestium (9).png'
        ],
        logo: '<img src="imagenes/Gestium/gestiumLogo.webp" alt="Logo de Gestium">',
        related: ['vendora-scp', 'lookerapp']
    },
    {
        id: 'agendaplus',
        name: 'AgendaPlus',
        tagline: 'Plataforma inteligente de turnos',
        description: 'Plataforma inteligente de reservas y gestión de turnos diseñada para profesionales y negocios de servicios. Permite administrar horarios, clientes, reservas y notificaciones en tiempo real, adaptándose a rubros como barberías, peluquerías, spas, tatuadores, manicuristas, peluquerías caninas y más.', tech: ['React', 'Vite', 'Firebase', 'Firestore', 'Cloudflare Workers'],
        year: '2026',
        type: 'Web App',
        images: [
            'imagenes/AgendaPlus/AgendaPlus (1).png',
            'imagenes/AgendaPlus/AgendaPlus (2).png',
            'imagenes/AgendaPlus/AgendaPlus (3).png',
            'imagenes/AgendaPlus/AgendaPlus (4).png',
            'imagenes/AgendaPlus/AgendaPlus (5).png',
            'imagenes/AgendaPlus/AgendaPlus (6).png',
            'imagenes/AgendaPlus/AgendaPlus (7).png'
        ],
        logo: '<img src="imagenes/AgendaPlus/logoAgendaPlus.webp" alt="Logo de AgendaPlus">',
        related: ['']
    },/*
    {
        id: 'siteo',
        name: 'Siteo',
        tagline: 'Tu sitio web, siempre al día, sin depender de nadie',
        description: 'Una landing page profesional con panel de administración propio: cambiá textos, servicios, fotos de trabajos y hasta los colores del sitio cuando quieras, sin tocar código ni depender de un programador. Ideal para negocios de servicios que quieren tener presencia online moderna y mantenerla actualizada ellos mismos, con acceso privado y seguro para editar todo desde cualquier dispositivo.',
        year: '2026',
        type: 'Web Site',
        images: [
            'imagenes/Siteo/Siteo (1).png',
            'imagenes/Siteo/Siteo (2).png',
            'imagenes/Siteo/Siteo (3).png',
            'imagenes/Siteo/Siteo (4).png'
        ],
        logo: '<img src="imagenes/Siteo/logoSiteo.webp" alt="Logo de Siteo">',
        related: ['']
    }*/
];

const clients = [
    {
        nombre: "MIT ESTAMPADOS",
        sistemas: [
            { nombre: "Vendora", url: "https://mit-estampados.vercel.app/" },
            { nombre: "Gestium" }
        ],
        logo: "imagenes/Clientes/logoMIT.png",
        descripcion: "Estampados y Sublimaciones"
    },
    {
        nombre: "Casa Nissi",
        sistemas: [
            { nombre: "Vendora", url: "https://casanissi.com.ar" },
        ],
        logo: "imagenes/Clientes/logoNissi.png",
        descripcion: "Repuestos y Refrigeración"
    }
];

// Rutas por hash (#/proyecto): GitHub Pages no reescribe rutas en el servidor.
let currentView = null;
let hasInternalHistory = false;
let onGalleryKey = () => {};

function navigate(projectId) {
    hasInternalHistory = true;
    location.hash = '#/' + projectId;
}

// Convierte "Web App, Android App" en una etiqueta por cada tipo
const EXT = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function renderTypes(type = 'Web App') {
    return type.split(',').map(t => `<span class="project-tag">${t.trim()}</span>`).join('');
}

function renderHome() {
    return `
        <header class="hero">
            <div class="hero-container">
                <div class="hero-badge">Desarrollo Web & Apps</div>
                <h1 class="hero-title">
                    Construyendo
                    <span class="hero-title-highlight">soluciones digitales</span>
                    que resuelven problemas reales
                </h1>
                <p class="hero-description">
                    Especializado en aplicaciones web modernas con React, TypeScript y Firebase.
                    Desde sistemas de gestión hasta plataformas de pedidos en línea.
                </p>
                <a href="#proyectos" class="hero-cta">
                    <span>Ver proyectos</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </a>
            </div>
            <div class="hero-decoration"></div>
        </header>

        <section class="projects" id="proyectos">
            <div class="projects-container">
                <div class="section-header">
                    <h2 class="section-title">Proyectos seleccionados</h2>
                    <p class="section-subtitle">Soluciones que he desarrollado para diferentes necesidades</p>
                </div>

                <div class="projects-grid">
                    ${projects.map(project => `
                        <article class="project-card">
                            <div class="project-visual">
                                <img src="${project.images[0]}" alt="${project.name}" loading="lazy">
                                <div class="project-logo">${project.logo}</div>
                            </div>
                            <div class="project-content">
                                <div class="project-meta">
                                    <div class="project-types">${renderTypes(project.type)}</div>
                                    <span class="project-year">${project.year}</span>
                                </div>
                                <h3 class="project-title" id="${project.id}">${project.name}</h3>
                                <p class="project-tagline">${project.tagline}</p>
                                <button class="project-cta" data-project="${project.id}">
                                    Ver más
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </button>
                                ${project.url ? `<a class="project-link project-link-sm" href="${project.url}" target="_blank" rel="noopener">Visitar sitio ${EXT}</a>` : ''}
                            </div>
                        </article>
                    `).join('')}
                </div>
            </div>
        </section>

        <section class="clients" id="clientes">
            <div class="clients-container">
                <div class="section-header">
                    <h2 class="section-title">Clientes</h2>
                    <p class="section-subtitle">Negocios que confían en mis soluciones</p>
                </div>
                <div class="clients-grid">
                    ${clients.map(client => `
                        <div class="client-card">
                            <div class="client-logo">
                                ${client.logo.startsWith('imagenes/')
            ? `<img src="${client.logo}" alt="${client.nombre}">`
            : `<div class="client-logo-placeholder">${client.logo}</div>`}
                            </div>
                            <div class="client-content">
                                <h3 class="client-name">${client.nombre}</h3>
                                <div class="client-systems">
                                    ${client.sistemas.map(sistema =>
                sistema.url
                    ? `<a href="${sistema.url}" target="_blank" rel="noopener" class="system-badge">${sistema.nombre}</a>`
                    : `<span class="system-badge">${sistema.nombre}</span>`
            ).join('')}
                                </div>
                                <p class="client-description">${client.descripcion}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <footer class="footer">
            <div class="footer-container">
                <div class="footer-brand">
                    <div class="footer-logo">TNM</div>
                    <p class="footer-tagline">Soluciones digitales a medida</p>
                </div>
                <div class="footer-info">© 2026 TNM Solutions</div>
            </div>
        </footer>
    `;
}

function parseDescription(text) {
    // Convierte [Texto](#id-proyecto) en un link navegable dentro del sitio
    return text.replace(/\[([^\]]+)\]\(#([^)]+)\)/g, (_, label, id) => {
        return `<button class="inline-project-link" data-project="${id}">${label}</button>`;
    });
}

function renderProject(projectId) {
    const project = projects.find(p => p.id === projectId);

    if (!project) {
        return '';
    }

    return `
        <div class="project-page">
            <div class="project-page-header">
                <button class="back-button">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M15 10H5M10 5l-5 5 5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Volver
                </button>
            </div>

            <div class="project-page-content">
                <div class="project-page-intro">
                    <div class="project-page-logo">${project.logo}</div>
                    <h1 class="project-page-title">${project.name}</h1>
                    <p class="project-page-subtitle">${project.tagline}</p>
                    <div class="project-page-meta">
                        <div class="project-types">${renderTypes(project.type)}</div>
                        <span class="project-year">${project.year}</span>
                    </div>
                    ${project.url ? `<a class="project-link" href="${project.url}" target="_blank" rel="noopener">Visitar ${project.urlLabel || project.url} ${EXT}</a>` : ''}
                </div>

                <div class="project-page-description">
                    <h2>Sobre el proyecto</h2>
                    <p>${parseDescription(project.description)}</p>
                </div>

                <div class="project-page-tech">
                    <h2>Tecnologías</h2>
                    <div class="tech-grid">
                        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>

                <div class="project-page-gallery">
                    <h2>Galería</h2>
                    <div class="gallery-container">
                        <div class="gallery-main">
                            <button class="gallery-nav gallery-prev">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                            <div class="gallery-slides">
                                ${project.images.map((img, i) => `
                                    <div class="gallery-slide ${i === 0 ? 'active' : ''}">
                                        <img src="${img}" alt="${project.name} - Captura ${i + 1}" loading="lazy">
                                    </div>
                                `).join('')}
                            </div>
                            <button class="gallery-nav gallery-next">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        </div>
                        <div class="gallery-thumbs">
                            ${project.images.map((img, i) => `
                                <button class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
                                    <img src="${img}" alt="Miniatura ${i + 1}" loading="lazy">
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>

                ${project.related && project.related.some(id => projects.some(p => p.id === id)) ? `
                <div class="project-page-related">
                    <h2>Proyectos relacionados</h2>
                    <div class="related-grid">
                        ${project.related.map(relId => {
        const rel = projects.find(p => p.id === relId);
        if (!rel) return '';
        return `
                                <button class="related-card" data-project="${rel.id}">
                                    <div class="related-card-logo">${rel.logo}</div>
                                    <div class="related-card-info">
                                        <span class="related-card-name">${rel.name}</span>
                                        <span class="related-card-tagline">${rel.tagline}</span>
                                    </div>
                                    <svg class="related-card-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </button>
                            `;
    }).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        </div>
    `;
}

function renderPage() {
    const app = document.getElementById('app');
    const hash = window.location.hash;
    let projectId = hash.startsWith('#/') ? hash.slice(2) : '';

    if (projectId && !projects.some(p => p.id === projectId)) {
        history.replaceState(null, '', '#/');
        projectId = '';
    }

    const view = projectId || 'home';
    if (view !== currentView) {
        currentView = view;
        onGalleryKey = () => {};

        if (projectId) {
            app.innerHTML = renderProject(projectId);
            attachGalleryListeners();
        } else {
            app.innerHTML = renderHome();
            attachHomeListeners();
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        animateOnScroll();
    }

    // Anclas de sección (#proyectos, #clientes)
    if (!projectId && hash.length > 1 && !hash.startsWith('#/')) {
        document.getElementById(hash.slice(1))?.scrollIntoView();
    }
}

function attachHomeListeners() {
    document.querySelectorAll('[data-project]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = e.currentTarget.dataset.project;
            navigate(projectId);
        });
    });
}

function attachGalleryListeners() {
    // Related project buttons (sidebar cards + inline links)
    document.querySelectorAll('[data-project]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            navigate(e.currentTarget.dataset.project);
        });
    });

    document.querySelector('.back-button')?.addEventListener('click', () => {
        if (hasInternalHistory) history.back();
        else location.hash = '#/';
    });

    let currentSlide = 0;
    const slides = document.querySelectorAll('.gallery-slide');
    const thumbs = document.querySelectorAll('.gallery-thumb');

    function showSlide(index) {
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides.forEach(s => s.classList.remove('active'));
        thumbs.forEach(t => t.classList.remove('active'));

        slides[currentSlide].classList.add('active');
        thumbs[currentSlide].classList.add('active');
    }

    document.querySelector('.gallery-prev')?.addEventListener('click', () => {
        showSlide(currentSlide - 1);
    });

    document.querySelector('.gallery-next')?.addEventListener('click', () => {
        showSlide(currentSlide + 1);
    });

    thumbs.forEach((thumb, index) => {
        thumb.addEventListener('click', () => showSlide(index));
    });

    onGalleryKey = (e) => {
        if (e.key === 'ArrowLeft') showSlide(currentSlide - 1);
        if (e.key === 'ArrowRight') showSlide(currentSlide + 1);
    };
}

function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.project-card, .client-card').forEach(el => {
        observer.observe(el);
    });
}

document.addEventListener('keydown', (e) => onGalleryKey(e));
window.addEventListener('hashchange', renderPage);
renderPage();
