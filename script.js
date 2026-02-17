// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('is-active');
    navMenu.classList.toggle('is-open');
});

// Close menu when clicking a link
navMenu.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('is-active');
        navMenu.classList.remove('is-open');
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('navbar--scrolled');
    } else {
        navbar.classList.remove('navbar--scrolled');
    }
}, { passive: true });

// ===== INTERSECTION OBSERVER ANIMATIONS =====
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger the animation
            const el = entry.target;
            const delay = Array.from(el.parentElement.children)
                .filter(c => c.hasAttribute('data-animate'))
                .indexOf(el) * 80;

            setTimeout(() => {
                el.classList.add('is-visible');
            }, delay);

            observer.unobserve(el);
        }
    });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
});
