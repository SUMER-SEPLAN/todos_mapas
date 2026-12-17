/**
 * ============================================================================
 * HERO ENERGY GRID CANVAS (CONTORNO REAL DO PIAUÍ + REDE RENOVÁVEL)
 * + Micro-interações Nível 3: Scroll Progress, Blur-out, Botões Magnéticos
 * ============================================================================
 */
(function () {
  'use strict';

  const PIAUI_PATH_D =
    'M255.8 268.6L258.4 267.7L258.9 266.6L262.2 263.5L264.3 263.4L263.6 261.7L265.0 258.1L265.7 256.5L266.5 254.8L266.8 249.6L266.0 247.7L261.6 246.2L260.2 245.0L260.6 243.2L262.1 241.9L262.8 239.9L261.6 236.8L259.9 235.0L258.2 231.2L258.9 230.0L261.3 228.9L266.3 226.9L266.7 223.9L267.5 223.3L268.4 218.0L269.4 214.2L269.2 213.5L270.7 211.5L272.2 209.3L272.3 204.5L272.2 201.0L274.2 199.4L275.0 198.0L272.0 198.5L269.8 194.6L263.7 193.8L261.3 191.9L258.5 191.8L257.4 190.7L257.9 189.0L257.2 188.1L256.3 185.9L254.7 184.4L254.6 183.2L253.8 178.0L255.1 175.4L254.8 173.7L251.6 169.7L251.3 163.9L250.6 161.5L248.9 161.0L249.1 159.8L250.5 157.4L250.2 154.7L249.0 151.4L248.8 147.3L248.6 145.3L247.4 142.7L248.9 141.2L249.1 139.5L247.7 136.7L247.8 133.9L248.5 132.7L247.4 131.3L248.7 129.7L247.5 127.7L248.3 126.3L247.9 124.3L248.7 122.8L247.8 118.2L243.1 115.2L240.4 114.1L238.5 111.0L235.2 106.9L233.7 106.8L233.3 104.4L232.2 103.4L233.0 100.5L234.0 98.6L232.2 97.9L235.6 93.8L233.0 90.7L232.7 88.9L233.6 88.6L235.1 86.1L235.7 83.7L237.1 78.8L238.6 76.7L237.8 72.3L239.6 69.7L238.6 68.9L237.6 66.8L238.9 63.3L238.5 62.6L236.2 62.5L235.5 61.7L232.7 61.7L232.3 60.3L233.3 59.3L233.7 58.0L232.4 55.8L230.4 52.1L232.0 49.8L231.7 48.4L232.7 46.8L229.4 45.4L228.1 45.4L228.3 42.5L226.5 39.4L228.0 39.0L228.8 36.3L229.7 36.0L228.5 33.7L228.6 30.8L226.1 31.4L225.0 30.7L224.2 29.0L225.1 26.8L228.7 20.7L229.3 18.5L231.9 16.2L231.7 14.5L232.1 13.6L231.2 10.4L228.7 9.5L228.7 8.0L227.8 8.3L225.0 7.2L223.2 7.3L221.1 6.8L219.6 7.5L217.4 6.9L214.6 6.8L212.8 5.2L211.3 4.4L208.9 2.2L208.4 2.5L206.4 0.0L204.2 0L203.1 1.3L203.3 2.8L202.3 5.5L203.8 7.7L205.7 10.0L204.4 12.8L202.1 14.8L199.4 17.4L199.4 18.6L196.8 22.5L196.5 22.8L195.2 24.0L192.4 24.8L189.8 24.9L189.7 28.8L188.5 30.8L186.3 31.4L186.0 33.0L184.9 32.8L182.5 33.6L181.1 34.0L179.6 33.1L178.5 33.9L176.9 33.9L176.3 35.1L175.1 34.1L172.9 35.6L171.7 33.7L170.2 35.7L170.0 36.9L168.4 39.3L166.1 40.6L165.8 41.8L165.0 42.8L163.0 44.8L162.6 45.9L163.2 47.5L162.5 49.3L163.1 50.6L162.5 51.2L160.7 55.2L159.8 57.3L157.8 58.6L157.4 59.8L156.1 60.5L154.7 62.7L154.2 64.7L153.5 65.9L152.0 66.6L152.5 68.4L150.0 69.0L147.8 71.6L147.9 74.7L148.9 76.6L148.9 78.5L149.7 79.7L152.2 80.5L153.4 81.8L153.1 83.2L154.5 85.2L153.3 87.2L153.7 88.6L151.2 92.7L149.5 94.5L150.7 95.9L150.8 97.6L149.6 98.5L150.2 100.4L152.2 102.1L152.4 104.3L152.5 104.6L154.3 106.7L153.8 108.2L155.2 113.4L156.1 114.8L156.9 119.1L155.5 121.5L156.3 123.6L156.1 125.3L155.7 126.7L152.7 129.0L151.5 129.2L150.5 131.3L148.7 132.0L148.5 133.5L147.4 134.7L147.0 136.3L145.6 138.8L143.2 139.1L142.6 139.9L143.3 141.6L142.9 142.7L143.5 145.8L142.3 146.9L142.6 150.7L143.5 152.1L142.5 154.3L143.1 156.6L144.7 158.2L144.8 159.4L143.5 160.8L144.8 163.7L147.6 164.5L148.2 165.5L148.6 167.4L150.4 168.2L154.2 171.0L154.5 173.8L155.5 175.4L153.1 179.1L153.7 182.3L152.7 183.4L152.7 187.0L151.7 188.4L151.3 190.5L149.7 193.1L148.3 193.9L147.5 195.4L144.8 196.0L142.9 195.5L142.3 196.3L140.0 197.1L138.5 196.3L135.1 196.3L134.0 197.5L130.5 197.8L128.2 199.6L125.1 200.1L123.4 198.9L122.5 197.8L120.9 197.4L119.9 195.4L118.8 195.8L116.2 194.0L112.4 192.9L110.5 193.2L108.7 193.1L107.3 194.3L104.2 195.9L102.8 195.6L102.0 196.5L100.7 195.1L99.2 195.8L96.0 196.3L95.7 198.3L92.9 198.2L91.7 201.1L90.2 202.1L90.1 203.8L88.8 204.4L88.5 206.2L86.5 207.7L85.0 209.6L85.2 210.5L85.2 211.3L83.4 213.5L82.7 213.1L79.8 213.6L77.6 215.1L75.6 215.8L73.7 217.2L73.2 218.4L71.1 218.9L68.6 222.8L66.5 223.8L65.0 227.1L63.1 226.8L62.5 225.4L60.7 226.2L58.9 225.4L57.4 226.6L56.4 228.3L54.9 228.5L53.7 230.5L50.7 231.2L50.5 231.3L47.6 232.8L45.8 232.3L42.5 232.8L39.5 235.4L38.6 234.6L37.3 235.6L33.7 236.0L30.6 239.0L27.8 240.5L26.1 246.2L23.8 249.9L24.7 251.0L23.8 252.6L21.9 258.1L22.6 258.8L21.5 261.3L21.6 264.3L20.3 266.7L17.7 268.9L17.6 270.8L15.6 275.6L14.8 276.0L13.7 278.8L14.1 281.1L12.4 284.8L11.3 285.6L9.1 291.7L6.7 292.9L4.4 295.1L3.3 296.6L3.8 298.0L1.6 302.0L4.5 307.5L5.1 310.0L4.8 311.8L6.3 314.7L6.4 317.0L5.9 320.2L6.9 322.6L8.8 323.0L11.1 326.0L11.5 329.2L10.5 330.3L9.1 333.1L10.1 335.8L9.6 338.9L9.2 339.7L10.1 341.8L10.1 343.4L8.0 347.8L9.0 351.6L8.4 354.4L7.2 357.5L7.3 359.9L6.2 362.0L4.0 364.1L2.6 366.7L0.8 366.8L0 368.1L1.4 369.1L2.8 372.1L5.7 372.7L6.9 371.2L5.5 369.8L6.4 367.5L7.8 367.0L11.4 367.6L13.8 366.3L14.6 364.5L14.8 362.1L16.4 362.1L20.7 359.8L22.4 361.4L22.2 363.4L22.9 365.2L24.5 366.5L24.6 368.1L26.1 369.3L29.1 372.1L29.1 374.8L30.7 376.3L30.5 377.2L28.2 379.5L28.7 384.7L29.8 386.1L31.3 386.4L32.0 387.8L32.6 390.4L33.9 391.5L36.9 392.5L38.0 394.8L42.3 395.6L46.0 395.6L47.5 396.2L49.2 397.8L51.3 398.2L52.7 399.5L53.3 400.0L56.6 397.9L57.4 398.6L59.3 396.9L60.3 394.1L63.8 391.8L66.2 391.7L66.1 388.2L68.1 387.6L70.5 385.2L74.2 386.3L76.6 384.2L79.5 383.9L81.8 381.4L83.3 381.8L85.6 385.0L88.0 384.6L90.5 386.0L91.8 385.9L93.2 383.8L94.5 383.4L95.1 382.9L96.1 379.3L97.3 377.8L96.8 376.3L97.2 374.7L99.1 375.0L101.7 375.9L102.7 373.8L103.7 371.9L106.5 369.3L106.5 366.8L109.0 363.9L110.3 358.2L113.2 358.3L113.5 357.4L114.6 356.0L114.8 354.1L113.3 353.3L113.6 351.7L112.7 350.3L114.3 349.0L115.5 346.9L114.9 345.9L109.0 342.9L108.6 340.1L106.3 336.8L106.3 334.3L105.7 333.1L106.5 331.3L109.0 328.0L109.2 327.7L110.7 326.8L113.7 326.1L117.0 323.8L117.7 322.8L119.0 321.3L120.9 320.7L123.0 318.9L125.9 318.6L128.0 321.0L128.9 322.7L132.9 325.2L133.3 326.1L136.6 325.2L137.8 326.2L139.3 324.2L141.3 323.8L143.6 325.2L144.3 325.0L145.2 325.9L147.8 325.2L149.2 326.6L149.1 329.1L149.9 331.1L151.8 331.4L153.2 333.1L155.5 333.0L155.9 335.9L158.4 335.9L159.0 334.4L161.0 332.7L162.2 332.3L165.7 332.0L166.5 330.9L167.1 330.0L170.8 330.1L171.8 329.8L172.4 328.0L174.0 328.2L175.4 325.6L178.1 324.3L178.4 322.8L180.4 321.1L182.7 320.8L184.8 319.5L189.2 319.6L191.2 319.2L192.4 318.2L194.9 317.8L195.8 318.6L197.1 317.8L199.6 319.2L202.1 317.2L202.8 317.4L203.7 317.4L205.5 312.8L208.8 309.9L208.9 307.0L210.9 306.3L211.8 305.1L213.6 304.9L214.9 303.5L217.9 303.7L218.1 302.3L220.7 297.9L221.4 297.9L224.4 294.5L225.8 291.3L227.0 291.3L228.0 291.3L230.4 289.0L232.2 289.0L234.0 288.2L234.7 285.6L236.3 285.1L237.1 282.8L238.2 283.2L240.0 281.7L240.7 279.8L241.6 280.0L242.5 277.8L245.4 276.2L247.9 278.5L249.1 277.3L248.9 276.3L251.1 274.8L253.2 274.3L253.2 272.3L255.1 271.1L254.9 269.4L255.8 268.6Z';

  // Polos estratégicos reais de energia e mineração no espaço do mapa (0..275 x 0..400)
  const NODES = [
    { name: 'Parnaíba · ZPE / H2V', x: 206, y: 24, type: 'h2v', r: 4.5 },
    { name: 'Piripiri / Pedro II', x: 215, y: 78, type: 'mineral', r: 3.6 },
    { name: 'Teresina · Centro SIN', x: 162, y: 118, type: 'hub', r: 5.5 },
    { name: 'Picos · Polo Solar', x: 220, y: 206, type: 'solar', r: 4.4 },
    { name: 'Floriano · Transmissão', x: 148, y: 196, type: 'grid', r: 3.8 },
    { name: 'Paulistana · Eólica', x: 246, y: 248, type: 'eolica', r: 5.0 },
    { name: 'São João do PI · Solar', x: 186, y: 266, type: 'solar', r: 4.5 },
    { name: 'Bom Jesus · Expansão', x: 86, y: 294, type: 'solar', r: 4.0 },
    { name: 'Corrente · Fronteira Sul', x: 64, y: 368, type: 'grid', r: 3.4 }
  ];

  const LINKS = [
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [3, 5],
    [3, 6],
    [4, 6],
    [4, 7],
    [5, 6],
    [6, 7],
    [7, 8]
  ];

  function initEnergyCanvas() {
    const canvas = document.getElementById('energy-grid-canvas');
    const stage = document.getElementById('hero-stage');
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    const ufPath = new Path2D(PIAUI_PATH_D);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    // Pulsos de energia limpa fluindo nas linhas de transmissão
    const pulses = LINKS.map((pair, idx) => ({
      from: pair[0],
      to: pair[1],
      t: (idx * 0.17) % 1,
      speed: 0.0028 + (idx % 4) * 0.0007
    }));

    function resize() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    });

    stage.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
    });

    window.addEventListener('resize', resize);
    resize();

    function draw(time) {
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Centraliza e escala o contorno real do Piauí (275 x 400)
      const padding = 44;
      const scale = Math.min((width - padding * 2) / 275, (height - padding * 2) / 400);
      const offsetX = (width - 275 * scale) * 0.54 + mouseX;
      const offsetY = (height - 400 * scale) * 0.5 + mouseY;

      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);

      // Preenchimento sutil do Estado do Piauí com gradiente institucional
      const grad = ctx.createLinearGradient(0, 0, 275, 400);
      grad.addColorStop(0, 'rgba(11, 78, 162, 0.42)');
      grad.addColorStop(0.55, 'rgba(11, 78, 162, 0.22)');
      grad.addColorStop(1, 'rgba(229, 154, 36, 0.16)');

      ctx.fillStyle = grad;
      ctx.fill(ufPath);

      // Contorno arquitetural do território
      ctx.lineWidth = 1.6 / scale;
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.52)';
      ctx.stroke(ufPath);

      // Linhas de transmissão
      LINKS.forEach(([a, b]) => {
        const na = NODES[a];
        const nb = NODES[b];
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.lineWidth = 1.25 / scale;
        ctx.strokeStyle = 'rgba(229, 154, 36, 0.34)';
        ctx.stroke();
      });

      // Partículas de fluxo energético
      pulses.forEach((p) => {
        if (!reducedMotion) {
          p.t = (p.t + p.speed) % 1;
        }
        const na = NODES[p.from];
        const nb = NODES[p.to];
        const px = na.x + (nb.x - na.x) * p.t;
        const py = na.y + (nb.y - na.y) * p.t;

        const glow = ctx.createRadialGradient(px, py, 0, px, py, 10 / scale);
        glow.addColorStop(0, 'rgba(245, 190, 26, 0.95)');
        glow.addColorStop(1, 'rgba(245, 190, 26, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 10 / scale, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(px, py, 2.1 / scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Polos energéticos pulsantes
      NODES.forEach((n, idx) => {
        const wave = reducedMotion ? 0.5 : (Math.sin(time * 0.003 + idx * 1.1) + 1) * 0.5;
        const color =
          n.type === 'h2v'
            ? '#38bdf8'
            : n.type === 'eolica'
              ? '#10b981'
              : n.type === 'hub'
                ? '#f5be1a'
                : '#e59a24';

        // Halo pulsante
        ctx.beginPath();
        ctx.arc(n.x, n.y, (n.r + 3 + wave * 6) / scale, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.42 - wave * 0.32;
        ctx.lineWidth = 1.2 / scale;
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Núcleo
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r / scale, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, (n.r * 0.45) / scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Rótulo discreto nos principais hubs
        if (idx === 0 || idx === 2 || idx === 5 || idx === 6) {
          ctx.font = `600 ${Math.max(8, 9.5 / scale)}px "JetBrains Mono", monospace`;
          ctx.fillStyle = 'rgba(226, 232, 240, 0.84)';
          const shortLbl = n.name.split(' · ')[0];
          const alignRight = idx === 2 || idx === 6;
          ctx.textAlign = alignRight ? 'right' : 'left';
          ctx.fillText(shortLbl, n.x + (alignRight ? -9 : 9) / scale, n.y + 3 / scale);
        }
      });

      ctx.restore();

      if (!reducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    requestAnimationFrame(draw);
  }

  // Botões magnéticos direcionais (hover segue direção de entrada/saída do cursor)
  function initMagneticButtons() {
    document.querySelectorAll('.mag-btn').forEach((btn) => {
      const updatePos = (e) => {
        const rect = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        btn.style.setProperty('--my', `${e.clientY - rect.top}px`);
      };
      btn.addEventListener('mouseenter', updatePos);
      btn.addEventListener('mouseleave', updatePos);
    });
  }

  // Scroll progress hairline + blur suave no Hero + detecção de zona escura na subnav
  function initScrollEffects() {
    const bar = document.getElementById('scroll-progress-bar');
    const heroCopy = document.getElementById('hero-copy');
    const heroSection = document.getElementById('inicio');
    const subnav = document.getElementById('portal-subnav');
    const darkZones = Array.from(document.querySelectorAll('[data-dark-zone]'));
    const navLinks = Array.from(document.querySelectorAll('.portal-subnav__link'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (bar) bar.style.height = `${pct}%`;

      // Desfoque sutil do Hero ao entrar no Estúdio de Mapas (técnica Nível 3)
      if (!reducedMotion && heroCopy && heroSection) {
        const h = heroSection.offsetHeight || 560;
        const progress = Math.min(1, Math.max(0, (scrollTop - 100) / (h * 0.72)));
        const blur = (progress * 5.5).toFixed(2);
        const opacity = (1 - progress * 0.45).toFixed(3);
        heroCopy.style.filter = progress > 0.02 ? `blur(${blur}px)` : 'none';
        heroCopy.style.opacity = opacity;
      }

      // Tema da subnav conforme seção clara/escura sob o topo
      if (subnav) {
        const probeY = 66;
        const inDark = darkZones.some((zone) => {
          const r = zone.getBoundingClientRect();
          return r.top <= probeY && r.bottom >= probeY;
        });
        subnav.classList.toggle('is-dark-zone', inDark);
      }

      // Highlight do link ativo
      let activeId = sections[0] ? sections[0].id : '';
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= 140) {
          activeId = sec.id;
        }
      });
      navLinks.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${activeId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initEnergyCanvas();
    initMagneticButtons();
    initScrollEffects();
  });
})();
