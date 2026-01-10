// ============================================
// QUINTAL GYM - MAIN JAVASCRIPT FILE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initSmoothScroll();
    initCarousel();
});

// ============================================
// HEADER - Scroll Effect
// ============================================
function initHeader() {
    const header = document.getElementById('header');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Initial check
    handleScroll();
    
    // Listen for scroll
    window.addEventListener('scroll', handleScroll);
}

// ============================================
// MOBILE MENU - Toggle Functionality
// ============================================
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMobile.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const mobileLinks = navMobile.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMobile.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!menuToggle.contains(e.target) && !navMobile.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMobile.classList.remove('active');
        }
    });
}

// ============================================
// SCROLL ANIMATIONS - Intersection Observer
// ============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-fadeIn, .animate-slideLeft, .animate-slideRight');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add delay based on index for staggered animations
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add delay to elements for staggered effect
    animatedElements.forEach((el, index) => {
        el.dataset.delay = (index % 3) * 100; // Stagger by 100ms
        observer.observe(el);
    });
}

// ============================================
// SMOOTH SCROLL - Navigation Links
// ============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// CAROUSEL - Infinite Auto-Scroll
// ============================================
function initCarousel() {
    // Initialize Swiper slider for resultados (Antes/Depois)
    if (typeof Swiper === 'undefined') return;

    const swiper = new Swiper('.mySwiper', {
        loop: true,
        autoplay: { delay: 2200, disableOnInteraction: false },
        slidesPerView: 1,
        spaceBetween: 20,
        centeredSlides: true,
        breakpoints: {
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

// Initialize AOS and GSAP (if available) for extra polish
document.addEventListener('DOMContentLoaded', function(){
    if (window.AOS) AOS.init({ duration: 700, once: true });
    if (window.gsap) {
        gsap.from('.hero h1', { y: 20, opacity: 0, duration: 0.8, delay: 0.2 });
        gsap.from('.plano-card', { y: 20, opacity: 0, duration: 0.8, stagger: 0.12 });
    }

    // Simple contact form handling (if any future forms are added)
    const forms = document.querySelectorAll('form');
    forms.forEach(f => {
        f.addEventListener('submit', function(e){
            e.preventDefault();
            // basic validation
            if (validateForm(f)) {
                // simulate success
                alert('Mensagem enviada! Entrarei em contato em breve.');
                f.reset();
            } else {
                alert('Preencha os campos obrigatórios corretamente.');
            }
        });
    });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// BONUS: Counter Animation
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function update() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    
    update();
}

// ============================================
// BONUS: Form Validation (for future use)
// ============================================
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                input.classList.add('error');
            }
        }
    });
    
    return isValid;
}

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🚀 ProExpert Website', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cDesenvolvido com ❤️', 'font-size: 14px; color: #64748b;');
