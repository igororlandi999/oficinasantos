/* ========================================
   SANTOS MOTOR SERVICE - JAVASCRIPT
   ======================================== */

// ========================================
// VARIÁVEIS GLOBAIS
// ========================================
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');

// Carrossel
const carouselTrack = document.getElementById('carouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselDotsContainer = document.getElementById('carouselDots');

let currentSlide = 0;
let autoplayInterval;
const autoplayDelay = 4000;

// ========================================
// STICKY HEADER
// ========================================
function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Botão Scroll to Top
    if (window.scrollY > 600) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

window.addEventListener('scroll', handleScroll);

// ========================================
// MENU MOBILE
// ========================================
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);

// Fechar menu ao clicar em link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        toggleMenu();
    }
});

// ========================================
// SMOOTH SCROLL
// ========================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// SCROLL TO TOP
// ========================================
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// CARROSSEL
// ========================================
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

// Criar dots
function createDots() {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        carouselDotsContainer.appendChild(dot);
    }
}

// Atualizar posição do carrossel
function updateCarousel() {
    const offset = -currentSlide * 100;
    carouselTrack.style.transform = `translateX(${offset}%)`;
    
    // Atualizar dots
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Ir para slide específico
function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoplay();
}

// Próximo slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

// Slide anterior
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

// Autoplay
function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, autoplayDelay);
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
}

// Event listeners do carrossel
carouselNext.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
});

carouselPrev.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
});

// Pausar autoplay ao passar o mouse
const carouselContainer = document.querySelector('.gallery-carousel');
carouselContainer.addEventListener('mouseenter', stopAutoplay);
carouselContainer.addEventListener('mouseleave', startAutoplay);

// Suporte para swipe em mobile
let touchStartX = 0;
let touchEndX = 0;

carouselContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

carouselContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        nextSlide();
        resetAutoplay();
    }
    if (touchEndX > touchStartX + 50) {
        prevSlide();
        resetAutoplay();
    }
}

// Navegação por teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
        resetAutoplay();
    }
    if (e.key === 'ArrowRight') {
        nextSlide();
        resetAutoplay();
    }
});

// Inicializar carrossel
createDots();
startAutoplay();

// ========================================
// INTERSECTION OBSERVER - ANIMAÇÕES
// ========================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar todos os elementos com classe fade-up
const fadeUpElements = document.querySelectorAll('.fade-up');
fadeUpElements.forEach(element => {
    observer.observe(element);
});

// ========================================
// HOVER INTERATIVO - REMOVIDO (sem barra de serviços)
// ========================================

// ========================================
// PREVENÇÃO DE COMPORTAMENTOS PADRÃO
// ========================================
// Prevenir zoom em duplo toque no iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, { passive: false });

// ========================================
// PERFORMANCE - LAZY LOADING ADICIONAL
// ========================================
// Adicionar lazy loading para imagens que não têm o atributo
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img:not([loading])');
    
    if ('loading' in HTMLImageElement.prototype) {
        lazyImages.forEach(img => {
            img.loading = 'lazy';
        });
    } else {
        // Fallback para navegadores antigos
        const lazyImageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    lazyImageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            lazyImageObserver.observe(img);
        });
    }
});

// ========================================
// SCROLL HORIZONTAL - REMOVIDO (sem barra de serviços)
// ========================================

// ========================================
// ATIVAR LINK DO MENU BASEADO NA SEÇÃO
// ========================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ========================================
// BOTÕES WHATSAPP - TRACKING (OPCIONAL)
// ========================================
const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');

whatsappButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Aqui você pode adicionar tracking de analytics
        console.log('WhatsApp button clicked');
    });
});

// ========================================
// PRELOAD DE IMAGENS CRÍTICAS
// ========================================
function preloadCriticalImages() {
    const criticalImages = [
        './assets/banner.webp',
        './assets/logo.webp'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

preloadCriticalImages();

// ========================================
// AJUSTES DE ACESSIBILIDADE
// ========================================
// Adicionar indicadores de foco visíveis
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ========================================
// ANIMAÇÃO DE NÚMEROS (BADGE DE EXPERIÊNCIA)
// ========================================
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = `+${target}`;
            clearInterval(timer);
        } else {
            element.textContent = `+${Math.floor(current)}`;
        }
    }, 16);
}

// Animar quando visível
const experienceNumber = document.querySelector('.experience-number');
if (experienceNumber) {
    const experienceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateNumber(entry.target, 5);
            }
        });
    }, { threshold: 0.5 });
    
    experienceObserver.observe(experienceNumber);
}

// ========================================
// DEBUG MODE (DESENVOLVIMENTO)
// ========================================
// Descomentar para debug
/*
console.log('🚗 Santos Motor Service - Website Loaded');
console.log('Total slides:', totalSlides);
console.log('Fade-up elements:', fadeUpElements.length);
*/

// ========================================
// INICIALIZAÇÃO FINAL
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Site carregado com sucesso!');
    
    // Aplicar animação inicial suave
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ========================================
// ERROR HANDLING
// ========================================
window.addEventListener('error', (e) => {
    console.error('Erro capturado:', e.message);
});

// ========================================
// RESIZE HANDLER
// ========================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalcular dimensões se necessário
        updateCarousel();
    }, 250);
});