/* ==============================================
   TGM SUISSE KIG – Main Script
   ============================================== */

// ---- Nav: scroll shadow + active link highlight ----
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}, { passive: true });

// ---- Mobile menu toggle ----
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Menu schliessen' : 'Menu öffnen');
});

// Close menu when a link is clicked
navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
    });
});

// ---- Car filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const carCards   = document.querySelectorAll('.car-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.dataset.filter;

        carCards.forEach(card => {
            const match = filter === 'all' || card.dataset.category === filter;

            if (match) {
                card.style.display = 'flex';
                // Re-trigger animation
                card.classList.remove('visible');
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => card.classList.add('visible'));
                });
            } else {
                card.style.display = 'none';
                card.classList.remove('visible');
            }
        });
    });
});

// ---- Scroll reveal ----
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();

        const offset = parseInt(getComputedStyle(document.documentElement)
            .getPropertyValue('--nav-h')) || 72;

        const top = target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({ top, behavior: 'smooth' });
    });
});

// ---- Contact form: mock submit ----
function handleSubmit(e) {
    e.preventDefault();
    const form    = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    const btn     = form.querySelector('button[type="submit"]');

    btn.disabled    = true;
    btn.textContent = 'Wird gesendet...';

    // Simulate network request
    setTimeout(() => {
        form.reset();
        btn.disabled    = false;
        btn.textContent = 'Nachricht senden';
        success.classList.add('show');

        setTimeout(() => success.classList.remove('show'), 6000);
    }, 900);
}

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id], main > section');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').replace('#', '');
                    link.style.color = href === id ? 'var(--red)' : '';
                    link.style.background = href === id ? 'var(--red-light)' : '';
                });
            }
        });
    },
    { threshold: 0.4 }
);

document.querySelectorAll('section[id]').forEach(sec => sectionObserver.observe(sec));
