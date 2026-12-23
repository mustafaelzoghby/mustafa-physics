import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

const PILLS_AR = [
  'قانون أوم V = I R',
  'المقاومة النوعية',
  'كيرشوف ΣI = 0',
  'الفولتميتر Rm',
  'الأوميتر Rx',
  'انكسار الموجات',
  'قانون سنل',
  'التأثير الكهروضوئي',
  'E = h f',
  'F = B I L',
  'v = λ × f',
  'P = V × I',
  'emf = −N ΔΦ/Δt',
  'الفيزياء الحديثة',
];

const PILLS_EN = [
  "Ohm's Law V = I R",
  'Resistivity',
  'Kirchhoff ΣI = 0',
  'Voltmeter Rm',
  'Ohmmeter Rx',
  'Wave Refraction',
  "Snell's Law",
  'Photoelectric',
  'E = h f',
  'F = B I L',
  'v = λ × f',
  'P = V × I',
  'emf = −N ΔΦ/Δt',
  'Modern Physics',
];

interface PillBody {
  el: HTMLSpanElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  w: number;
  h: number;
}

export const PhysicsPile: React.FC = () => {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    const labels = lang === 'ar' ? PILLS_AR : PILLS_EN;
    const bodies: PillBody[] = [];
    let rafId = 0;
    let spawnTimer = 0;
    let last = performance.now();
    let active = false;
    let idx = 0;

    const toneStyles = [
      { bg: '#6a00a8', fg: '#ffffff', bd: 'transparent' },
      { bg: '#46d9f8', fg: '#15072b', bd: 'transparent' },
      { bg: 'var(--lp-card)', fg: 'var(--lp-ink)', bd: 'var(--lp-line)' },
    ];

    const spawnPill = () => {
      const rect = host.getBoundingClientRect();
      if (rect.width < 100 || idx >= labels.length) {
        window.clearInterval(spawnTimer);
        return;
      }
      const el = document.createElement('span');
      const tone = toneStyles[idx % 3];
      el.textContent = labels[idx];
      el.style.cssText = `
        position:absolute;top:0;left:0;
        padding:0.5em 1.15em;border-radius:9999px;
        font-size:0.875rem;font-weight:800;white-space:nowrap;
        border:1px solid ${tone.bd};background:${tone.bg};color:${tone.fg};
        box-shadow:0 8px 20px -8px rgba(34,8,56,0.28);
        user-select:none;cursor:grab;will-change:transform;
      `;
      host.appendChild(el);
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const x = w / 2 + Math.random() * Math.max(10, rect.width - w);
      bodies.push({
        el,
        x,
        y: -h,
        vx: (Math.random() - 0.5) * 90,
        vy: 60 + Math.random() * 80,
        angle: (Math.random() - 0.5) * 0.45,
        va: (Math.random() - 0.5) * 2.2,
        w,
        h,
      });
      idx += 1;
    };

    const repel = (clientX: number, clientY: number, force: number, radius: number) => {
      const rect = host.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      for (const b of bodies) {
        const dx = b.x - mx;
        const dy = b.y - my;
        const d = Math.hypot(dx, dy) || 1;
        if (d > radius) continue;
        const k = force * (1 - d / radius);
        b.vx += (dx / d) * k;
        b.vy += (dy / d) * k - k * 0.55;
        b.va += (Math.random() - 0.5) * 4;
      }
    };

    const onMove = (e: PointerEvent) => repel(e.clientX, e.clientY, 160, 120);
    const onDown = (e: PointerEvent) => repel(e.clientX, e.clientY, 520, 210);

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerdown', onDown);

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      const W = host.clientWidth;
      const H = host.clientHeight;

      for (const b of bodies) {
        b.vy += 980 * dt; // gravity
        b.vx *= 0.992;
        b.vy *= 0.995;
        b.va *= 0.96;

        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.va * dt;

        // Floor bounce
        if (b.y + b.h / 2 > H - 8) {
          b.y = H - 8 - b.h / 2;
          b.vy = -b.vy * 0.36;
          b.vx *= 0.86;
          b.va *= 0.72;
          // Gently settle flat
          b.angle *= 0.9;
        }
        // Walls
        if (b.x - b.w / 2 < 8) {
          b.x = 8 + b.w / 2;
          b.vx = Math.abs(b.vx) * 0.48;
        } else if (b.x + b.w / 2 > W - 8) {
          b.x = W - 8 - b.w / 2;
          b.vx = -Math.abs(b.vx) * 0.48;
        }
      }

      // Soft pairwise pill separation so they stack organically
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const ox = (a.w + b.w) * 0.44 - Math.abs(dx);
          const oy = (a.h + b.h) * 0.46 - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (oy < ox) {
              const s = dy >= 0 ? 1 : -1;
              a.y -= s * oy * 0.5;
              b.y += s * oy * 0.5;
              const avgVy = (a.vy + b.vy) * 0.5;
              a.vy = avgVy * 0.85;
              b.vy = avgVy * 0.85;
            } else {
              const s = dx >= 0 ? 1 : -1;
              a.x -= s * ox * 0.5;
              b.x += s * ox * 0.5;
              a.vx -= s * 18;
              b.vx += s * 18;
            }
          }
        }
      }

      for (const b of bodies) {
        b.el.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px, ${(b.y - b.h / 2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`;
      }

      if (active) rafId = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !active) {
          active = true;
          last = performance.now();
          if (idx === 0) {
            spawnPill();
            spawnTimer = window.setInterval(spawnPill, 130);
          }
          rafId = requestAnimationFrame(step);
        } else if (!visible && active) {
          active = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.15 }
    );

    io.observe(host);

    return () => {
      active = false;
      io.disconnect();
      cancelAnimationFrame(rafId);
      window.clearInterval(spawnTimer);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerdown', onDown);
      host.replaceChildren();
    };
  }, [lang]);

  return (
    <div
      ref={containerRef}
      className="relative h-[220px] sm:h-[240px] w-full overflow-hidden rounded-[2rem] border"
      style={{
        backgroundColor: 'var(--lp-bg-deep)',
        borderColor: 'var(--lp-line)',
      }}
      title={lang === 'ar' ? 'حرّك الماوس أو اضغط لبعثرة الكبسولات!' : 'Hover or click to scatter the pills!'}
    >
      <p
        className="pointer-events-none absolute top-4 inset-x-0 text-center text-xs font-bold opacity-65"
        style={{ color: 'var(--lp-ink-soft)' }}
      >
        {lang === 'ar'
          ? 'حرّك الماوس أو اضغط هنا — كل ده هتتقنه جوه المنصة!'
          : 'Move your cursor or click here — master all of these inside!'}
      </p>
    </div>
  );
};
