// Preloader
window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);
});

// Matrix Background Effect
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

function initMatrix() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%""\'#&_(),.;:?!\\|{}<>[]^~';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }

    return { charArray, fontSize, drops };
}

let matrixSettings = initMatrix();

function drawMatrix() {
    ctx.fillStyle = 'rgba(5, 5, 15, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0f0'; // Cyber green
    ctx.font = matrixSettings.fontSize + 'px monospace';

    for (let i = 0; i < matrixSettings.drops.length; i++) {
        const text = matrixSettings.charArray[Math.floor(Math.random() * matrixSettings.charArray.length)];

        // Occasional blue or purple characters for depth
        if (Math.random() > 0.95) {
            ctx.fillStyle = Math.random() > 0.5 ? '#00f3ff' : '#b500ff';
        } else {
            ctx.fillStyle = 'rgba(0, 255, 0, 0.3)';
        }

        ctx.fillText(text, i * matrixSettings.fontSize, matrixSettings.drops[i] * matrixSettings.fontSize);

        if (matrixSettings.drops[i] * matrixSettings.fontSize > canvas.height && Math.random() > 0.975) {
            matrixSettings.drops[i] = 0;
        }
        matrixSettings.drops[i]++;
    }
}

setInterval(drawMatrix, 50);

window.addEventListener('resize', () => {
    matrixSettings = initMatrix();
});

// Typing Effect
const typingText = document.querySelector('.typing-text');
const roles = [
    "B.E Computer Science and Cybersecurity",
    "Cybersecurity Enthusiast",
    "Networking & Security",
    "Vibe coder",
    "SIEM Tools"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2500; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 600; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
}

setTimeout(typeEffect, 1500); // Start typing after loader

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}


// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
}

// Active Link Highlighting
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href') && li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

// Scroll Reveal Animation
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

window.addEventListener('scroll', reveal);
// Trigger once on load
setTimeout(reveal, 1000);

// Contact Form Prevent Default
const form = document.querySelector('.contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        if (!btn) return;

        const originalText = btn.innerHTML;

        btn.innerHTML = '<span>Transmitting...</span> <i class="fas fa-spinner fa-spin"></i>';

        // Simulate API call
        setTimeout(() => {
            btn.innerHTML = '<span>Sent Successfully</span> <i class="fas fa-check"></i>';
            btn.classList.replace('btn-outline', 'btn-primary');
            e.target.reset();

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.replace('btn-primary', 'btn-outline');
            }, 3000);
        }, 1500);
    });
}
