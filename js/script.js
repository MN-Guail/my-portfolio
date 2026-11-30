// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link =>
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.textContent = '☰';
    })
);

// Typing effect in the hero
const words = ['CS Student 🎓', 'Python Developer 🐍', 'SQL Enthusiast 🗄️', 'Problem Solver 🧩', 'Day Trader 📈', 'Space Camp Volunteer 🚀'];
const typed = document.querySelector('.typed');
let w = 0, c = 0, deleting = false;
function type() {
    const word = Array.from(words[w]); // Array.from keeps emojis whole
    typed.textContent = word.slice(0, c).join('');
    if (!deleting && c < word.length) { c++; setTimeout(type, 90); }
    else if (!deleting) { deleting = true; setTimeout(type, 1400); }
    else if (c > 0) { c--; setTimeout(type, 45); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
}
type();

// Navbar shadow, active link and progress bar on scroll
const navbar = document.querySelector('.navbar');
const progress = document.querySelector('.progress');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (window.scrollY / max) * 100 + '%';

    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
    document.querySelectorAll('.nav-links a').forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === '#' + current)
    );
});

// Staggered reveal on scroll
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = Array.from(el.parentElement.children).filter(x => x.classList.contains('reveal'));
        el.style.transitionDelay = Math.max(siblings.indexOf(el), 0) * 0.12 + 's';
        el.classList.add('visible');
        // pop skill tags in one after another
        el.querySelectorAll('.skill-tag').forEach((t, i) => t.style.transitionDelay = 0.3 + i * 0.08 + 's');
        revealObserver.unobserve(el);
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .section-title').forEach(el => revealObserver.observe(el));

// 3D tilt on project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transitionDelay = '0s';
        card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// Emoji burst when clicking the avatar
const burst = ['🎉', '😄', '✨', '🚀', '💻', '🐍', '😎', '🔥'];
document.querySelector('.avatar-ring').addEventListener('click', e => {
    for (let i = 0; i < 8; i++) {
        const p = document.createElement('span');
        p.className = 'pop';
        p.textContent = burst[Math.floor(Math.random() * burst.length)];
        p.style.left = e.clientX + (Math.random() * 120 - 60) + 'px';
        p.style.top = e.clientY + (Math.random() * 60 - 30) + 'px';
        p.style.animationDelay = i * 0.05 + 's';
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1400);
    }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
