/* ============================================================
   RYM — contact.js
   Contact form validation & submission (contact page only)
   ============================================================ */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name    = form.querySelector('#name').value.trim();
            const email   = form.querySelector('#email').value.trim();
            const service = form.querySelector('#service').value;

            // Required field check
            if (!name || !email || !service) {
                highlightEmpty(form);
                return;
            }

            // Email format check
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showFieldError(form.querySelector('#email'), 'Please enter a valid email address.');
                return;
            }

            // Show success
            form.closest('.contact-form-wrapper').innerHTML = `
                <div class="form-success">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <circle cx="32" cy="32" r="30" stroke="#F5A623" stroke-width="3" fill="rgba(245,166,35,0.08)"/>
                        <path d="M20 32l8 8 16-16" stroke="#F5A623" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <h3>Thank You, ${escapeHtml(name)}!</h3>
                    <p>Your enquiry has been submitted. Our team will reach out within 24 hours.</p>
                </div>
            `;
        });

        function highlightEmpty(form) {
            ['name', 'email', 'service'].forEach(id => {
                const el = form.querySelector(`#${id}`);
                if (el && !el.value.trim()) {
                    el.style.borderColor = '#e53e3e';
                    el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
                }
            });
        }

        function showFieldError(el, msg) {
            el.style.borderColor = '#e53e3e';
            el.focus();
            el.setAttribute('title', msg);
            el.addEventListener('input', () => {
                el.style.borderColor = '';
                el.removeAttribute('title');
            }, { once: true });
        }

        function escapeHtml(str) {
            return str
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#x27;');
        }
    });

}());