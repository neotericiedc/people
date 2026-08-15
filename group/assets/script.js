// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Back to top button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Skill buttons interaction
const skillBtns = document.querySelectorAll('.skill-btn');
const skillsDesc = document.querySelector('.skills-desc');

const skillDescriptions = {
    'Build': 'Prototype ideas, hardware or software — turn a rough sketch into something that actually works.',
    'Design': 'Craft clean, user-friendly interfaces and experiences that bring ideas to life.',
    'Connect': 'Build relationships with innovators, mentors, and the NEOTERIC community.'
};

skillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        skillBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const skillName = btn.textContent.trim();
        skillsDesc.textContent = skillDescriptions[skillName] || '';
    });
});

// Intersection Observer for card animation
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

const identityCard = document.querySelector('.identity-card');
if (identityCard) {
    observer.observe(identityCard);
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            navLinks.classList.remove('active');
        }
    });
});
