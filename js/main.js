/**
 * Script principal:
 * - Hidrata textos e imágenes desde APP_CONFIG
 * - Controla navegación suave, animaciones de scroll, música, nieve y pantalla final
 */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastTimer = null;

  window.showToast = function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  };

  function hydrateContent(config) {
    if (!config) return;

    // Portada
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value !== undefined) el.textContent = value;
    };

    setText('hero-eyebrow', config.hero?.eyebrow);
    setText('hero-title', config.hero?.title);
    setText('hero-subtitle', config.hero?.subtitle);
    setText('hero-caption', config.hero?.caption);

    const heroPhoto = document.getElementById('hero-photo');
    if (heroPhoto && config.hero?.photo) heroPhoto.src = config.hero.photo;

    // Transición
    setText('transition-message', config.transition?.message);
    const discoverBtn = document.getElementById('discover-gifts-btn');
    if (discoverBtn && config.transition?.buttonText) {
      const span = discoverBtn.querySelector('span');
      if (span) span.textContent = config.transition.buttonText;
    }

    // Música
    const musicSource = document.getElementById('bg-music-source');
    if (musicSource && config.music?.src) {
      musicSource.src = config.music.src;
    }

    // Pantalla final
    setText('finale-heading', config.finale?.heading);
    setText('finale-caption', config.finale?.caption);
    setText('finale-message', config.finale?.message);
    setText('finale-signature', config.finale?.signature);

    const finalePhoto = document.getElementById('finale-photo');
    if (finalePhoto && config.finale?.photo) finalePhoto.src = config.finale.photo;
  }

  function setupNavigation() {
    const startBtn = document.getElementById('start-story-btn');
    const storySection = document.getElementById('story');
    startBtn?.addEventListener('click', () => {
      storySection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    const discoverBtn = document.getElementById('discover-gifts-btn');
    const adventSection = document.getElementById('advent');
    discoverBtn?.addEventListener('click', () => {
      adventSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    const finaleBtn = document.getElementById('go-to-finale-btn');
    const finaleSection = document.getElementById('finale');
    finaleBtn?.addEventListener('click', () => {
      finaleSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  function setupScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function setupMusic() {
    const btn = document.getElementById('music-toggle');
    const audio = document.getElementById('bg-music');
    if (!btn || !audio) return;

    let isPlaying = false;

    btn.addEventListener('click', async () => {
      if (!isPlaying) {
        try {
          await audio.play();
          isPlaying = true;
          btn.classList.add('is-playing');
          btn.setAttribute('aria-pressed', 'true');
        } catch {
          window.showToast('Agrega tu archivo MP3 en assets/music/cancion.mp3 para escuchar música.');
        }
      } else {
        audio.pause();
        isPlaying = false;
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function setupSnow() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const flakes = [];
    const FLAKE_COUNT = 28;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (let i = 0; i < FLAKE_COUNT; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.2,
        speedY: 0.35 + Math.random() * 0.65,
        speedX: (Math.random() - 0.5) * 0.35,
        opacity: 0.25 + Math.random() * 0.45
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 253, 249, ${f.opacity})`;
        ctx.fill();

        f.y += f.speedY;
        f.x += f.speedX;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  let heartsStarted = false;
  function revealFinale() {
    const finale = document.getElementById('finale');
    const ctaWrap = document.getElementById('finale-cta-wrap');
    if (ctaWrap) ctaWrap.hidden = false;
    if (!finale) return;

    finale.hidden = false;

    if (!heartsStarted && !prefersReducedMotion) {
      heartsStarted = true;
      const container = document.getElementById('hearts-container');
      if (!container) return;

      setInterval(() => {
        if (document.hidden) return;
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = Math.random() > 0.4 ? '♥' : '♡';
        heart.style.left = `${8 + Math.random() * 84}%`;
        heart.style.fontSize = `${14 + Math.random() * 14}px`;
        heart.style.animationDuration = `${4.5 + Math.random() * 3}s`;
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 7600);
      }, 650);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const config = window.APP_CONFIG;
    hydrateContent(config);

    if (typeof window.renderTimeline === 'function') {
      window.renderTimeline(config?.memories || []);
    }

    if (typeof window.initAdventCalendar === 'function') {
      window.initAdventCalendar(config, revealFinale);
    }

    setupNavigation();
    setupScrollReveal();
    setupBackgroundVideo(config);
    setupMusic();
    setupSnow();
  });

  function setupBackgroundVideo(config) {
    const bgCfg = config?.backgroundVideo;
    if (!bgCfg?.enabled || !bgCfg?.src) return;

    const layer = document.getElementById('bg-video-layer');
    const video = document.getElementById('bg-video');
    const skipBtn = document.getElementById('skip-intro-btn');
    const soundBtn = document.getElementById('video-sound-btn');
    if (!layer || !video) return;

    let finished = false;
    let userToggledSound = false;

    // Ocultar letras y secciones mientras se ve el video inicial
    document.body.classList.add('is-intro-active');
    layer.hidden = false;
    if (skipBtn) skipBtn.hidden = false;
    if (soundBtn) soundBtn.hidden = false;

    const ICON_SOUND_ON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    const ICON_SOUND_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

    function updateSoundBtn() {
      if (!soundBtn) return;
      if (video.muted) {
        soundBtn.innerHTML = ICON_SOUND_OFF;
        soundBtn.setAttribute('aria-label', 'Activar sonido del video');
        soundBtn.setAttribute('aria-pressed', 'false');
      } else {
        soundBtn.innerHTML = ICON_SOUND_ON;
        soundBtn.setAttribute('aria-label', 'Silenciar video');
        soundBtn.setAttribute('aria-pressed', 'true');
      }
    }

    function revealContentSmoothly() {
      if (finished) return;
      finished = true;

      if (skipBtn) skipBtn.hidden = true;
      if (soundBtn) soundBtn.hidden = true;
      layer.classList.add('is-fading');

      // Justo al terminar el video, todo empieza a aparecer poco a poco de abajo hacia arriba
      document.body.classList.add('is-intro-revealed');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.body.classList.remove('is-intro-active');
        });
      });

      setTimeout(() => {
        video.pause();
        layer.hidden = true;
      }, 1900);
    }

    function cancelIntroImmediately() {
      document.body.classList.remove('is-intro-active');
      if (soundBtn) soundBtn.hidden = true;
      if (skipBtn) skipBtn.hidden = true;
      layer.hidden = true;
    }

    soundBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      userToggledSound = true;
      video.muted = !video.muted;
      if (!video.muted) {
        video.volume = 1;
        video.play().catch(() => {});
      }
      updateSoundBtn();
    });

    skipBtn?.addEventListener('click', revealContentSmoothly);
    video.addEventListener('ended', revealContentSmoothly, { once: true });
    video.addEventListener('error', cancelIntroImmediately, { once: true });

    video.playsInline = true;
    video.muted = false;
    video.volume = 1;
    video.src = bgCfg.src;
    updateSoundBtn();

    const tryPlayWithSound = () => {
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.catch(() => {
          // Si el navegador bloquea autoplay con sonido, reproducir en silencio y activar al primer toque
          video.muted = true;
          updateSoundBtn();
          video.play().catch(() => {});

          const unlockOnFirstTap = (ev) => {
            if (userToggledSound || ev.target === skipBtn || ev.target === soundBtn) return;
            video.muted = false;
            video.volume = 1;
            updateSoundBtn();
            video.play().catch(() => {});
          };
          document.addEventListener('pointerdown', unlockOnFirstTap, { once: true });
        });
      }
    };

    if (video.readyState >= 2) {
      tryPlayWithSound();
    } else {
      video.addEventListener('canplay', tryPlayWithSound, { once: true });
    }
  }
})();
