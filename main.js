/**
 * MOHANNAD PORTFOLIO 2027
 * Main logic: i18n, GSAP Motion, Motion Lab, UI
 */

class PortfolioApp {
    constructor() {
        this.data = window.PORTFOLIO_DATA;
        this.lang = localStorage.getItem('moh_lang') || 'ar';
        this.isRTL = this.lang === 'ar';

        // UI Elements
        this.nav = document.querySelector('#nav');
        this.mobileMenu = document.querySelector('#mobileMenu');
        this.cursor = { dot: document.querySelector('#cursorDot'), ring: document.querySelector('#cursorRing') };
        this.motionCanvas = document.querySelector('#motionDemoCanvas');

        this.init();
    }

    async init() {
        // 1. Language Setup
        this.setLanguage(this.lang, false);

        // 2. Smooth Scroll (Lenis)
        this.initLenis();

        // 3. UI Interactions
        this.initCursor();
        this.initMobileNav();
        this.initProjectPanels();
        this.initInquiryForm();

        // 4. Motion & Reveals (GSAP)
        this.initGSAP();

        // 5. Motion Lab
        this.initMotionLab();

        // 6. Preloader
        this.initPreloader();
    }

    /* --- I18N LOGIC --- */
    setLanguage(lang, refresh = true) {
        this.lang = lang;
        this.isRTL = lang === 'ar';
        localStorage.setItem('moh_lang', lang);

        document.documentElement.lang = lang;
        document.documentElement.dir = this.isRTL ? 'rtl' : 'ltr';
        document.body.classList.toggle('ar', this.isRTL);

        this.renderContent();

        if (refresh) {
            // Re-run GSAP reveals after content update
            ScrollTrigger.getAll().forEach(st => st.kill());
            this.initGSAP();
            ScrollTrigger.refresh();
        }
    }

    renderContent() {
        const d = this.data[this.lang];
        if (!d) return;

        // Nav
        document.querySelector('#navLogo').textContent = d.nav.logo;
        const navLinks = document.querySelectorAll('.nav-link-text');
        navLinks[0].textContent = d.nav.links.about;
        navLinks[1].textContent = d.nav.links.work;
        navLinks[2].textContent = d.nav.links.skills;
        navLinks[3].textContent = d.nav.links.contact;
        document.querySelector('#langSwitchText').textContent = d.nav.langLabel;

        // Mobile Nav
        const mobLinks = document.querySelectorAll('.mob-link-text');
        mobLinks[0].textContent = d.nav.links.about;
        mobLinks[1].textContent = d.nav.links.work;
        mobLinks[2].textContent = d.nav.links.skills;
        mobLinks[3].textContent = d.nav.links.contact;
        document.querySelector('#langSwitchMobileText').textContent = d.nav.langLabel;

        // Hero
        document.querySelector('#heroTagline').textContent = d.hero.tagline;
        document.querySelector('#heroName1').textContent = d.hero.name1;
        document.querySelector('#heroName2').textContent = d.hero.name2;
        document.querySelector('#heroSub').textContent = d.hero.sub;
        document.querySelector('#heroScroll').textContent = d.hero.scroll;

        const metaGrid = document.querySelector('#heroMeta');
        metaGrid.innerHTML = d.hero.meta.map(m => `<span>${m}</span>`).join('<span class="meta-sep">/</span>');

        // About
        document.querySelector('#aboutLabel').textContent = d.about.label;
        document.querySelector('#aboutHeadline').textContent = d.about.headline;
        document.querySelector('#aboutP1').textContent = d.about.p1;
        document.querySelector('#aboutP2').textContent = d.about.p2;
        const interests = document.querySelector('#interestsList');
        interests.innerHTML = d.about.interests.map(i => `<li>◈ ${i}</li>`).join('');

        // Work
        document.querySelector('#workLabel').textContent = d.work.label;
        document.querySelector('#workHeadline').textContent = d.work.headline;
        this.renderProjects(d.projects);

        // Skills
        document.querySelector('#skillsLabel').textContent = d.skills.label;
        document.querySelector('#skillsHeadline').textContent = d.skills.headline;
        const skillsGrid = document.querySelector('#skillsGrid');
        skillsGrid.innerHTML = d.skills.items.map(s => `
            <div class="skill-card" data-reveal>
                <div class="skill-name">${s.name}</div>
                <div class="skill-tags">${s.tags.join(' · ')}</div>
            </div>
        `).join('');

        // Philosophy
        document.querySelector('#philosophyLabel').textContent = d.philosophy.label;
        document.querySelector('#philosophyHeadline').textContent = d.philosophy.headline;
        document.querySelector('#philosophyText').textContent = d.philosophy.text;

        // Motion Lab
        document.querySelector('#motionLabel').textContent = d.motion.label;
        document.querySelector('#motionHeadline').textContent = d.motion.headline;
        document.querySelector('#motionDemoTag').textContent = d.motion.demoTag;
        document.querySelector('#motionDemoIndex').textContent = '01';
        document.querySelector('#motionCategoriesLabel').textContent = d.motion.categoriesLabel;
        document.querySelector('#videoSlotsNote').textContent = d.motionNote;

        const motionCats = document.querySelector('#motionCategories');
        motionCats.innerHTML = d.motionCategories.map(c => `<div class="mc-pill">${c}</div>`).join('');

        const videoSlots = document.querySelector('#videoSlots');
        videoSlots.innerHTML = d.motionItems.map(item => `
            <div class="video-card" data-reveal>
                <div class="vc-poster"></div>
                <div class="vc-overlay">
                    <div class="vc-title">${item.title}</div>
                    <div class="vc-play">▶</div>
                </div>
            </div>
        `).join('');

        // Showcase
        document.querySelector('#showcaseLabel').textContent = d.showcase.label;
        document.querySelector('#showcaseHeadline').textContent = d.showcase.headline;
        document.querySelector('#showcaseIntro').textContent = d.showcase.intro;
        this.renderShowcase(d.showcase.items);

        // Services
        document.querySelector('#servicesLabel').textContent = d.services.label;
        const servicesGrid = document.querySelector('#servicesGridEl');
        servicesGrid.innerHTML = d.services.items.map(s => `
            <div class="service-card" data-reveal>
                <div class="sc-icon">${s.icon}</div>
                <div class="sc-title">${s.title}</div>
                <div class="sc-desc">${s.desc}</div>
            </div>
        `).join('');

        // Inquiry
        document.querySelector('#inquiryLabel').textContent = d.inquiry.label;
        document.querySelector('#inquiryHeadline').textContent = d.inquiry.headline;
        document.querySelector('#inquiryTag').textContent = d.inquiry.tag;

        // Reset and populate select
        const select = document.querySelector('#inquirySelect');
        select.innerHTML = `<option value="" disabled selected>${d.inquiry.selectLabel}</option>` +
            d.inquiry.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');

        document.querySelector('#inquiryMessage').placeholder = d.inquiry.messagePlaceholder;
        document.querySelector('#inquirySendText').textContent = d.inquiry.sendBtn;
        document.querySelector('#inquiryNote').textContent = d.inquiry.note;

        // Contact
        document.querySelector('#contactLabel').textContent = d.contact.label;
        document.querySelector('#contactGiantText').textContent = d.contact.giant;
        this.renderContact(d.contact);

        // Footer
        document.querySelector('#footerCredit').textContent = d.footer.credit;
        document.querySelector('#footerRights').textContent = d.footer.rights;
    }

    renderProjects(projects) {
        const list = document.querySelector('#projectsList');
        list.innerHTML = projects.map((p, i) => `
            <div class="project" data-reveal>
                <div class="project-head" onclick="window.APP.toggleProject(${i})">
                    <div class="project-index">0${i+1}</div>
                    <div class="project-title">${p.title}</div>
                    <div class="project-year">${p.year}</div>
                    <div class="project-toggle" id="proj-toggle-${i}">+</div>
                </div>
                <div class="project-body" id="proj-body-${i}">
                    <div class="project-body-inner">
                        <div class="pb-left">
                            <div class="pb-desc">${p.desc}</div>
                            <div class="pb-meta">
                                <span>${p.category}</span>
                                <span>${p.tools.join(', ')}</span>
                            </div>
                        </div>
                        <div class="pb-right">
                            ${p.link ? `<a href="${p.link}" target="_blank" class="pb-link">${this.lang === 'ar' ? 'عرض المشروع' : 'View Project'} ↗</a>` : `<span class="pb-link is-disabled">${p.status}</span>`}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderShowcase(items) {
        const list = document.querySelector('#showcaseList');
        list.innerHTML = items.map((item, i) => `
            <div class="showcase-item ${i === 0 ? 'is-active' : ''}" onclick="window.APP.selectShowcase(${i})">
                <div class="si-index">0${i+1}</div>
                <div class="si-title">${item.title}</div>
            </div>
        `).join('');
        this.selectShowcase(0);
    }

    selectShowcase(index) {
        const items = document.querySelectorAll('.showcase-item');
        items.forEach((item, i) => item.classList.toggle('is-active', i === index));

        const d = this.data[this.lang].showcase.items[index];
        const panel = document.querySelector('#showcasePanel');

        panel.innerHTML = `
            <div class="sp-head">
                <div class="sp-title">${d.title}</div>
                <div class="sp-kind">${d.kind.toUpperCase()}</div>
            </div>
            <div class="sp-preview">
                ${d.kind === 'live' ? `<iframe src="${d.embedUrl}" frameborder="0"></iframe>` : `<div class="sp-mock"><span>${this.lang === 'ar' ? 'معاينة تجريبية' : 'Concept Preview'}</span></div>`}
            </div>
            <div class="sp-foot">
                <div class="sp-desc">${d.desc}</div>
                ${d.link ? `<a href="${d.link}" target="_blank" class="sp-open">${this.lang === 'ar' ? 'فتح الرابط الخارجي' : 'Open External'} ↗</a>` : ''}
            </div>
        `;
    }

    renderContact(contact) {
        const grid = document.querySelector('#contactGrid');
        grid.innerHTML = `
            <a href="${contact.telegram.link}" target="_blank" class="contact-cell">
                <div class="cc-label">${contact.telegram.label}</div>
                <div class="cc-handle">${contact.telegram.handle}</div>
                <div class="cc-arrow">↗</div>
            </a>
            <a href="${contact.tiktok.link}" target="_blank" class="contact-cell">
                <div class="cc-label">${contact.tiktok.label}</div>
                <div class="cc-handle">${contact.tiktok.handle}</div>
                <div class="cc-arrow">↗</div>
            </a>
            <a href="${contact.github.link}" target="_blank" class="contact-cell">
                <div class="cc-label">${contact.github.label}</div>
                <div class="cc-handle">${contact.github.handle}</div>
                <div class="cc-arrow">↗</div>
            </a>
            <div class="contact-cell is-dead">
                <div class="cc-label">${contact.whatsapp.label}</div>
                <div class="cc-handle">${contact.whatsapp.handle}</div>
                <div class="cc-todo">${contact.whatsapp.linkNote}</div>
            </div>
        `;
    }

    /* --- UI INTERACTIONS --- */
    initLenis() {
        if (typeof Lenis === 'undefined') return;
        this.lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        const raf = (time) => {
            this.lenis.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);

        this.lenis.on('scroll', ScrollTrigger.update);
    }

    initCursor() {
        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

        const moveCursor = (e) => {
            gsap.to(this.cursor.dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
            gsap.to(this.cursor.ring, { x: e.clientX, y: e.clientY, duration: 0.3 });
        };
        window.addEventListener('mousemove', moveCursor);

        const refreshHovers = () => {
            const hovers = document.querySelectorAll('a, button, .project-head, .showcase-item, .lang-switch, .nav-burger, select, textarea');
            hovers.forEach(el => {
                el.addEventListener('mouseenter', () => this.cursor.ring.classList.add('is-hover'));
                el.addEventListener('mouseleave', () => this.cursor.ring.classList.remove('is-hover'));
            });
        };
        refreshHovers();
        this.refreshHovers = refreshHovers;
    }

    initMobileNav() {
        const burger = document.querySelector('#navBurger');
        const links = document.querySelectorAll('.mob-link');

        const toggle = () => {
            burger.classList.toggle('is-open');
            this.mobileMenu.classList.toggle('is-open');
            document.body.style.overflow = this.mobileMenu.classList.contains('is-open') ? 'hidden' : '';
        };

        burger.addEventListener('click', toggle);
        links.forEach(l => l.addEventListener('click', toggle));
    }

    toggleProject(index) {
        const body = document.querySelector(`#proj-body-${index}`);
        const toggle = document.querySelector(`#proj-toggle-${index}`);
        const isOpen = body.classList.contains('is-open');

        // Close others
        document.querySelectorAll('.project-body').forEach((b, i) => {
            if (i !== index) {
                b.classList.remove('is-open');
                b.style.maxHeight = null;
                document.querySelector(`#proj-toggle-${i}`).textContent = '+';
            }
        });

        if (isOpen) {
            body.classList.remove('is-open');
            body.style.maxHeight = null;
            toggle.textContent = '+';
        } else {
            body.classList.add('is-open');
            body.style.maxHeight = body.scrollHeight + 'px';
            toggle.textContent = '×';
        }

        setTimeout(() => ScrollTrigger.refresh(), 300);
    }

    initInquiryForm() {
        const form = document.querySelector('#inquiryForm');
        const select = document.querySelector('#inquirySelect');
        const msg = document.querySelector('#inquiryMessage');
        const preview = document.querySelector('#inquiryPreview');

        const updatePreview = () => {
            const service = select.value || '...';
            const text = msg.value || '...';
            preview.innerHTML = `<strong>${service}:</strong> ${text}`;
        };

        select.addEventListener('change', updatePreview);
        msg.addEventListener('input', updatePreview);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const service = select.value;
            const text = msg.value;
            if (!service || !text) return;

            const fullMsg = `Hello Mohannad! I'm interested in: ${service}. \n\nMessage: ${text}`;
            const encoded = encodeURIComponent(fullMsg);
            window.open(`https://t.me/ump_h?text=${encoded}`, '_blank');
        });
    }

    /* --- GSAP MOTION --- */
    initGSAP() {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        // Nav Stuck
        ScrollTrigger.create({
            start: 'top -50',
            onEnter: () => this.nav.classList.add('is-stuck'),
            onLeaveBack: () => this.nav.classList.remove('is-stuck')
        });

        // Split text reveals
        const revealLines = document.querySelectorAll('[data-reveal-lines]');
        revealLines.forEach(el => {
            const text = el.textContent.trim();
            el.innerHTML = '';
            const lines = text.split('\n');
            lines.forEach(line => {
                if (line.trim() === '') return;
                const lineDiv = document.createElement('div');
                lineDiv.className = 'reveal-line-wrap';
                lineDiv.innerHTML = `<div class="reveal-line-inner">${line}</div>`;
                el.appendChild(lineDiv);
            });

            gsap.to(el.querySelectorAll('.reveal-line-inner'), {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                }
            });
            el.style.opacity = 1;
        });

        // Basic Fade Up
        const reveals = document.querySelectorAll('[data-reveal]');
        reveals.forEach(el => {
            gsap.fromTo(el,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%',
                    }
                }
            );
        });

        // Hero Parallax
        gsap.to('.hero-vignette', {
            opacity: 0.8,
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        if (this.refreshHovers) this.refreshHovers();
    }

    /* --- MOTION LAB --- */
    initMotionLab() {
        if (!this.motionCanvas) return;
        this.ctx = this.motionCanvas.getContext('2d');
        this.demoIndex = 0;
        this.demos = ['kinetic-type', 'particle-grid', 'glitch-text', 'ascii-pulse'];

        this.resizeMotionCanvas();
        window.addEventListener('resize', () => this.resizeMotionCanvas());

        // Navigation
        document.querySelector('#motionDemoNext').addEventListener('click', () => this.changeDemo(1));
        document.querySelector('#motionDemoPrev').addEventListener('click', () => this.changeDemo(-1));

        // Start Loop
        this.motionRAF = requestAnimationFrame((t) => this.motionLoop(t));

        // Observer to pause when off-screen
        const observer = new IntersectionObserver((entries) => {
            this.isMotionVisible = entries[0].isIntersecting;
        });
        observer.observe(this.motionCanvas);
    }

    resizeMotionCanvas() {
        const rect = this.motionCanvas.parentElement.getBoundingClientRect();
        this.motionCanvas.width = rect.width;
        this.motionCanvas.height = rect.height;
    }

    changeDemo(dir) {
        this.demoIndex = (this.demoIndex + dir + this.demos.length) % this.demos.length;
        const d = this.data[this.lang].motion;
        document.querySelector('#motionDemoIndex').textContent = `0${this.demoIndex + 1}`;
        document.querySelector('#motionDemoTitle').textContent = d.demos[this.demos[this.demoIndex]].title;
        document.querySelector('#motionDemoDesc').textContent = d.demos[this.demos[this.demoIndex]].desc;

        const dots = document.querySelectorAll('.md-dot');
        dots.forEach((dot, i) => dot.classList.toggle('is-active', i === this.demoIndex));
    }

    motionLoop(t) {
        this.motionRAF = requestAnimationFrame((t) => this.motionLoop(t));
        if (!this.isMotionVisible) return;

        const { width, height } = this.motionCanvas;
        this.ctx.clearRect(0, 0, width, height);

        const type = this.demos[this.demoIndex];
        const accent = '#ff0033';

        if (type === 'kinetic-type') {
            this.ctx.fillStyle = accent;
            this.ctx.font = 'bold 80px Zain';
            this.ctx.textAlign = 'center';
            const text = this.lang === 'ar' ? 'إبداع' : 'CREATIVE';
            for (let i = 0; i < 5; i++) {
                const offset = Math.sin(t * 0.002 + i * 0.5) * 20;
                this.ctx.globalAlpha = 1 - (i * 0.2);
                this.ctx.fillText(text, width/2 + offset, height/2 + (i * 20) - 40);
            }
        } else if (type === 'particle-grid') {
            this.ctx.fillStyle = accent;
            const spacing = 30;
            for (let x = spacing; x < width; x += spacing) {
                for (let y = spacing; y < height; y += spacing) {
                    const dist = Math.sin(t * 0.001 + (x + y) * 0.01) * 3;
                    this.ctx.beginPath();
                    this.ctx.arc(x, y, Math.max(0.5, dist), 0, Math.PI * 2);
                    this.ctx.fill();
                }
            }
        } else if (type === 'glitch-text') {
            this.ctx.fillStyle = '#fff';
            this.ctx.font = '700 60px Inter';
            this.ctx.textAlign = 'center';
            const text = 'MOHANNAD';
            if (Math.random() > 0.9) {
                this.ctx.fillStyle = accent;
                this.ctx.fillText(text, width/2 + (Math.random()-0.5)*20, height/2);
            } else {
                this.ctx.fillText(text, width/2, height/2);
            }
        } else if (type === 'ascii-pulse') {
            this.ctx.fillStyle = accent;
            this.ctx.font = '12px monospace';
            const chars = '@#%*+=-:. ';
            for (let i = 0; i < 20; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                const x = Math.random() * width;
                const y = Math.random() * height;
                this.ctx.globalAlpha = Math.random();
                this.ctx.fillText(char, x, y);
            }
        }
    }

    /* --- PRELOADER --- */
    initPreloader() {
        const preloader = document.querySelector('#preloader');
        const fill = document.querySelector('#preloaderFill');

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    preloader.classList.add('is-gone');
                    this.animateHeroIn();
                }, 500);
            }
            fill.style.width = progress + '%';
        }, 80);
    }

    animateHeroIn() {
        gsap.to('.hero-name-inner', {
            y: 0,
            duration: 1.5,
            ease: 'power4.out',
            stagger: 0.1,
            delay: 0.2
        });
        gsap.from('.hero-tagline, .hero-sub, .hero-meta, .hero-scroll', {
            opacity: 0,
            y: 20,
            duration: 1,
            stagger: 0.1,
            delay: 0.8
        });
    }
}

// Global reference
window.APP = new PortfolioApp();

// Language Switchers
function toggleLanguage() {
    const newLang = window.APP.lang === 'ar' ? 'en' : 'ar';
    window.APP.setLanguage(newLang);
}
