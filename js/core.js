/* ============================================================
   RYM — core.js
   Shared across ALL pages:
   Preloader · Navbar scroll · Mobile menu · Smooth scroll
   Active nav link · Back to top
   ============================================================ */

(function () {
    'use strict';

    /* ---- Preloader ---- */
    const preloader = document.getElementById('preloader');

    function hidePreloader() {
        if (preloader && !preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
        }
    }

    window.addEventListener('load', () => setTimeout(hidePreloader, 600));
    setTimeout(hidePreloader, 3000); // Hard fallback

    /* ---- Navbar ---- */
    const navbar = document.getElementById('navbar');

    function updateNavbar() {
        if (!navbar) return;
        if (navbar.classList.contains('solid')) return; // inner pages stay solid
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    /* ---- Active Nav Link (hash-based for home, path-based for pages) ---- */
    const navLinks    = document.querySelectorAll('.nav-link, .mobile-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;

        // For page links (not anchor links)
        if (!href.startsWith('#')) {
            const linkFile = href.split('/').pop();
            if (linkFile === currentPath) link.classList.add('active');
        }
    });

    /* ---- Mobile Menu ---- */
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMobileMenu();
        });
    }

    function closeMobileMenu() {
        if (!hamburger || !mobileMenu) return;
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    /* ---- Smooth Scroll (anchor links on same page) ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#' || !targetId) return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                closeMobileMenu();
                const offset  = (navbar ? navbar.offsetHeight : 72) + 10;
                const top     = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ---- Back to Top ---- */
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 500);
        }, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---- Active link highlight on scroll (home page only) ---- */
    const sections = document.querySelectorAll('section[id]');
    if (sections.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                if (window.scrollY >= section.offsetTop - 120) {
                    current = section.id;
                }
            });
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
            });
        }, { passive: true });
    }

}());
