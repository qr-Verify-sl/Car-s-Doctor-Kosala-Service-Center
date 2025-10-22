// Hero Section Image Rotator
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.getElementById('home');
    if (!hero) return;

    const images = [
        'assets/images/Hero/1.jpg',
        'assets/images/Hero/2.jpg',
        'assets/images/Hero/3.jpg'
    ];

    const bg1 = document.createElement('div');
    const bg2 = document.createElement('div');
    const overlay = document.createElement('div'); // New overlay div

    bg1.className = 'absolute inset-0 bg-cover bg-center transition-opacity duration-1000';
    bg2.className = 'absolute inset-0 bg-cover bg-center transition-opacity duration-1000';
    overlay.className = 'absolute inset-0 bg-black/70'; // Overlay class

    const content = hero.querySelector('.relative'); // This is the text content div

    // Insert elements in the correct order
    if (content) {
        hero.insertBefore(bg1, content);
        hero.insertBefore(bg2, content);
        hero.insertBefore(overlay, content);
        content.style.zIndex = 2;
        overlay.style.zIndex = 1;
        bg1.style.zIndex = 0;
        bg2.style.zIndex = 0;
    } else {
        hero.appendChild(bg1);
        hero.appendChild(bg2);
        hero.appendChild(overlay);
    }

    let currentIndex = 0;

    const changeImage = () => {
        const nextIndex = (currentIndex + 1) % images.length;

        const backgrounds = hero.querySelectorAll('.absolute.bg-cover');
        const currentBg = backgrounds[currentIndex % 2];
        const nextBg = backgrounds[nextIndex % 2];

        nextBg.style.backgroundImage = `url('${images[nextIndex]}')`;
        
        currentBg.style.opacity = 0;
        nextBg.style.opacity = 1;

        currentIndex = nextIndex;
    };

    bg1.style.backgroundImage = `url('${images[0]}')`;
    bg1.style.opacity = 1;
    bg2.style.opacity = 0;

    setInterval(changeImage, 5000);
});


// Smooth scrolling for navigation links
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
    });
});

// Scroll to top button functionality
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.pointerEvents = 'auto';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.pointerEvents = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Mobile menu toggle (for future implementation)
const mobileMenuBtn = document.createElement('button');
mobileMenuBtn.className = 'md:hidden text-white';
mobileMenuBtn.innerHTML = "" +
    "<svg class=\"w-6 h-6\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\">" +
    "    <path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M4 6h16M4 12h16M4 18h16\"/>" +
    "</svg>";

// Counter animation for stats
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '%');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : element.textContent.includes('%') ? '%' : '');
        }
    }, 16);
};

// Trigger counter animations when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.text-5xl');
            counters.forEach((counter, index) => {
                const text = counter.textContent;
                const value = parseInt(text.replace(/\D/g, ''));
                setTimeout(() => animateCounter(counter, value), index * 200);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.grid.md\:grid-cols-4');
if (statsSection) {
    statsObserver.observe(statsSection.parentElement);
}
