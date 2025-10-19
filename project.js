// Create AI particles background
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'ai-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.setProperty('--tx', (Math.random() - 0.5) * 400 + 'px');
        particle.style.setProperty('--ty', (Math.random() - 0.5) * 400 + 'px');
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

createParticles();

// Typing effect for hero title
const typingText = document.querySelector('.typing-effect');
const words = ['Automation', 'Intelligence', 'Optimization', 'Personalization'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    const speed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, speed);
}

setTimeout(typeEffect, 1000);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 5px 30px rgba(102, 126, 234, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinks = document.getElementById('nav-links');
const mobileMenuIcon = document.getElementById('mobile-menu-icon'); // New target for the icon

function toggleMobileMenu() {
    // 1. Toggle the menu's active state for the CSS transition
    navLinks.classList.toggle('active');
    
    // 2. Toggle the icon between bars and times (X)
    if (navLinks.classList.contains('active')) {
        mobileMenuIcon.classList.remove('fa-bars');
        mobileMenuIcon.classList.add('fa-times');
    } else {
        mobileMenuIcon.classList.remove('fa-times');
        mobileMenuIcon.classList.add('fa-bars');
    }
}

// Add click listener to the hamburger button
if (mobileMenuToggle && navLinks && mobileMenuIcon) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
}

// Smooth scrolling (Modified to also close the menu)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        // Close the menu after clicking a link, but only on small screens
        if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
            // Use the toggle function to reset both the menu state and the icon
            toggleMobileMenu();
        }
    });
});

// ... rest of your existing JS code ...

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .price-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Stats counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const text = target.textContent;
            const hasPercent = text.includes('%');
            const hasPlus = text.includes('+');
            const number = parseInt(text.replace(/[^0-9]/g, ''));
            
            if (number) {
                let current = 0;
                const increment = number / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        if (hasPlus) {
                            target.textContent = number + 'M+';
                        } else if (hasPercent) {
                            target.textContent = number + '%';
                        } else {
                            target.textContent = text;
                        }
                        clearInterval(timer);
                    } else {
                        if (hasPlus) {
                            target.textContent = Math.floor(current) + 'M+';
                        } else if (hasPercent) {
                            target.textContent = Math.floor(current) + '%';
                        } else {
                            target.textContent = Math.floor(current) + text.replace(/[0-9]/g, '');
                        }
                    }
                }, 30);
            }
            statsObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item h3').forEach(stat => {
    statsObserver.observe(stat);
});

// AI metrics animation
const metricsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const metrics = entry.target.querySelectorAll('.metric-value');
            metrics.forEach((metric, index) => {
                setTimeout(() => {
                    const text = metric.textContent;
                    const hasPercent = text.includes('%');
                    const number = parseInt(text.replace(/[^0-9]/g, ''));
                    
                    let current = 0;
                    const increment = number / 30;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            metric.textContent = hasPercent ? number + '%' : number + 'K';
                            clearInterval(timer);
                        } else {
                            metric.textContent = hasPercent ? Math.floor(current) + '%' : Math.floor(current / 1000) + 'K';
                        }
                    }, 30);
                }, index * 200);
            });
            metricsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const dashboard = document.querySelector('.ai-dashboard');
if (dashboard) {
    metricsObserver.observe(dashboard);
}
