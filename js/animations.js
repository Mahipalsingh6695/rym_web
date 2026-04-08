/* ============================================================
   RYM — animations.js
   Shared across ALL pages:
   Scroll-triggered fade-in · Counter animation · Card tilt
   ============================================================ */

(function () {
    'use strict';

    /* ---- Scroll Animations (IntersectionObserver) ---- */
    function initScrollAnimations() {
        const elements = document.querySelectorAll('[data-animate]');
        if (!elements.length) return;

        if (!('IntersectionObserver' in window)) {
            elements.forEach(el => el.classList.add('animated'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const delay = parseInt(entry.target.dataset.delay, 10) || 0;
                setTimeout(() => entry.target.classList.add('animated'), delay);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        elements.forEach(el => observer.observe(el));
    }

    /* ---- Counter Animation ---- */
    function initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        if (!counters.length) return;

        if (!('IntersectionObserver' in window)) {
            counters.forEach(el => { el.textContent = el.dataset.count; });
            return;
        }

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                animateCount(entry.target, parseInt(entry.target.dataset.count, 10));
                counterObserver.unobserve(entry.target);
            });
        }, { threshold: 0.5 });

        counters.forEach(el => counterObserver.observe(el));
    }

    function animateCount(el, target) {
        const duration  = 2000;
        const startTime = performance.now();

        function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            el.textContent = Math.floor(target * eased);
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target;
        }
        requestAnimationFrame(update);
    }

    /* ---- Subtle Tilt on Cards ---- */
    function initCardTilt() {
        const tiltCards = document.querySelectorAll(
            '.service-card, .industry-card, .portfolio-card, .value-card'
        );
        if (window.matchMedia('(hover: none)').matches) return; // skip touch devices

        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect  = card.getBoundingClientRect();
                const cx    = (e.clientX - rect.left) / rect.width  - 0.5;
                const cy    = (e.clientY - rect.top)  / rect.height - 0.5;
                card.style.transform = `translateY(-4px) perspective(900px) rotateX(${cy * -4}deg) rotateY(${cx * 4}deg)`;
            });
            card.addEventListener('mouseleave', () => { card.style.transform = ''; });
        });
    }

    /* ---- Parallax Floating Shapes (hero only) ---- */
    function initHeroParallax() {
        const shapes = document.querySelectorAll('.shape');
        if (!shapes.length) return;
        if (window.matchMedia('(max-width: 768px)').matches) return;

        window.addEventListener('mousemove', (e) => {
            const mx = e.clientX / window.innerWidth  - 0.5;
            const my = e.clientY / window.innerHeight - 0.5;
            shapes.forEach((shape, i) => {
                const speed = (i + 1) * 12;
                shape.style.transform = `translate(${mx * speed}px, ${my * speed}px)`;
            });
        }, { passive: true });
    }

    /* ---- Boot on DOM Ready ---- */
    document.addEventListener('DOMContentLoaded', () => {
        initScrollAnimations();
        initCounters();
        initCardTilt();
        initHeroParallax();
    });

}());