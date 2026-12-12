import * as THREE from 'three';

// 1. Smooth Scroll (Lenis)
const lenis = new Lenis();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// 2. Custom Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;
let fX = 0, fY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

gsap.ticker.add(() => {
    posX += (mouseX - posX) * 0.2;
    posY += (mouseY - posY) * 0.2;
    fX += (mouseX - fX) * 0.1;
    fY += (mouseY - fY) * 0.1;

    gsap.set(cursor, { left: posX, top: posY });
    gsap.set(follower, { left: fX, top: fY });
});

// Cursor hover effects
const links = document.querySelectorAll('a, button, .project-card');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        gsap.to(follower, { scale: 2, backgroundColor: 'rgba(255, 0, 51, 0.1)', duration: 0.3 });
        gsap.to(cursor, { scale: 0.5, duration: 0.3 });
    });
    link.addEventListener('mouseleave', () => {
        gsap.to(follower, { scale: 1, backgroundColor: 'transparent', duration: 0.3 });
        gsap.to(cursor, { scale: 1, duration: 0.3 });
    });
});

// 3. Three.js Hero Background
const initThree = () => {
    const container = document.getElementById('three-canvas-container');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particle System
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: 0xff0033,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 3;

    // Animation loop
    const animate = () => {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.0005;

        // Mouse follow effect
        const targetX = (mouseX / window.innerWidth - 0.5) * 0.5;
        const targetY = (mouseY / window.innerHeight - 0.5) * 0.5;
        particlesMesh.rotation.y += (targetX - particlesMesh.rotation.y) * 0.05;
        particlesMesh.rotation.x += (targetY - particlesMesh.rotation.x) * 0.05;

        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

initThree();

// 4. GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Entrance
const tl = gsap.timeline();
tl.from('.hero h1', {
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: 'power4.out',
    stagger: 0.2
})
.from('.hero-subline', {
    opacity: 0,
    y: 20,
    duration: 1
}, '-=0.8')
.from('nav', {
    y: -50,
    opacity: 0,
    duration: 1
}, '-=1');

// Reveal elements on scroll
const fadeUps = document.querySelectorAll('.fade-up');
fadeUps.forEach(el => {
    gsap.to(el, {
        scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// About Section Text Reveal
gsap.from('.reveal-text', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 70%'
    },
    y: 50,
    opacity: 0,
    duration: 1.2,
    ease: 'power4.out'
});

// Skill Items Stagger
gsap.from('.skill-item li', {
    scrollTrigger: {
        trigger: '.skills',
        start: 'top 60%'
    },
    opacity: 0,
    x: -20,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power2.out'
});

// Parallax for Three.js Hero
gsap.to('#three-canvas-container', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: 200,
    ease: 'none'
});
