import * as THREE from 'three';

/**
 * MOHANNAD PORTFOLIO 2027
 * Hero 3D Scene (Three.js)
 * Cinematic wireframe/particle environment
 */

class HeroScene {
    constructor() {
        this.canvas = document.querySelector('#heroCanvas');
        if (!this.canvas) return;

        this.container = document.querySelector('.hero-canvas-wrap');
        this.fallback = document.querySelector('#heroFallback');

        // Settings
        this.params = {
            particles: window.innerWidth < 768 ? 1500 : 4000,
            lines: window.innerWidth < 768 ? 0.05 : 0.1,
            color: 0xff0033, // var(--accent)
            bg: 0x050505,    // var(--bg)
            mouseDist: 150,
            parallax: 0.15
        };

        this.mouse = { x: 0, y: 0, tx: 0, ty: 0 };
        this.scroll = { y: 0, ty: 0 };

        this.init();
    }

    init() {
        try {
            // Scene Setup
            this.scene = new THREE.Scene();
            this.scene.fog = new THREE.FogExp2(this.params.bg, 0.002);

            // Camera
            this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
            this.camera.position.z = 800;

            // Renderer
            this.renderer = new THREE.WebGLRenderer({
                canvas: this.canvas,
                antialias: window.devicePixelRatio < 2,
                alpha: true
            });
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setClearColor(this.params.bg, 0);

            // Create Objects
            this.createEnvironment();

            // Events
            window.addEventListener('resize', () => this.onResize());
            window.addEventListener('mousemove', (e) => this.onMouseMove(e));
            window.addEventListener('scroll', () => this.onScroll(), { passive: true });

            // Check for Reduced Motion
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReducedMotion) {
                this.render(); // Single frame
            } else {
                this.animate();
            }

            // Hide fallback if successful
            if (this.fallback) this.fallback.style.display = 'none';

        } catch (e) {
            console.error('Three.js Init Failed:', e);
            this.handleFallback();
        }
    }

    handleFallback() {
        if (this.container) this.container.style.display = 'none';
        if (this.fallback) this.fallback.style.display = 'block';
    }

    createEnvironment() {
        const geometry = new THREE.BufferGeometry();
        const vertices = [];
        const sizes = [];

        const range = 1200;

        for (let i = 0; i < this.params.particles; i++) {
            vertices.push(
                THREE.MathUtils.randFloatSpread(range * 2),
                THREE.MathUtils.randFloatSpread(range),
                THREE.MathUtils.randFloatSpread(range)
            );
            sizes.push(Math.random() * 2);
        }

        geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            color: this.params.color,
            size: 1.5,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        this.points = new THREE.Points(geometry, material);
        this.scene.add(this.points);

        // Add a subtle wireframe sphere for focus
        const sphereGeom = new THREE.SphereGeometry(300, 32, 32);
        const sphereMat = new THREE.MeshBasicMaterial({
            color: this.params.color,
            wireframe: true,
            transparent: true,
            opacity: 0.05
        });
        this.sphere = new THREE.Mesh(sphereGeom, sphereMat);
        this.scene.add(this.sphere);
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    onMouseMove(e) {
        this.mouse.tx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        this.mouse.ty = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    }

    onScroll() {
        this.scroll.ty = window.scrollY;
    }

    animate() {
        this.raf = requestAnimationFrame(() => this.animate());
        this.render();
    }

    render() {
        // Lerp mouse
        this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.05;
        this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.05;

        // Lerp scroll
        this.scroll.y += (this.scroll.ty - this.scroll.y) * 0.05;

        // Apply transformations
        if (this.points) {
            this.points.rotation.y += 0.0005;
            this.points.rotation.x += 0.0002;

            // Mouse Parallax
            this.points.position.x = this.mouse.x * 50;
            this.points.position.y = -this.mouse.y * 50;

            // Scroll Parallax
            this.points.position.z = this.scroll.y * 0.2;
        }

        if (this.sphere) {
            this.sphere.rotation.y -= 0.001;
            this.sphere.position.x = this.mouse.x * 30;
            this.sphere.position.y = -this.mouse.y * 30;
        }

        // Camera subtle movement
        this.camera.position.x += (this.mouse.x * 100 - this.camera.position.x) * 0.02;
        this.camera.position.y += (-this.mouse.y * 100 - this.camera.position.y) * 0.02;
        this.camera.lookAt(this.scene.position);

        this.renderer.render(this.scene, this.camera);
    }

    dispose() {
        cancelAnimationFrame(this.raf);
        window.removeEventListener('resize', this.onResize);
        // ... more cleanup if needed for SPA, but this is a landing page
    }
}

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.HERO_SCENE = new HeroScene();
});
