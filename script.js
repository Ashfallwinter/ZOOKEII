/* ═══════════════════════════════════════════════════════════
   PrintForge — JavaScript Interactivity
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Typing Text Animation (GSAP-powered) ───
    const typingTextEl = document.getElementById('typing-text');
    const typingCursorEl = document.getElementById('typing-cursor');

    if (typingTextEl && typingCursorEl && typeof gsap !== 'undefined') {
        const phrases = ['Ideas', 'Designs', 'Creations', 'Dreams', 'Vision'];
        let currentPhraseIndex = 0;
        let currentCharIndex = 0;
        let isDeleting = false;
        const typingSpeed = 80;
        const deletingSpeed = 40;
        const pauseDuration = 2200;
        const initialDelay = 600;

        // GSAP cursor blink
        gsap.to(typingCursorEl, {
            opacity: 0,
            duration: 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut'
        });

        function typeAnimation() {
            const currentPhrase = phrases[currentPhraseIndex];

            if (!isDeleting) {
                // Typing
                if (currentCharIndex <= currentPhrase.length) {
                    typingTextEl.textContent = currentPhrase.substring(0, currentCharIndex);
                    currentCharIndex++;
                    setTimeout(typeAnimation, typingSpeed + Math.random() * 40);
                } else {
                    // Pause then start deleting
                    setTimeout(() => {
                        isDeleting = true;
                        typeAnimation();
                    }, pauseDuration);
                }
            } else {
                // Deleting
                if (currentCharIndex > 0) {
                    currentCharIndex--;
                    typingTextEl.textContent = currentPhrase.substring(0, currentCharIndex);
                    setTimeout(typeAnimation, deletingSpeed);
                } else {
                    // Move to next phrase
                    isDeleting = false;
                    currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
                    setTimeout(typeAnimation, 300);
                }
            }
        }

        // Start after initial delay
        setTimeout(typeAnimation, initialDelay);
    }

    // ─── Floating Navbar Scroll Effect ───
    const floatingNav = document.getElementById('floating-nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        // Hide if scrolling down past 100px, show if scrolling up
        if (currentScroll > 100) {
            if (currentScroll > lastScroll) {
                floatingNav.classList.add('hidden');
            } else {
                floatingNav.classList.remove('hidden');
            }
        } else {
            floatingNav.classList.remove('hidden');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // ─── Scroll Animations (Intersection Observer) ───
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => animationObserver.observe(el));

    // ─── Stats Counter Animation ───
    function countUp(el, target, suffix, display, duration) {
        const numberEl = el.querySelector('.stat-number');
        const startTime = performance.now();

        function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

        function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutCubic(progress);
            const current = Math.round(target * eased);

            if (progress < 1) {
                numberEl.textContent = target >= 1000
                    ? current.toLocaleString() + suffix
                    : current + suffix;
                requestAnimationFrame(tick);
            } else {
                numberEl.textContent = display;
            }
        }

        requestAnimationFrame(tick);
    }

    const statsHeading = document.querySelector('.stats-heading');
    const statCards = document.querySelectorAll('.stat-card');
    let statsAnimated = false;

    if (statsHeading && statCards.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    statsHeading.classList.add('visible');
                    statCards.forEach((card, i) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                            countUp(card, +card.dataset.target, card.dataset.suffix, card.dataset.display, 1500);
                        }, i * 100);
                    });
                }
            });
        }, { threshold: 0.2 });

        const statsSection = document.getElementById('stats');
        if (statsSection) statsObserver.observe(statsSection);
    }

    // ─── FAQ Accordion ───
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));

            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ─── Smooth Scroll for Anchor Links ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = floatingNav ? floatingNav.offsetHeight : 60;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ─── Newsletter Form ───
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const btn = newsletterForm.querySelector('button');

            btn.textContent = '✓ Subscribed!';
            btn.style.background = 'var(--c-success)';
            btn.style.boxShadow = 'none';
            input.value = '';

            setTimeout(() => {
                btn.textContent = 'Subscribe';
                btn.style.background = '';
                btn.style.boxShadow = '';
            }, 3000);
        });
    }

    // ─── Parallax on Hero Section & Shapes ───
    const heroSection = document.getElementById('hero');
    const shapes = document.querySelectorAll('.shape');

    window.addEventListener('scroll', () => {
        if (!heroSection) return;
        
        const scrolled = window.scrollY;
        // Parallax background (slower movement) only on larger screens for performance
        if (window.innerWidth > 768) {
            heroSection.style.backgroundPosition = `center ${scrolled * 0.4}px`;
        }
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 8;
            shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });

    // ─── Product Card Tilt Effect ───
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
});
