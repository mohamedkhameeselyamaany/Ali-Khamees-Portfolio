// ============================================
// ALI KHAMIS AHMED - CV PORTFOLIO
// Ultra Premium JavaScript - FIXED VERSION
// ============================================

(function() {
    'use strict';

    // ========== LANGUAGE TOGGLE ==========
    let currentLang = 'en';
    const langBtn = document.getElementById('langBtn');
    const html = document.documentElement;

    function getLocalStorage(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    function setLocalStorage(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            // Local storage may be unavailable in some environments
        }
    }

    function updateLanguage() {
        const elements = document.querySelectorAll('[data-en][data-ar]');
        elements.forEach(el => {
            const text = el.getAttribute('data-' + currentLang);
            if (text) el.textContent = text;
        });
        
        html.lang = currentLang === 'ar' ? 'ar' : 'en';
        html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        
        document.title = currentLang === 'ar' 
            ? 'علي خميس أحمد | مهندس كهرباء' 
            : 'Ali Khamis Ahmed | Electrical Engineer';
    }

    const savedLang = getLocalStorage('language');
    if (savedLang === 'ar') {
        currentLang = 'ar';
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            updateLanguage();
            setLocalStorage('language', currentLang);
            langBtn.style.transform = 'rotate(360deg)';
            setTimeout(() => { langBtn.style.transform = ''; }, 500);
        });
    }

    // ========== THEME TOGGLE ==========
    const themeBtn = document.getElementById('themeBtn');
    const themeIcon = document.getElementById('themeIcon');
    let isDark = false;

    const savedTheme = getLocalStorage('theme');
    if (savedTheme === 'dark') {
        isDark = true;
        document.body.setAttribute('data-theme', 'dark');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            isDark = !isDark;
            document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
            if (themeIcon) themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            setLocalStorage('theme', isDark ? 'dark' : 'light');
            
            if (themeIcon) {
                themeIcon.style.transform = 'rotate(180deg) scale(0)';
                setTimeout(() => { themeIcon.style.transform = ''; }, 300);
            }
        });
    }

    // ========== MOBILE MENU ==========
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.className = navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
            });
        });
    }

    // ========== SCROLL PROGRESS ==========
    const scrollProgress = document.getElementById('scrollProgress');
    
    function updateScrollProgress() {
        if (!scrollProgress) return;
        const scrolled = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = maxScroll > 0 ? (scrolled / maxScroll) * 100 + '%' : '0%';
    }

    // ========== BACK TO TOP ==========
    const backToTop = document.getElementById('backToTop');

    function updateBackToTop() {
        if (!backToTop) return;
        backToTop.classList.toggle('visible', window.scrollY > 600);
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.getElementById('navbar');

    function updateNavbar() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)';
            navbar.style.height = '70px';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.height = '80px';
        }
    }

    // ========== ACTIVE NAV LINK ==========
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
        });
    }

    // ========== REVEAL ON SCROLL ==========
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                animateStatNumbers(entry.target);
                animateLanguageBars(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ========== STAT NUMBER ANIMATION - FIXED ==========
    function animateStatNumbers(container) {
        const statNumbers = container.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const text = stat.textContent;
            // FIXED: استخدمنا [0-9.]+ بدل [\d.]+
            const numMatch = text.match(/[0-9.]+/);
            if (!numMatch) return;
            
            const targetNum = parseFloat(numMatch[0]);
            const suffix = text.replace(numMatch[0], '');
            const duration = 2000;
            const startTime = performance.now();
            
            function updateNumber(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * targetNum);
                stat.textContent = current + suffix;
                
                if (progress < 1) requestAnimationFrame(updateNumber);
                else stat.textContent = targetNum + suffix;
            }
            requestAnimationFrame(updateNumber);
        });
    }

    // ========== LANGUAGE BAR ANIMATION ==========
    function animateLanguageBars(container) {
        const bars = container.querySelectorAll('.lang-bar-fill');
        bars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => { bar.style.width = width; }, 300);
        });

        const circles = container.querySelectorAll('.lang-circle-progress');
        circles.forEach(circle => {
            const progress = circle.style.getPropertyValue('--progress');
            circle.style.setProperty('--progress', '0');
            setTimeout(() => { circle.style.setProperty('--progress', progress); }, 300);
        });
    }

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== PARALLAX EFFECT ==========
    const heroShapes = document.querySelectorAll('.shape');
    function updateParallax() {
        const scrollY = window.scrollY;
        heroShapes.forEach((shape, index) => {
            shape.style.transform = `translateY(${scrollY * (0.1 + index * 0.05)}px)`;
        });
    }

    // ========== SCROLL HANDLER ==========
    let ticking = false;
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateScrollProgress();
                updateBackToTop();
                updateNavbar();
                updateActiveNavLink();
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }
    window.addEventListener('scroll', onScroll);

    // ========== INITIALIZATION ==========
    function init() {
        updateLanguage();
        updateScrollProgress();
        updateNavbar();
        updateActiveNavLink();
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '0');
        svg.setAttribute('height', '0');
        svg.innerHTML = `
            <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style="stop-color:#6366f1"/>
                    <stop offset="100%" style="stop-color:#ec4899"/>
                </linearGradient>
            </defs>
        `;
        document.body.appendChild(svg);
        
        setTimeout(() => {
            document.querySelectorAll('.reveal').forEach(el => {
                if (el.getBoundingClientRect().top < window.innerHeight) {
                    el.classList.add('active');
                }
            });
        }, 100);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ========== KEYBOARD NAVIGATION ==========
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks) {
            navLinks.classList.remove('active');
            if (mobileMenuBtn) mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
        }
    });

    // ========== REDUCED MOTION ==========
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.querySelectorAll('.shape').forEach(s => s.style.animation = 'none');
        document.querySelectorAll('.reveal').forEach(el => {
            el.style.transition = 'none';
            el.classList.add('active');
        });
    }

    // ========== CONSOLE WELCOME ==========
    console.log('%c Ali Khamis Ahmed ', 'background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 10px;');
    console.log('%c Electrical Engineer | 14 Years Experience ', 'color: #6366f1; font-size: 14px; font-weight: 600;');
})();