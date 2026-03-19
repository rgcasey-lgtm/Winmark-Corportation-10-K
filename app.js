document.addEventListener('DOMContentLoaded', () => {
    initAccordions();
    initMobileNav();
    highlightActiveNav();
});

function initAccordions() {
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            const isOpen = body.classList.contains('open');

            header.classList.toggle('open', !isOpen);
            body.classList.toggle('open', !isOpen);
        });
    });

    const firstHeader = document.querySelector('.section-header');
    if (firstHeader) {
        firstHeader.classList.add('open');
        firstHeader.nextElementSibling.classList.add('open');
    }
}

function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.top-bar')) {
            navLinks.classList.remove('open');
        }
    });
}

function highlightActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === page) {
            link.classList.add('active');
        }
    });
}

function expandAll() {
    document.querySelectorAll('.section-header').forEach(h => {
        h.classList.add('open');
        h.nextElementSibling.classList.add('open');
    });
}

function collapseAll() {
    document.querySelectorAll('.section-header').forEach(h => {
        h.classList.remove('open');
        h.nextElementSibling.classList.remove('open');
    });
}
