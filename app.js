document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. EFECTO DE SCROLL EN NAVBAR
       ========================================== */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================
       2. MENÚ MÓVIL RESPONSIVE
       ========================================== */
    const menuToggle = document.getElementById('menuToggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navbar.classList.toggle('open');
        });

        // Cerrar menú al hacer clic en cualquier enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navbar.classList.remove('open');
                
                // Actualizar clase activa del enlace
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    /* ==========================================
       3. HÉROE SLIDESHOW AUTOMÁTICO
       ========================================== */
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-indicators .indicator');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 7000); // Cambia cada 7 segundos
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    // Inicializar slideshow si existen elementos
    if (slides.length > 0) {
        startSlideShow();

        // Control con los indicadores
        indicators.forEach(indicator => {
            indicator.addEventListener('click', (e) => {
                stopSlideShow();
                const index = parseInt(e.target.getAttribute('data-slide'));
                showSlide(index);
                startSlideShow();
            });
        });
    }

    /* ==========================================
       4. FILTRO DE CATÁLOGO / GALERÍA
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item-wrapper');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones y añadirla al seleccionado
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300); // Coincide con la transición CSS
                }
            });
        });
    });

    /* ==========================================
       5. MODAL DE GALERÍA (LIGHTBOX)
       ========================================== */
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');
    const viewButtons = document.querySelectorAll('.view-gallery-btn');

    if (lightboxModal && lightboxImg && lightboxTitle && lightboxClose) {
        viewButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const imgSrc = btn.getAttribute('data-img');
                const titleText = btn.getAttribute('data-title');
                
                lightboxImg.src = imgSrc;
                lightboxTitle.textContent = titleText;
                lightboxModal.style.display = 'flex';
                document.body.style.overflow = 'hidden'; // Bloquear scroll de fondo
            });
        });

        // Cerrar modal
        lightboxClose.addEventListener('click', () => {
            lightboxModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restaurar scroll
        });

        // Cerrar modal al hacer clic fuera de la imagen
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    /* ==========================================
       6. TEMÁTICA DE DICIEMBRE (Navidad, Nieve Nítida y Serie de Luces)
       ========================================== */
    const decemberParticles = document.getElementById('decemberParticles');
    const christmasLightsBar = document.getElementById('christmasLightsBar');

    // SVGs de copos de nieve geométricos de alta nitidez (doble trazo glaciar + blanco puro)
    const particleSVGs = [
        // Copo de nieve cristalino clásico de 6 puntas (alta definición)
        `<svg viewBox="0 0 32 32" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><g stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.65"><line x1="16" y1="2.5" x2="16" y2="29.5"/><line x1="4.3" y1="9.25" x2="27.7" y2="22.75"/><line x1="27.7" y1="9.25" x2="4.3" y2="22.75"/><path d="M12.5 5.5L16 9L19.5 5.5"/><path d="M12.5 26.5L16 23L19.5 26.5"/><path d="M6.8 14L10.3 12.7L9.8 8.9"/><path d="M25.2 18L21.7 19.3L22.2 23.1"/><path d="M22.2 8.9L21.7 12.7L25.2 14"/><path d="M9.8 23.1L10.3 19.3L6.8 18"/></g><g stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><line x1="16" y1="2.5" x2="16" y2="29.5"/><line x1="4.3" y1="9.25" x2="27.7" y2="22.75"/><line x1="27.7" y1="9.25" x2="4.3" y2="22.75"/><path d="M12.5 5.5L16 9L19.5 5.5"/><path d="M12.5 26.5L16 23L19.5 26.5"/><path d="M6.8 14L10.3 12.7L9.8 8.9"/><path d="M25.2 18L21.7 19.3L22.2 23.1"/><path d="M22.2 8.9L21.7 12.7L25.2 14"/><path d="M9.8 23.1L10.3 19.3L6.8 18"/></g><circle cx="16" cy="16" r="2.6" fill="#ffffff" stroke="#38bdf8" stroke-width="1"/></svg>`,
        // Copo de nieve estrella de 8 puntas nítido
        `<svg viewBox="0 0 32 32" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><g stroke="#0ea5e9" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.6"><line x1="16" y1="3" x2="16" y2="29"/><line x1="3" y1="16" x2="29" y2="16"/><line x1="6.8" y1="6.8" x2="25.2" y2="25.2"/><line x1="25.2" y1="6.8" x2="6.8" y2="25.2"/><path d="M13 6.5L16 9.5L19 6.5"/><path d="M13 25.5L16 22.5L19 25.5"/><path d="M6.5 13L9.5 16L6.5 19"/><path d="M25.5 13L22.5 16L25.5 19"/></g><g stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" fill="none"><line x1="16" y1="3" x2="16" y2="29"/><line x1="3" y1="16" x2="29" y2="16"/><line x1="6.8" y1="6.8" x2="25.2" y2="25.2"/><line x1="25.2" y1="6.8" x2="6.8" y2="25.2"/><path d="M13 6.5L16 9.5L19 6.5"/><path d="M13 25.5L16 22.5L19 25.5"/><path d="M6.5 13L9.5 16L6.5 19"/><path d="M25.5 13L22.5 16L25.5 19"/></g><polygon points="16,12 18.8,16 16,20 13.2,16" fill="#ffffff" stroke="#38bdf8" stroke-width="0.9"/></svg>`,
        // Copo hexagonal geométrico de hielo
        `<svg viewBox="0 0 32 32" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><g stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.6"><line x1="16" y1="3" x2="16" y2="29"/><line x1="4.7" y1="9.5" x2="27.3" y2="22.5"/><line x1="27.3" y1="9.5" x2="4.7" y2="22.5"/><polygon points="16,10 21.2,13 21.2,19 16,22 10.8,19 10.8,13"/></g><g stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><line x1="16" y1="3" x2="16" y2="29"/><line x1="4.7" y1="9.5" x2="27.3" y2="22.5"/><line x1="27.3" y1="9.5" x2="4.7" y2="22.5"/><polygon points="16,10 21.2,13 21.2,19 16,22 10.8,19 10.8,13"/></g><circle cx="16" cy="16" r="2.2" fill="#ffffff"/></svg>`,
        // Destello / Estrella navideña dorada nítida
        `<svg viewBox="0 0 32 32" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><path d="M16 2.5L19.2 12.8L29.5 16L19.2 19.2L16 29.5L12.8 19.2L2.5 16L12.8 12.8L16 2.5Z" fill="#d4af37" stroke="#fef08a" stroke-width="1.2" stroke-linejoin="round"/><circle cx="16" cy="16" r="2.5" fill="#ffffff"/></svg>`
    ];

    function createDecemberParticles() {
        if (!decemberParticles) return;
        decemberParticles.innerHTML = '';
        const count = window.innerWidth < 768 ? 18 : 28;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'december-particle';
            const size = Math.floor(Math.random() * 14) + 16; // 16px a 29px para máxima nitidez
            const left = Math.random() * 100;
            const duration = (Math.random() * 9 + 11).toFixed(2); // 11s a 20s
            const delay = (Math.random() * -20).toFixed(2);
            const swayDuration = (Math.random() * 2.5 + 3.5).toFixed(2); // 3.5s a 6s

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.webkitAnimationDuration = `${duration}s`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.webkitAnimationDelay = `${delay}s`;
            particle.style.animationDelay = `${delay}s`;

            particle.innerHTML = particleSVGs[i % particleSVGs.length];
            const svgEl = particle.querySelector('svg');
            if (svgEl) {
                svgEl.style.webkitAnimationDuration = `${swayDuration}s`;
                svgEl.style.animationDuration = `${swayDuration}s`;
                svgEl.style.webkitAnimationDelay = `${delay}s`;
                svgEl.style.animationDelay = `${delay}s`;
            }
            decemberParticles.appendChild(particle);
        }
    }

    function createChristmasLights() {
        if (!christmasLightsBar) return;
        christmasLightsBar.innerHTML = '';

        const spacing = window.innerWidth < 768 ? 36 : 44;
        const count = Math.max(8, Math.ceil(window.innerWidth / spacing));
        const colors = ['bulb-red', 'bulb-gold', 'bulb-green', 'bulb-warm'];

        for (let i = 0; i < count; i++) {
            const unit = document.createElement('div');
            const colorClass = colors[i % colors.length];
            const phaseClass = i % 2 === 0 ? 'phase-a' : 'phase-b';
            unit.className = `christmas-light-unit ${colorClass} ${phaseClass}`;
            unit.innerHTML = '<span class="bulb-socket"></span><span class="bulb-glass"></span>';
            christmasLightsBar.appendChild(unit);
        }
    }

    // Activar temática de diciembre de forma predeterminada
    document.body.classList.add('december-theme');
    createDecemberParticles();
    createChristmasLights();

    // Reajustar serie navideña solo si cambia el ancho (evita reinicios al hacer scroll en móvil)
    let lastWindowWidth = window.innerWidth;
    let lightsResizeTimer;
    window.addEventListener('resize', () => {
        if (window.innerWidth === lastWindowWidth) return;
        lastWindowWidth = window.innerWidth;
        clearTimeout(lightsResizeTimer);
        lightsResizeTimer = setTimeout(createChristmasLights, 200);
    });

    /* ==========================================
       7. MÚSICA NAVIDEÑA DE FONDO (Autoplay + Botón Play/Pause)
       ========================================== */
    const christmasAudio = document.getElementById('christmasAudio');
    const musicToggle = document.getElementById('musicToggle');
    const musicToggleIcon = document.getElementById('musicToggleIcon');

    if (christmasAudio && musicToggle && musicToggleIcon) {
        try {
            christmasAudio.volume = 0.22;
        } catch (e) {
            // Algunos navegadores móviles (ej. iOS Safari) ignoran cambios de volume por JS
        }

        let userPausedManually = false;

        function updateMusicButton(isPlaying) {
            musicToggle.classList.toggle('is-playing', isPlaying);
            musicToggle.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
            musicToggle.setAttribute(
                'title',
                isPlaying ? 'Pausar música navideña' : 'Reproducir música navideña'
            );
            musicToggle.setAttribute(
                'aria-label',
                isPlaying ? 'Pausar música navideña' : 'Reproducir música navideña'
            );
            musicToggleIcon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
        }

        function removeUnlockListeners() {
            document.removeEventListener('click', unlockAutoplay, true);
            document.removeEventListener('touchend', unlockAutoplay, true);
            document.removeEventListener('touchstart', unlockAutoplay, true);
            document.removeEventListener('keydown', unlockAutoplay, true);
        }

        function addUnlockListeners() {
            document.addEventListener('click', unlockAutoplay, { capture: true, passive: true });
            document.addEventListener('touchend', unlockAutoplay, { capture: true, passive: true });
            document.addEventListener('touchstart', unlockAutoplay, { capture: true, passive: true });
            document.addEventListener('keydown', unlockAutoplay, { capture: true, passive: true });
        }

        function unlockAutoplay(event) {
            if (userPausedManually) {
                removeUnlockListeners();
                return;
            }
            // Si el toque/clic fue en el botón de música, su propio handler lo gestiona
            if (event && event.target && musicToggle.contains(event.target)) {
                return;
            }
            christmasAudio.muted = false;
            const attempt = christmasAudio.play();
            if (attempt !== undefined) {
                attempt
                    .then(() => {
                        removeUnlockListeners();
                        updateMusicButton(true);
                    })
                    .catch(() => {
                        // Mantener listeners activos hasta recibir un gesto válido (click/touchend en móvil)
                    });
            }
        }

        christmasAudio.addEventListener('play', () => {
            removeUnlockListeners();
            updateMusicButton(true);
        });
        christmasAudio.addEventListener('pause', () => updateMusicButton(false));

        // Intentar reproducir automáticamente al abrir la página
        christmasAudio.muted = false;
        const playPromise = christmasAudio.play();
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    updateMusicButton(true);
                })
                .catch(() => {
                    // En celulares iOS/Android el navegador exige un toque del usuario; arranca en el primero
                    updateMusicButton(false);
                    addUnlockListeners();
                });
        }

        // Botón único para pausar y reproducir (síncrono para iOS Safari / Android Chrome)
        musicToggle.addEventListener('click', () => {
            removeUnlockListeners();
            if (christmasAudio.paused || christmasAudio.ended) {
                userPausedManually = false;
                christmasAudio.muted = false;
                if (christmasAudio.readyState === 0) {
                    christmasAudio.load();
                }
                const p = christmasAudio.play();
                if (p !== undefined) {
                    p.then(() => updateMusicButton(true)).catch(() => updateMusicButton(false));
                }
            } else {
                userPausedManually = true;
                christmasAudio.pause();
            }
        });
    }

    /* ==========================================
       8. TEMA OSCURO / CLARO (Dark / Light Mode)
       ========================================== */
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeIcon = document.getElementById('darkModeIcon');

    function applyDarkModeState(isDark) {
        document.body.classList.toggle('dark-theme', isDark);
        if (darkModeToggle) {
            darkModeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        }
        if (darkModeIcon) {
            darkModeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    const savedDarkMode = localStorage.getItem('cocinasMonicaDarkMode');
    const initialDark = savedDarkMode === 'true';
    applyDarkModeState(initialDark);

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            const isNowDark = !document.body.classList.contains('dark-theme');
            applyDarkModeState(isNowDark);
            localStorage.setItem('cocinasMonicaDarkMode', String(isNowDark));
        });
    }

});
