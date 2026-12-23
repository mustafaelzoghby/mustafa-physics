import React, { useEffect, useRef } from 'react';

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const KEY_TIMES = [0, 0.04, 0.09, 0.15, 0.22, 0.3, 0.4, 0.5];
const COLORS = ['#6a00a8', '#46d9f8', '#f2513a'];

function fireSide(container: HTMLDivElement, rightSide: boolean, count: number): number {
  const rect = container.getBoundingClientRect();
  const spread = Math.min(460, Math.max(220, rect.width * 0.36));
  const originX = rightSide ? rect.width : 0;
  const originY = Math.min(rect.height * 0.72, window.innerHeight * 0.65);

  const pieces = Array.from({ length: count }, (_, i) => {
    const outer = document.createElement('span');
    outer.style.position = 'absolute';
    outer.style.left = '0';
    outer.style.top = '0';
    outer.style.pointerEvents = 'none';

    const inner = document.createElement('span');
    inner.style.display = 'block';
    inner.style.width = i % 4 === 0 ? '9px' : '10px';
    inner.style.height = i % 4 === 0 ? '9px' : '6px';
    inner.style.borderRadius = i % 4 === 0 ? '9999px' : '2px';
    inner.style.backgroundColor = COLORS[i % 3];
    outer.appendChild(inner);
    return outer;
  });

  container.append(...pieces);

  let maxDuration = 0;
  for (const el of pieces) {
    const paper = el.firstElementChild as HTMLSpanElement;
    const angle = ((rightSide ? 120 : 60) + rand(-35, 35)) * (Math.PI / 180);
    const dist = spread * rand(0.5, 1.5);
    const tau = rand(0.14, 0.2);
    const fall = rand(150, 230);
    const dur = rand(2.6, 3.5);
    const sway = rand(5, 12);
    const freq = (2 * Math.PI) / rand(0.9, 1.8);
    const phase = rand(0, 2 * Math.PI);
    maxDuration = Math.max(maxDuration, dur);

    const times = [...KEY_TIMES];
    for (let t = times[times.length - 1] + 0.1; t < dur - 0.02; t += 0.1) times.push(t);
    times.push(dur);

    const frames = times.map((t) => {
      const ease = 1 - Math.exp(-t / tau);
      const x = originX + Math.cos(angle) * dist * ease + sway * ease * Math.sin(freq * t + phase);
      const y = originY - Math.sin(angle) * dist * ease + fall * t;
      const opacity = Math.min(1, (1 - t / dur) / 0.4);
      return {
        offset: t / dur,
        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
        opacity: Number(opacity.toFixed(2)),
      };
    });

    el.animate(frames, { duration: dur * 1000, fill: 'both' });
    paper.style.transform = `rotate(${Math.round(rand(0, 180))}deg) scale(${rand(0.8, 1.2).toFixed(2)})`;
    const axis = `${rand(0.2, 1).toFixed(2)}, ${rand(0.2, 1).toFixed(2)}, 0`;
    paper.animate(
      [
        { transform: `rotate3d(${axis}, 0deg)` },
        { transform: `rotate3d(${axis}, 360deg)` },
      ],
      { duration: rand(520, 1100), iterations: Infinity }
    );
  }
  return maxDuration * 1000;
}

export const ConfettiCannon: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    const host = container?.parentElement;
    if (!container || !host || typeof container.animate !== 'function') return;

    let fired = false;
    let clearTimer = 0;
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (fired || !entries[0]?.isIntersecting) return;
        fired = true;
        const count = window.innerWidth < 640 ? 28 : 50;
        const d1 = fireSide(container, false, count);
        rafId = requestAnimationFrame(() => {
          const d2 = fireSide(container, true, count);
          clearTimer = window.setTimeout(() => {
            container.replaceChildren();
          }, Math.max(d1, d2) + 250);
        });
      },
      { threshold: 0.25 }
    );

    io.observe(host);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      window.clearTimeout(clearTimer);
      container.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    />
  );
};
