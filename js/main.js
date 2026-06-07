// Mobile menu
const spMenu = document.getElementById('spMenu');
const spLinks = document.getElementById('spLinks');
if (spMenu) {
    spMenu.addEventListener('click', () => spLinks.classList.toggle('open'));
    spLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => spLinks.classList.remove('open'));
    });
}

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);
reveals.forEach((el) => observer.observe(el));

// Navbar shadow on scroll
const spNav = document.getElementById('spNav');
window.addEventListener('scroll', () => {
    if (spNav) spNav.style.boxShadow = window.scrollY > 50
        ? '0 4px 20px rgba(255,107,157,0.15)' : 'none';
});

// Contact form
const spForm = document.getElementById('spForm');
if (spForm) {
    spForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = spForm.querySelector('button');
        btn.textContent = 'Message Sent! 🍬';
        setTimeout(() => { btn.textContent = 'Send Message'; spForm.reset(); }, 3000);
    });
}

// Add to cart animation
document.querySelectorAll('.sp-product .sp-btn-sm').forEach((btn) => {
    btn.addEventListener('click', () => {
        btn.textContent = 'Added! ✓';
        btn.style.background = 'var(--sp-gradient)';
        btn.style.color = 'white';
        setTimeout(() => {
            btn.textContent = 'Add to Cart';
            btn.style.background = '';
            btn.style.color = '';
        }, 2000);
    });
});