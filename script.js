(function() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const hours = ['6am','7am','8am','9am','10am','11am','12pm','1pm','2pm','3pm','4pm','5pm','6pm','7pm','8pm','9pm'];

  // intensity 0-4 per hour per day (0=none,1=quiet,2=mod,3=busy,4=peak)
  const data = [
    // Mon
    [1,3,3,2,1,1,1,0,0,1,1,2,3,2,1,0],
    // Tue
    [1,3,3,2,1,1,1,0,0,1,1,2,3,3,2,0],
    // Wed
    [2,4,3,2,1,1,1,0,0,1,1,2,3,2,2,1],
    // Thu
    [1,3,3,2,1,1,1,0,0,1,1,2,3,3,2,0],
    // Fri
    [1,3,4,3,2,1,1,0,0,1,1,3,4,4,3,1],
    // Sat
    [2,4,4,4,3,2,1,1,0,0,1,2,3,3,3,2],
    // Sun
    [1,2,2,1,1,0,0,0,0,0,0,1,2,2,1,0],
  ];

  const colors = [
    'transparent',
    'rgba(45,187,106,0.18)',
    'rgba(45,187,106,0.42)',
    '#2dbb6a',
    '#d94f2b',
  ];
  const labels = ['','Quiet','Moderate','Busy','🔥 Peak'];
  const heightPx = [0,8,13,20,28];

  const container = document.getElementById('hm-bars');
  const tooltip   = document.getElementById('hm-tooltip');
  if (!container) return;

  days.forEach((day, di) => {
    const dayData = data[di];
    const totalScore = dayData.reduce((a,b)=>a+b,0);
    const peakCount = dayData.filter(v=>v===4).length;

    const col = document.createElement('div');
    col.className = 'hm-col';

    // day label
    const label = document.createElement('div');
    label.className = 'hm-day-label';
    label.textContent = day;
    col.appendChild(label);

    // bar wrap — stacked segments
    const wrap = document.createElement('div');
    wrap.className = 'hm-bar-wrap';

    // build from bottom up (highest hours at top of visual)
    dayData.forEach((val, hi) => {
      if (val === 0) return;
      const seg = document.createElement('div');
      seg.className = 'hm-segment';
      seg.style.height = heightPx[val] + 'px';
      seg.style.background = colors[val];
      seg.style.width = '100%';
      if (val === 4) {
        seg.style.boxShadow = '0 0 8px rgba(217,79,43,0.5)';
      }
      if (val === 3) {
        seg.style.boxShadow = '0 0 6px rgba(45,187,106,0.3)';
      }
      wrap.appendChild(seg);
    });
    col.appendChild(wrap);

    // total score badge
    const badge = document.createElement('div');
    badge.className = 'hm-total-badge';
    const intensity = totalScore > 35 ? '🔥' : totalScore > 25 ? '●' : '○';
    badge.textContent = intensity;
    col.appendChild(badge);

    const sub = document.createElement('div');
    sub.className = 'hm-sub-badge';
    sub.textContent = peakCount > 0 ? peakCount + ' peak hrs' : 'low traffic';
    col.appendChild(sub);

    // tooltip
    col.addEventListener('mouseenter', (e) => {
      const peaks = dayData.map((v,i)=>v===4?hours[i]:null).filter(Boolean);
      const busy  = dayData.map((v,i)=>v>=3?hours[i]:null).filter(Boolean);
      tooltip.style.display = 'block';
      tooltip.innerHTML = `
        <div style="font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:1px;margin-bottom:8px;color:#fff;">${day}</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${peaks.length ? `<div style="display:flex;align-items:center;gap:8px;"><span style="width:10px;height:10px;border-radius:2px;background:#d94f2b;flex-shrink:0;display:inline-block;box-shadow:0 0 6px rgba(217,79,43,0.7);"></span><span style="font-size:12px;color:#f5f3ef;">Peak: <strong>${peaks.join(', ')}</strong></span></div>` : ''}
          ${busy.length ? `<div style="display:flex;align-items:center;gap:8px;"><span style="width:10px;height:10px;border-radius:2px;background:#2dbb6a;flex-shrink:0;display:inline-block;"></span><span style="font-size:12px;color:#f5f3ef;">Busy: <strong>${busy.join(', ')}</strong></span></div>` : ''}
          <div style="margin-top:4px;font-size:11px;color:rgba(245,243,239,0.45);font-family:'DM Mono',monospace;">Score: ${totalScore} / 64</div>
        </div>
      `;
    });

    col.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      let left = e.clientX - rect.left + 12;
      let top  = e.clientY - rect.top  - 20;
      if (left + 200 > rect.width) left = left - 210;
      tooltip.style.left = left + 'px';
      tooltip.style.top  = top  + 'px';
    });

    col.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });

    container.appendChild(col);
  });
})();



  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));

  // ── Streak chart bars ──
  const bars = [30, 55, 40, 70, 85, 50, 90, 65, 80, 95, 60, 75];
  const chart = document.getElementById('streakChart');
  if (chart) {
    chart.innerHTML = bars.map((h, i) => {
      const opacity = 0.2 + (h / 100) * 0.7;
      return `<div class="chart-bar" style="height:${h}%; background:rgba(255,255,255,${opacity}); border-radius:2px 2px 0 0;"></div>`;
    }).join('');
  }

  // ── Timing heatmap ──
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const hours = ['6am','7am','8am','9am','5pm','6pm','7pm','8pm'];
  const patterns = [
    [1,3,3,2,1,1,1,1],  // Mon
    [1,3,3,2,1,2,2,1],  // Tue
    [2,4,3,2,1,3,2,1],  // Wed
    [1,3,3,2,1,2,3,1],  // Thu
    [1,3,4,2,1,3,4,2],  // Fri
    [3,4,4,3,2,3,3,2],  // Sat
    [1,2,2,1,0,1,1,0],  // Sun
  ];
  const cls = ['h-low','h-mid','h-high','h-peak',''];
  const heatmap = document.getElementById('timingHeatmap');
  if (heatmap) {
    heatmap.innerHTML = days.map((d, i) => `
      <div class="timing-col">
        <div class="timing-day">${d}</div>
        ${patterns[i].map((v, h) => v > 0 ? `<div class="timing-cell ${cls[v-1]}">${hours[h]}</div>` : `<div class="timing-cell" style="background:var(--surface2);"></div>`).join('')}
      </div>
    `).join('');
  }

  // ── Animate inside count ──
  let count = 0;
  const target = 7;
  const el = document.getElementById('insideCount');
  const inc = setInterval(() => {
    if (count < target) { count++; if (el) el.textContent = count; }
    else clearInterval(inc);
  }, 180);

  // ── Glowing Cursor Line Flow + Click Spark Burst ──
  (function initCursorLineFlow() {
    let canvas = document.getElementById('ultimate-magic-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'ultimate-magic-canvas';
      Object.assign(canvas.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: '999999',
        mixBlendMode: 'screen',
      });
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const pointer = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      isActive: false,
      isDown: false,
    };

    let hue = 200;
    const config = {
      pointsCount: 25,
      spring: 0.45,
      friction: 0.5,
    };

    const points = [];
    const particles = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < config.pointsCount; i++) {
      points.push({ x: pointer.x, y: pointer.y, vx: 0, vy: 0 });
    }

    function updatePointer(e) {
      if ('touches' in e && e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
      } else if ('clientX' in e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.isActive = true;
    }

    function onMouseLeave() {
      pointer.isActive = false;
    }

    function onTouchEnd() {
      pointer.isActive = false;
      pointer.isDown = false;
    }

    function onPointerDown(e) {
      updatePointer(e);
      pointer.isDown = true;
      for (let i = 0; i < 15; i++) {
        particles.push({
          x: pointer.x,
          y: pointer.y,
          vx: (Math.random() - 0.5) * 15,
          vy: (Math.random() - 0.5) * 15,
          life: 1,
          color: `hsl(${hue + Math.random() * 50}, 100%, 60%)`,
          size: Math.random() * 3 + 1,
        });
      }
    }

    function onPointerUp() {
      pointer.isDown = false;
    }

    window.addEventListener('mousemove', updatePointer);
    window.addEventListener('touchmove', updatePointer, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('mouseup', onPointerUp);

    function update() {
      hue = (hue + 0.5) % 360;

      if (pointer.isActive) {
        points[0].x = pointer.x;
        points[0].y = pointer.y;
      }

      for (let i = 1; i < config.pointsCount; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const dx = prev.x - curr.x;
        const dy = prev.y - curr.y;
        curr.vx += dx * config.spring;
        curr.vy += dy * config.spring;
        curr.vx *= config.friction;
        curr.vy *= config.friction;
        curr.x += curr.vx;
        curr.y += curr.vy;
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].x += particles[i].vx;
        particles[i].y += particles[i].vy;
        particles[i].life -= 0.03;
        particles[i].vy += 0.2;
        if (particles[i].life <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      if (pointer.isActive) {
        ctx.beginPath();
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 100);
        halo.addColorStop(0, `hsla(${hue}, 100%, 60%, 0.15)`);
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.arc(pointer.x, pointer.y, 100, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < config.pointsCount - 1; i++) {
        const midX = (points[i].x + points[i + 1].x) / 2;
        const midY = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
      }

      let tailX = points[points.length - 1].x;
      let tailY = points[points.length - 1].y;
      if (Math.abs(points[0].x - tailX) < 1 && Math.abs(points[0].y - tailY) < 1) {
        tailX += 1;
        tailY += 1;
      }

      const strokeGrad = ctx.createLinearGradient(points[0].x, points[0].y, tailX, tailY);
      strokeGrad.addColorStop(0, `hsl(${hue}, 100%, 60%)`);
      strokeGrad.addColorStop(1, `hsl(${hue + 60}, 100%, 40%)`);

      ctx.strokeStyle = strokeGrad;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 15;
      ctx.shadowColor = `hsl(${hue}, 100%, 50%)`;
      ctx.stroke();
      ctx.shadowBlur = 0;

      for (let i = 0; i < particles.length; i++) {
        ctx.fillStyle = particles[i].color;
        ctx.globalAlpha = Math.max(0, particles[i].life);
        ctx.beginPath();
        ctx.arc(particles[i].x, particles[i].y, particles[i].size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      update();
      draw();
      requestAnimationFrame(loop);
    }

    loop();
  })();




