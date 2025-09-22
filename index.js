
  (function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    // Quais elementos animar (pode ajustar a lista se quiser)
    const candidates = document.querySelectorAll(
      [
        'section h1','section h2','section h3',
        'section p','section img',
        'section article','section li',
        '.feature-block','.rounded-xl','.rounded-2xl',
        'a[href^="https://wa.me"]'
      ].join(',')
    );

    // Marca todos como "reveal" e aplica um leve "stagger"
    candidates.forEach((el, i) => {
      // pule elementos que optarem por não animar
      if (el.closest('[data-no-reveal]') || el.hasAttribute('data-no-reveal')) return;

      el.classList.add('reveal');
      // escalona um delay curto (0–240ms), reiniciando a cada 6 itens
      el.style.transitionDelay = ( (i % 6) * 40 ) + 'ms';
    });

    // Observa quando entram na viewport
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          // Depois de aparecer uma vez, não precisa observar mais
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  })();

    // Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile menu toggle
    const btn = document.getElementById('mobileBtn');
    const nav = document.getElementById('mobileNav');
    btn?.addEventListener('click', () => {
      const open = nav.classList.toggle('hidden') === false;
      btn.setAttribute('aria-expanded', String(open));
    });

    /* Spotlight pequeno e azul (#3167FC) */
    (function () {
      const section = document.getElementById('confiabilidade');
      const canvas  = document.getElementById('confettiCanvas');
      if (!section || !canvas) return;

      const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const ctx = canvas.getContext('2d', { alpha: true });
      let rect, raf = null, targetX = 0, targetY = 0, x = 0, y = 0;

      function resize() {
        rect = section.getBoundingClientRect();
        const dpr = devicePixelRatio || 1;
        canvas.width  = Math.max(1, Math.floor(rect.width  * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        canvas.style.width  = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener('resize', resize, { passive: true });

      function draw() {
        x += (targetX - x) * 0.15;
        y += (targetY - y) * 0.15;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const side = Math.min(rect.width, rect.height);
        const r = Math.max(90, Math.min(180, side * 0.12));

        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0.0, 'rgba(49,103,252,0.18)');
        g.addColorStop(0.5, 'rgba(49,103,252,0.07)');
        g.addColorStop(1.0, 'rgba(49,103,252,0.00)');

        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'source-over';

        raf = requestAnimationFrame(draw);
      }

      function start() {
        if (prefersReduce || raf) return;
        const b = section.getBoundingClientRect();
        targetX = x = b.width / 2;
        targetY = y = b.height / 2.8;
        raf = requestAnimationFrame(draw);
      }
      function stop() {
        if (raf) cancelAnimationFrame(raf);
        raf = null; ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      function onMove(e) {
        const b = section.getBoundingClientRect();
        targetX = e.clientX - b.left;
        targetY = e.clientY - b.top;
      }

      section.addEventListener('mouseenter', start);
      section.addEventListener('mouseleave', stop);
      section.addEventListener('mousemove', onMove);
      section.addEventListener('touchstart', start, { passive: true });
      section.addEventListener('touchend', stop,   { passive: true });
      section.addEventListener('touchmove', (e) => {
        if (prefersReduce) return;
        const t = e.touches[0]; if (!t) return;
        const b = section.getBoundingClientRect();
        targetX = t.clientX - b.left; targetY = t.clientY - b.top;
      }, { passive: true });
    })();

    // Troca a imagem sticky de acordo com o bloco em foco
    (function () {
      const img = document.getElementById('featureImage');
      const blocks = document.querySelectorAll('#sistemas .feature-block');
      if (!img || !blocks.length) return;

      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const src = e.target.getAttribute('data-image');
            if (src && img.getAttribute('src') !== src) img.setAttribute('src', src);
          }
        });
      }, { root: null, threshold: 0.5, rootMargin: '-10% 0px -10% 0px' });

      blocks.forEach(b => io.observe(b));
    })();