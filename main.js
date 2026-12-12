/**
 * MOHANNAD MOHAMED - PORTFOLIO 2027
 * CORE APPLICATION ENGINE
 * GSAP + THREE.JS + LENIS + BILINGUAL (AR/EN)
 */

class PortfolioApp {
    constructor() {
        this.lang = localStorage.getItem('moh_lang') || 'ar';
        this.data = window.PORTFOLIO_DATA[this.lang];
        this.isRTL = this.lang === 'ar';
        this.cursor = { x: 0, y: 0, lx: 0, ly: 0 };
        this.currentMotionIndex = 0;
        this.activeShowcaseIndex = 0;
        this.lenis = null;
        this.splitLines = [];

        this.init();
    }

    async init() {
        // Apply initial language state to DOM
        this.updateLangAttributes();

        try {
            // Render all dynamic content
            this.renderContent();

            // Initialize motion and interaction
            this.initLenis();
            this.initAnimations();
            this.initInteraction();
            this.initMotionLab();

            // Start preloader dismissal
            this.initPreloader();
        } catch (error) {
            console.error('Portfolio Init Error:', error);
            // Emergency dismissal if everything fails - don't keep the user stuck
            this.dismissPreloader();
        }
    }

    updateLangAttributes() {
        const d = this.data;
        document.documentElement.lang = d.lang;
        document.documentElement.dir = d.dir;
        document.body.classList.toggle('ar', this.lang === 'ar');

        // Update language buttons
        const otherLang = this.lang === 'ar' ? 'en' : 'ar';
        const otherLabel = window.PORTFOLIO_DATA[otherLang].label;
        document.querySelectorAll('[data-lang-button]').forEach(btn => {
            btn.textContent = otherLabel;
        });
    }

    toggleLanguage() {
        this.lang = this.lang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('moh_lang', this.lang);

        // Hard refresh is most robust for a "cinematic" experience with GSAP/Lenis
        window.location.reload();
    }

    renderContent() {
        const d = this.data;

        // 1. Navigation
        const navLogo = document.getElementById('navLogo');
        if (navLogo) navLogo.textContent = d.nav.logo;

        // Update pre-built nav links
        const navLinksContainer = document.getElementById('navLinks');
        if (navLinksContainer) {
            const links = navLinksContainer.querySelectorAll('.nav-link');
            // Mapping: about, work, motion, services, contact
            const keys = ['about', 'work', 'motion', 'services', 'contact'];
            links.forEach((link, i) => {
                const key = keys[i];
                if (key && d.nav[key]) link.textContent = d.nav[key];
            });
        }

        // Mobile Menu Links
        const mobileMenuLinks = document.getElementById('mobileMenuLinks');
        if (mobileMenuLinks) {
            mobileMenuLinks.innerHTML = '';
            const keys = ['about', 'work', 'motion', 'services', 'contact'];
            keys.forEach(key => {
                if (d.nav[key]) {
                    const a = document.createElement('a');
                    a.href = `#${key}`;
                    a.className = 'mobile-link';
                    a.textContent = d.nav[key];
                    a.addEventListener('click', () => this.toggleMobileMenu(false));
                    mobileMenuLinks.appendChild(a);
                }
            });
        }

        // 2. Hero
        this.setText('heroTagline', d.hero.tagline);
        this.setText('heroName1', d.hero.nameLines[0]);
        this.setText('heroName2', d.hero.nameLines[1]);
        this.setText('heroSub', d.hero.sub);
        this.setText('heroScrollLabel', d.hero.scroll);

        const heroMeta = document.getElementById('heroMeta');
        if (heroMeta) {
            heroMeta.innerHTML = d.hero.meta.map(m => `<span class="hero-meta-item">${m}</span>`).join('<span class="hero-meta-dot"></span>');
        }

        // 3. About
        this.setText('aboutLabel', d.about.label);
        const aboutHeadline = document.getElementById('aboutHeadline');
        if (aboutHeadline) aboutHeadline.innerHTML = d.about.headline;
        this.setText('aboutP1', d.about.p1);
        this.setText('aboutP2', d.about.p2);
        this.setText('interestsLabel', d.about.interestsLabel);

        const interestsList = document.getElementById('interestsList');
        if (interestsList) {
            interestsList.innerHTML = d.about.interests.map(i => `<li>${i}</li>`).join('');
        }

        // 4. Work
        this.setText('workLabel', d.work.label);
        this.setText('workSubtitle', d.work.subtitle);

        const projectsList = document.getElementById('projectsList');
        if (projectsList) {
            projectsList.innerHTML = d.projects.map((p, i) => `
                <div class="project" data-reveal>
                    <button class="project-head" aria-expanded="false" onclick="app.toggleProject(${i})">
                        <span class="project-num">${p.num}</span>
                        <h3 class="project-title">${p.title}</h3>
                        <div class="project-status ${p.status === 'Live' || p.status === 'مُنفَّذ' ? 'is-live' : ''}">
                            ${p.status}
                        </div>
                        <div class="project-toggle"></div>
                    </button>
                    <div class="project-body">
                        <div class="project-body-inner">
                            <p class="project-desc">${p.desc}</p>
                            <div class="project-foot">
                                <div class="project-tags">
                                    ${p.tech.map(t => `<span>${t}</span>`).join('')}
                                </div>
                                ${p.link ? `
                                    <a href="${p.link}" target="_blank" class="project-link">
                                        ${p.linkLabel} <span class="arrow">↗</span>
                                    </a>
                                ` : `
                                    <span class="project-coming">${p.linkLabel}</span>
                                `}
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // 5. Skills
        this.setText('skillsLabel', d.skills.label);
        this.setText('skillsSubtitle', d.skills.subtitle);
        const skillsGrid = document.getElementById('skillsGrid');
        if (skillsGrid) {
            skillsGrid.innerHTML = d.skills.groups.map(g => `
                <div class="skills-col">
                    <h4>${g.title}</h4>
                    <ul>
                        ${g.items.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            `).join('');
        }

        // 6. Philosophy
        this.setText('philosophyLabel', d.philosophy.label);
        const philosophyHeadline = document.getElementById('philosophyHeadline');
        if (philosophyHeadline) philosophyHeadline.innerHTML = d.philosophy.headline;
        this.setText('philosophyText', d.philosophy.text);

        // 7. Motion Lab
        this.setText('motionLabel', d.motion.label);
        this.setText('motionSubtitle', d.motion.subtitle);
        this.setText('motionIntro', d.motion.intro);

        const motionDots = document.getElementById('motionDemoDots');
        if (motionDots) {
            motionDots.innerHTML = d.motionItems.map((_, i) => `
                <button onclick="app.setMotionDemo(${i})" class="${i === 0 ? 'is-active' : ''}"></button>
            `).join('');
        }
        this.updateMotionDemo();

        const motionCategories = document.getElementById('motionCategories');
        if (motionCategories) {
            motionCategories.innerHTML = d.motionCategories.map(cat => `
                <div class="motion-cat">
                    <h4>${cat.title}</h4>
                    <p>${cat.desc}</p>
                </div>
            `).join('');
        }

        const videoNote = document.getElementById('videoSlotsNote');
        if (videoNote) videoNote.textContent = d.motionNote;

        // 8. Showcase
        this.setText('showcaseLabel', d.showcase.label);
        this.setText('showcaseSubtitle', d.showcase.subtitle);
        this.setText('showcaseIntro', d.showcase.intro);

        const showcaseList = document.getElementById('showcaseList');
        if (showcaseList) {
            showcaseList.innerHTML = d.showcase.items.map((item, i) => `
                <button class="showcase-item ${i === 0 ? 'is-active' : ''}" onclick="app.setShowcase(${i})">
                    <span class="si-num">${item.num}</span>
                    <span class="si-name">${item.title}</span>
                </button>
            `).join('');
        }
        this.updateShowcase();

        // 9. Services
        this.setText('servicesLabel', d.services.label);
        this.setText('servicesSubtitle', d.services.subtitle);
        const servicesGrid = document.getElementById('servicesGridEl');
        if (servicesGrid) {
            servicesGrid.innerHTML = d.services.items.map(s => `
                <div class="service" data-reveal>
                    <div class="svc-icon">${s.icon}</div>
                    <h4>${s.title}</h4>
                    <p>${s.desc}</p>
                </div>
            `).join('');
        }

        // 10. Inquiry
        this.setText('inquiryLabel', d.inquiry.label);
        const inquiryHeadline = document.getElementById('inquiryHeadline');
        if (inquiryHeadline) inquiryHeadline.innerHTML = d.inquiry.headline;
        this.setText('inquirySub', d.inquiry.sub);
        this.setText('inquiryFormTitle', d.inquiry.formTitle);
        this.setText('inquiryFormSub', d.inquiry.formSub);
        this.setText('inquirySelectLabel', d.inquiry.selectLabel);
        this.setText('inquiryMsgLabel', d.inquiry.messageLabel);
        this.setText('inquirySendLabel', d.inquiry.sendLabel);
        this.setText('inquiryNote', d.inquiry.footerNote);

        const inquirySelect = document.getElementById('inquirySelect');
        if (inquirySelect) {
            inquirySelect.innerHTML = d.inquiry.selectOptions.map(opt => `<option value="${opt}">${opt}</option>`).join('');
        }

        const inquiryMsg = document.getElementById('inquiryMessage');
        if (inquiryMsg) inquiryMsg.placeholder = d.inquiry.messagePlaceholder;

        // 11. Contact
        this.setText('contactLabel', d.contact.label);
        const contactGiantInner = document.querySelector('#contactGiant .contact-giant-inner');
        if (contactGiantInner) contactGiantInner.textContent = d.contact.label;

        const contactGrid = document.getElementById('contactGrid');
        if (contactGrid) {
            const c = d.contact;
            const platforms = [
                { id: 'telegram', data: c.telegram },
                { id: 'tiktok', data: c.tiktok },
                { id: 'github', data: c.github },
                { id: 'whatsapp', data: c.whatsapp }
            ];

            contactGrid.innerHTML = platforms.map(p => {
                if (p.id === 'whatsapp') {
                    return `
                        <div class="contact-cell is-dead">
                            <span class="cc-label">${p.data.label}</span>
                            <span class="cc-handle">${p.data.handle}</span>
                            <span class="cc-todo">${p.data.linkNote}</span>
                        </div>
                    `;
                }
                return `
                    <a href="${p.data.link}" target="_blank" class="contact-cell">
                        <span class="cc-label">${p.data.label}</span>
                        <span class="cc-handle">${p.data.handle}</span>
                        <span class="cc-arrow">↗</span>
                    </a>
                `;
            }).join('');
        }

        // 12. Footer
        this.setText('footerLeft', d.footer.left);
        this.setText('footerRight', d.footer.right);
    }

    setText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    initLenis() {
        if (typeof Lenis !== 'undefined') {
            this.lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true
            });

            const raf = (time) => {
                this.lenis.raf(time);
                requestAnimationFrame(raf);
            };
            requestAnimationFrame(raf);

            this.lenis.on('scroll', ScrollTrigger.update);
        }
    }

    initAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Scroll Progress
        gsap.to('#scrollProgress', {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: true
            }
        });

        // Nav Stuck
        ScrollTrigger.create({
            start: 'top -80',
            onUpdate: (self) => {
                document.getElementById('nav').classList.toggle('is-stuck', self.direction === 1);
            }
        });

        // Reveal Lines
        document.querySelectorAll('[data-reveal-lines]').forEach(el => {
            const text = el.textContent;
            el.innerHTML = '';
            el.style.opacity = '1';

            const words = text.split(' ');
            words.forEach(word => {
                const span = document.createElement('span');
                span.className = 'line-word';
                span.style.display = 'inline-block';
                span.style.overflow = 'hidden';
                span.innerHTML = `<span class="line-word-inner" style="display:inline-block; transform:translateY(110%)">${word}&nbsp;</span>`;
                el.appendChild(span);
            });

            gsap.to(el.querySelectorAll('.line-word-inner'), {
                y: 0,
                duration: 1.2,
                ease: 'expo.out',
                stagger: 0.02,
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%'
                }
            });
        });

        // Simple Reveal
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));

        // Magnetic Buttons
        document.querySelectorAll('.btn-magnetic').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.6, ease: 'power2.out' });
            });
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
            });
        });
    }

    initInteraction() {
        const cursor = document.getElementById('cursor');
        const ring = document.getElementById('cursorRing');

        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            window.addEventListener('mousemove', (e) => {
                this.cursor.x = e.clientX;
                this.cursor.y = e.clientY;
            });

            const renderCursor = () => {
                this.cursor.lx = gsap.utils.interpolate(this.cursor.lx, this.cursor.x, 0.2);
                this.cursor.ly = gsap.utils.interpolate(this.cursor.ly, this.cursor.y, 0.2);

                if (cursor) cursor.style.transform = `translate3d(${this.cursor.x}px, ${this.cursor.y}px, 0)`;
                if (ring) ring.style.transform = `translate3d(${this.cursor.lx}px, ${this.cursor.ly}px, 0)`;
                requestAnimationFrame(renderCursor);
            };
            renderCursor();

            document.querySelectorAll('a, button, [onclick], .project-head, .showcase-item').forEach(el => {
                el.addEventListener('mouseenter', () => ring?.classList.add('is-hover'));
                el.addEventListener('mouseleave', () => ring?.classList.remove('is-hover'));
            });
        }

        const burger = document.getElementById('navBurger');
        if (burger) burger.addEventListener('click', () => this.toggleMobileMenu());

        document.querySelectorAll('[data-lang-button]').forEach(btn => {
            btn.addEventListener('click', () => this.toggleLanguage());
        });

        const heroScroll = document.getElementById('heroScroll');
        if (heroScroll) {
            heroScroll.addEventListener('click', () => {
                this.lenis?.scrollTo('#about');
            });
        }

        const form = document.getElementById('inquiryForm');
        if (form) {
            const select = document.getElementById('inquirySelect');
            const msg = document.getElementById('inquiryMessage');
            const preview = document.getElementById('inquiryPreview');
            const sendBtn = document.getElementById('inquirySend');

            const updateInquiry = () => {
                const type = select.value;
                const body = msg.value.trim();
                const hasContent = body.length > 0;

                preview.classList.toggle('is-active', hasContent);
                if (hasContent) {
                    preview.textContent = `${type}: ${body}`;
                    const text = encodeURIComponent(`[${type}]\n${body}`);
                    sendBtn.href = `https://t.me/ump_h?text=${text}`;
                } else {
                    sendBtn.href = '#';
                }
            };

            select.addEventListener('change', updateInquiry);
            msg.addEventListener('input', updateInquiry);
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (msg.value.trim()) window.open(sendBtn.href, '_blank');
            });
        }
    }

    toggleMobileMenu(force) {
        const menu = document.getElementById('mobileMenu');
        const burger = document.getElementById('navBurger');
        const isOpen = force !== undefined ? force : !menu.classList.contains('is-open');

        menu.classList.toggle('is-open', isOpen);
        burger.classList.toggle('is-open', isOpen);
        burger.setAttribute('aria-expanded', isOpen);

        if (isOpen) this.lenis?.stop();
        else this.lenis?.start();
    }

    toggleProject(index) {
        const projects = document.querySelectorAll('.project');
        const target = projects[index];
        const isOpen = target.classList.contains('is-open');

        projects.forEach((p, i) => {
            if (i !== index) {
                p.classList.remove('is-open');
                p.querySelector('.project-body').style.maxHeight = '0';
                p.querySelector('.project-head').setAttribute('aria-expanded', 'false');
            }
        });

        target.classList.toggle('is-open', !isOpen);
        const body = target.querySelector('.project-body');
        const inner = target.querySelector('.project-body-inner');
        body.style.maxHeight = !isOpen ? inner.scrollHeight + 'px' : '0';
        target.querySelector('.project-head').setAttribute('aria-expanded', !isOpen);

        setTimeout(() => ScrollTrigger.refresh(), 800);
    }

    setMotionDemo(index) {
        this.currentMotionIndex = index;
        const buttons = document.querySelectorAll('#motionDemoDots button');
        buttons.forEach((btn, i) => btn.classList.toggle('is-active', i === index));
        this.updateMotionDemo();
    }

    updateMotionDemo() {
        const item = this.data.motionItems[this.currentMotionIndex];
        this.setText('motionDemoTag', item.type);
        this.setText('motionDemoIndex', `0${this.currentMotionIndex + 1} / 04`);
        this.setText('motionDemoTitle', item.title);
        this.setText('motionDemoDesc', item.desc);
        if (this.motionCanvas) this.motionCanvas.setDemo(item.demoType);
    }

    setShowcase(index) {
        this.activeShowcaseIndex = index;
        const items = document.querySelectorAll('.showcase-item');
        items.forEach((item, i) => item.classList.toggle('is-active', i === index));
        this.updateShowcase();
    }

    updateShowcase() {
        const item = this.data.showcase.items[this.activeShowcaseIndex];
        const panel = document.getElementById('showcasePanel');
        if (!panel) return;

        const kindLabels = {
            ar: { live: 'مباشر', concept: 'فكرة', progress: 'قيد التنفيذ' },
            en: { live: 'Live', concept: 'Concept', progress: 'In Progress' }
        };
        const kindLabel = kindLabels[this.lang][item.kind] || item.kind;

        panel.innerHTML = `
            <div class="showcase-panel-head">
                <span class="sp-kind">${kindLabel}</span>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
            <div class="showcase-preview">
                ${item.kind === 'live' && item.embedUrl ? `
                    <iframe src="${item.embedUrl}" loading="lazy"></iframe>
                ` : `
                    <div class="sp-mock">
                        <div class="sp-mock-badge">${kindLabel}</div>
                    </div>
                `}
                ${item.link ? `<a href="${item.link}" target="_blank" class="sp-open">↗</a>` : ''}
            </div>
            <div class="showcase-panel-foot">
                <div class="sp-feature-row">
                    ${item.features.map(f => `<span>${f}</span>`).join('')}
                </div>
                <div class="sp-tech">
                    ${item.tech.map(t => `<span>${t}</span>`).join('')}
                </div>
            </div>
        `;
    }

    initMotionLab() {
        const canvas = document.getElementById('motionDemoCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width, height, raf;
        let time = 0;
        let currentType = this.data.motionItems[0].demoType;

        const resize = () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        const draw = () => {
            time += 0.02;
            ctx.clearRect(0, 0, width, height);
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.fillStyle = 'rgba(255,255,255,0.5)';

            if (currentType === 'kinetic-type') {
                ctx.font = 'bold 40px Space Grotesk';
                ctx.textAlign = 'center';
                for(let i=0; i<5; i++) {
                    const off = Math.sin(time + i*0.5) * 20;
                    ctx.fillText("MOTION", width/2 + off, height/2 - 40 + i*40);
                }
            } else if (currentType === 'particle-grid') {
                const spacing = 30;
                for(let x=spacing; x<width; x+=spacing) {
                    for(let y=spacing; y<height; y+=spacing) {
                        const dist = Math.hypot(x - width/2, y - height/2);
                        const s = Math.sin(dist*0.02 - time*2) * 2;
                        ctx.beginPath();
                        ctx.arc(x, y, Math.max(0.5, 1+s), 0, Math.PI*2);
                        ctx.fill();
                    }
                }
            } else if (currentType === 'glitch-text') {
                ctx.font = '800 60px Space Grotesk';
                ctx.textAlign = 'center';
                const offX = (Math.random()-0.5) * 4;
                ctx.fillStyle = '#ff0033'; ctx.fillText("LAB", width/2 + offX, height/2 + 20);
                ctx.fillStyle = '#00ffff'; ctx.fillText("LAB", width/2 - offX, height/2 + 20);
                ctx.fillStyle = '#fff'; ctx.fillText("LAB", width/2, height/2 + 20);
            } else if (currentType === 'ascii-pulse') {
                const chars = ".:-+*#%@";
                ctx.font = '12px monospace';
                for(let x=0; x<width; x+=15) {
                    for(let y=0; y<height; y+=15) {
                        const n = Math.sin(x*0.01 + y*0.01 + time) * 0.5 + 0.5;
                        const char = chars[Math.floor(n * (chars.length-1))];
                        ctx.fillText(char, x, y);
                    }
                }
            }
            raf = requestAnimationFrame(draw);
        };

        this.motionCanvas = {
            setDemo: (type) => currentType = type,
            stop: () => cancelAnimationFrame(raf),
            start: () => { cancelAnimationFrame(raf); draw(); }
        };

        const observer = new IntersectionObserver((entries) => {
            entries[0].isIntersecting ? this.motionCanvas.start() : this.motionCanvas.stop();
        });
        observer.observe(canvas);
    }

    initPreloader() {
        const fill = document.getElementById('preloaderFill');
        let progress = 0;

        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                this.dismissPreloader();
            }
            if (fill) fill.style.width = progress + '%';
        }, 150);
    }

    dismissPreloader() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('is-gone');
            gsap.to(['#heroName1', '#heroName2'], { y: 0, duration: 1.5, ease: 'expo.out', stagger: 0.15, delay: 0.5 });
            gsap.to('[data-reveal]', { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.1, delay: 0.8 });
        }
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.app = new PortfolioApp();
});
