import React, { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/i18n';

// Exact circuit path matching abdelwahed-physics.com (starts right of battery -, loops around top bulb & left resistor zig-zag, ends left of battery +)
const CIRCUIT_PATH_D =
  'M 256 324 L 398 324 Q 416 324 416 306 L 416 196 Q 416 178 398 178 L 82 178 Q 64 178 64 196 L 64 210 L 49 218 L 79 231 L 49 244 L 79 257 L 49 270 L 79 282 L 64 290 L 64 306 Q 64 324 82 324 L 224 324';

// Exact logarithmic glow bounds from abdelwahed-physics.com
const V_MIN = 1.5;
const V_MAX = 12;
const V_STEP = 0.5;
const R_MIN = 2;
const R_MAX = 24;
const R_STEP = 1;

const LOG_P_MIN = Math.log10((V_MIN * V_MIN) / R_MAX);
const LOG_P_MAX = Math.log10((V_MAX * V_MAX) / R_MIN);

const RAYS = [-150, -120, -90, -60, -30, 0, 180].map((deg) => {
  const rad = (deg * Math.PI) / 180;
  const p = (radDist: number) =>
    `${(240 + radDist * Math.cos(rad)).toFixed(1)} ${(104 + radDist * Math.sin(rad)).toFixed(1)}`;
  return `M ${p(52)} L ${p(70)}`;
});

const ELECTRON_COUNT = 14;

const fmtNum = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export const OhmSimulator: React.FC = () => {
  const { lang } = useApp();
  const copy = t(lang);
  const uid = useId().replace(/[^\w-]/g, '');

  const [voltage, setVoltage] = useState(9);
  const [resistance, setResistance] = useState(12);
  const [paused, setPaused] = useState(false);

  const current = voltage / resistance; // Amperes
  const power = voltage * current; // Watts

  // Exact logarithmic glow curve from abdelwahed-physics.com
  const glow = Math.min(1, Math.max(0, (Math.log10(power) - LOG_P_MIN) / (LOG_P_MAX - LOG_P_MIN)));
  const circuitState: 'hot' | 'ok' | 'weak' =
    current > 4 ? 'hot' : current < 0.3 ? 'weak' : 'ok';

  const voltageFill = ((voltage - V_MIN) / (V_MAX - V_MIN)) * 100;
  const resistanceFill = ((resistance - R_MIN) / (R_MAX - R_MIN)) * 100;

  const pathRef = useRef<SVGPathElement>(null);
  const electronsRef = useRef<SVGGElement>(null);
  const targetSpeedRef = useRef(52 * current);
  const pausedRef = useRef(paused);

  useEffect(() => {
    targetSpeedRef.current = 52 * current;
  }, [current]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Exact getPointAtLength() + Float32Array lookup + smooth exponential speed damping
  useEffect(() => {
    const pathEl = pathRef.current;
    const groupEl = electronsRef.current;
    if (!pathEl || !groupEl) return;

    const nodes = Array.from(groupEl.children) as SVGGElement[];
    const totalLen = pathEl.getTotalLength();
    const samples = Math.ceil(totalLen / 3);
    const xs = new Float32Array(samples + 1);
    const ys = new Float32Array(samples + 1);

    for (let i = 0; i <= samples; i++) {
      const pt = pathEl.getPointAtLength((i / samples) * totalLen);
      xs[i] = pt.x;
      ys[i] = pt.y;
    }

    const fadeAt = totalLen - 22;
    let dist = 0;
    let speed = targetSpeedRef.current;
    let lastTime = performance.now();
    let rafId = 0;

    const renderDots = () => {
      for (let i = 0; i < nodes.length; i++) {
        const d = (dist + (i * totalLen) / nodes.length) % totalLen;
        const pos = (d / totalLen) * samples;
        const idx = Math.min(Math.floor(pos), samples - 1);
        const frac = pos - idx;
        const x = xs[idx] + (xs[idx + 1] - xs[idx]) * frac;
        const y = ys[idx] + (ys[idx + 1] - ys[idx]) * frac;
        nodes[i].setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        nodes[i].style.opacity = d > fadeAt || d < 12 ? '0' : '1';
      }
    };

    renderDots();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!pausedRef.current) {
        speed += (targetSpeedRef.current - speed) * (1 - Math.exp(-5 * dt));
        dist = (dist + speed * dt) % totalLen;
        renderDots();
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const haloId = `${uid}-halo`;
  const bloomId = `${uid}-bloom`;
  const coreId = `${uid}-core`;

  return (
    <section className="py-16 sm:py-24" id="lp-lab">
      <div className="lp-wrap">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span
            className="inline-flex items-center rounded-full px-3.5 py-1 text-xs font-extrabold"
            style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
          >
            {copy.lab.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-black sm:text-5xl">{copy.lab.title}</h2>
          <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--lp-ink-soft)' }}>
            {copy.lab.lead}
          </p>
        </div>

        {/* Main rounded simulator card */}
        <div
          data-state={circuitState}
          className="overflow-hidden rounded-[2rem] border shadow-2xl"
          style={{
            backgroundColor: 'var(--lp-card)',
            borderColor: 'var(--lp-line)',
            boxShadow: 'var(--lp-shadow-lg)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Circuit Stage (Right side in RTL, 7 cols) */}
            <figure
              className="lp-grid-bg relative flex flex-col justify-between p-5 sm:p-8 lg:col-span-7 border-b lg:border-b-0 lg:border-e overflow-hidden"
              style={{ borderColor: 'var(--lp-line)' }}
            >
              {/* Dynamic ambient dim backdrop when bulb shines intensely (matches .lp-lab__dark) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(circle at 50% 28%, rgba(16, 4, 32, 0.08) 0%, rgba(16, 4, 32, 0.28) 100%)',
                  opacity: circuitState === 'hot' ? 0.85 : glow * 0.3,
                }}
              />

              {/* Small Pause/Play toggle inside stage */}
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? (lang === 'ar' ? 'تشغيل الحركة' : 'Play animation') : (lang === 'ar' ? 'إيقاف الحركة مؤقتًا' : 'Pause animation')}
                title={paused ? (lang === 'ar' ? 'تشغيل الإلكترونات' : 'Play electrons') : (lang === 'ar' ? 'إيقاف مؤقت' : 'Pause')}
                className="absolute top-4 end-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-transform hover:scale-105"
                style={{
                  backgroundColor: 'var(--lp-card)',
                  borderColor: 'var(--lp-line)',
                  color: 'var(--lp-accent-ink)',
                }}
              >
                {paused ? <Play className="h-4 w-4 fill-current ms-0.5" /> : <Pause className="h-4 w-4 fill-current" />}
              </button>

              <svg
                viewBox="0 0 480 388"
                style={{ direction: 'ltr' }}
                className="relative z-10 mx-auto w-full max-w-[540px] select-none"
                role="img"
                aria-label={lang === 'ar' ? 'دائرة قانون أوم التفاعلية' : "Interactive Ohm's law circuit"}
              >
                <defs>
                  <radialGradient id={haloId}>
                    <stop offset="0" stopColor="#46d9f8" stopOpacity={0.25 + glow * 0.65} />
                    <stop offset="0.4" stopColor="#46d9f8" stopOpacity={0.1 + glow * 0.3} />
                    <stop offset="0.75" stopColor="#6a00a8" stopOpacity={glow * 0.14} />
                    <stop offset="1" stopColor="#46d9f8" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id={bloomId}>
                    <stop offset="0" stopColor="#ffffff" stopOpacity={0.2 + glow * 0.78} />
                    <stop offset="0.45" stopColor="#46d9f8" stopOpacity={0.12 + glow * 0.35} />
                    <stop offset="1" stopColor="#46d9f8" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id={coreId} cy="0.42" r="0.6">
                    <stop offset="0" stopColor="#ffffff" stopOpacity={0.3 + glow * 0.7} />
                    <stop offset="0.55" stopColor="#bdf3ff" stopOpacity={0.15 + glow * 0.45} />
                    <stop offset="1" stopColor="#46d9f8" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Glowing Bulb Halo + Bloom (flickers when hot!) */}
                <g className={circuitState === 'hot' ? 'lp-lab-flicker' : undefined}>
                  <circle cx="240" cy="104" r={64 + glow * 72} fill={`url(#${haloId})`} />
                  <circle cx="240" cy="104" r={42 + glow * 34} fill={`url(#${bloomId})`} />
                  <path
                    d={RAYS.join(' ')}
                    stroke="#46d9f8"
                    strokeWidth={2.5 + glow * 2}
                    strokeLinecap="round"
                    opacity={0.15 + glow * 0.85}
                  />
                </g>

                {/* Continuous Circuit Path (used by both stroke and getPointAtLength!) */}
                <path
                  ref={pathRef}
                  d={CIRCUIT_PATH_D}
                  fill="none"
                  stroke="var(--lp-ink)"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Resistor Label (forced LTR) */}
                <g transform="translate(102, 240)">
                  <text
                    x="0"
                    y="0"
                    textAnchor="start"
                    direction="ltr"
                    fill="var(--lp-ink)"
                    fontSize="20"
                    fontWeight="800"
                    fontFamily="var(--font-mono)"
                  >
                    R
                  </text>
                  <text
                    x="0"
                    y="24"
                    textAnchor="start"
                    direction="ltr"
                    fill="var(--lp-ink-soft)"
                    fontSize="16"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                  >
                    {resistance} Ω
                  </text>
                </g>

                {/* Battery Plates (+ left long, - right short thick) */}
                <line x1="224" y1="298" x2="224" y2="350" stroke="var(--lp-ink)" strokeWidth="4.2" strokeLinecap="round" />
                <line x1="240" y1="312" x2="240" y2="336" stroke="var(--lp-ink)" strokeWidth="6.5" strokeLinecap="round" />
                <line x1="256" y1="298" x2="256" y2="350" stroke="var(--lp-ink)" strokeWidth="4.2" strokeLinecap="round" />

                {/* + and - labels */}
                <text x="204" y="294" fill="var(--lp-accent-ink)" fontSize="22" fontWeight="800" fontFamily="var(--font-mono)">+</text>
                <text x="266" y="294" fill="var(--lp-ink-soft)" fontSize="24" fontWeight="800" fontFamily="var(--font-mono)">−</text>

                {/* Battery Voltage Pill */}
                <rect x="200" y="356" width="80" height="28" rx="14" fill="var(--lp-ink)" />
                <text
                  x="240"
                  y="375"
                  textAnchor="middle"
                  direction="ltr"
                  fill="var(--lp-card)"
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="var(--font-mono)"
                >
                  {fmtNum(voltage)} V
                </text>

                {/* Light Bulb */}
                <g transform="translate(240, 104)">
                  {/* Bulb Screw Base */}
                  <rect x="-16" y="42" width="32" height="32" rx="5" fill="#e5e0f0" stroke="var(--lp-ink)" strokeWidth="3.2" />
                  <line x1="-15" y1="52" x2="15" y2="52" stroke="var(--lp-ink)" strokeWidth="2.5" />
                  <line x1="-15" y1="62" x2="15" y2="62" stroke="var(--lp-ink)" strokeWidth="2.5" />
                  {/* Glass Globe */}
                  <path
                    d="M -22 42 C -26 28 -39 20 -39 -2 A 39 39 0 1 1 39 -2 C 39 20 26 28 22 42 Z"
                    fill={`rgba(70, 217, 248, ${0.12 + glow * 0.56})`}
                    stroke="var(--lp-ink)"
                    strokeWidth="3.5"
                  />
                  {/* White Hot Core */}
                  <circle cx="0" cy="-2" r={16 + glow * 16} fill={`url(#${coreId})`} />
                  {/* Filament */}
                  <path
                    d="M -11 40 L -11 10 L -7 2 L -2 10 L 2 2 L 7 10 L 11 2 L 11 40"
                    fill="none"
                    stroke={circuitState === 'hot' ? '#ffffff' : glow > 0.55 ? '#6a00a8' : '#0b7285'}
                    strokeWidth={circuitState === 'hot' ? '3.2' : '2.6'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Subtle glass shine */}
                  <path
                    d="M -26 -14 A 28 28 0 0 1 -10 -31"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </g>

                {/* Animated Electrons flowing along EXACT path (including zig-zag resistor!) */}
                <g ref={electronsRef}>
                  {Array.from({ length: ELECTRON_COUNT }, (_, i) => (
                    <g key={i}>
                      <circle r="8" fill="#46d9f8" opacity="0.34" />
                      <circle r="4.3" fill="#46d9f8" stroke="#0b2836" strokeWidth="1" />
                    </g>
                  ))}
                </g>
              </svg>

              <figcaption
                className="relative z-10 mt-4 flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-semibold"
                style={{ color: 'var(--lp-ink-soft)' }}
              >
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#46d9f8] ring-4 ring-[#46d9f8]/30" />
                <span>{copy.lab.electronCaption}</span>
              </figcaption>
            </figure>

            {/* Controls & Live Readout (Left side in RTL, 5 cols) */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-sm font-extrabold" style={{ color: 'var(--lp-ink-soft)' }}>
                  {copy.lab.currentLabel}
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span
                    className="lp-num text-5xl sm:text-6xl font-black tracking-tight"
                    style={{ color: 'var(--lp-ink)' }}
                  >
                    {current.toFixed(2)}
                  </span>
                  <span className="text-lg font-extrabold" style={{ color: 'var(--lp-accent-ink)' }}>
                    {copy.lab.ampUnit}
                  </span>
                </div>

                {/* Live Formula Box */}
                <div
                  className="mt-6 rounded-2xl border p-4 space-y-3"
                  style={{
                    backgroundColor: 'var(--lp-bg)',
                    borderColor: 'var(--lp-line)',
                  }}
                >
                  <div className="flex items-center justify-between text-sm font-bold lp-mono">
                    <span style={{ color: 'var(--lp-accent-ink)' }}>I = V ÷ R</span>
                    <span style={{ color: 'var(--lp-ink)' }}>
                      {current.toFixed(2)} A = {fmtNum(voltage)} V ÷ {resistance} Ω
                    </span>
                  </div>
                  <div className="border-t" style={{ borderColor: 'var(--lp-line)' }} />
                  <div className="flex items-center justify-between text-sm font-bold lp-mono">
                    <span style={{ color: '#0b7285' }}>P = V × I</span>
                    <span style={{ color: 'var(--lp-ink)' }}>
                      {power >= 10 ? power.toFixed(1) : power.toFixed(2)} W = {fmtNum(voltage)} V × {current.toFixed(2)} A
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-xs font-semibold" style={{ color: 'var(--lp-ink-soft)' }}>
                  {copy.lab.powerNote}
                </p>

                {/* Exact Hot / Weak Status Chips */}
                <div className="mt-3 min-h-[2rem]">
                  {circuitState === 'hot' && (
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-extrabold"
                      style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                    >
                      <span className="lp-lab-dot-pulse h-2 w-2 rounded-full bg-current" />
                      <span>
                        {lang === 'ar' ? 'تيار عالي! اللمبة منوّرة على الآخر' : 'High current! Bulb at max glow'}
                      </span>
                    </span>
                  )}
                  {circuitState === 'weak' && (
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-extrabold"
                      style={{ backgroundColor: 'var(--lp-bg-deep)', color: 'var(--lp-ink-soft)' }}
                    >
                      <span className="h-2 w-2 rounded-full bg-current" />
                      <span>
                        {lang === 'ar' ? 'تيار ضعيف — زوّد الجهد أو قلّل المقاومة' : 'Low current — raise V or lower R'}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              {/* Range Sliders with dynamic purple progress track */}
              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="ohm-voltage" className="text-sm font-extrabold" style={{ color: 'var(--lp-ink)' }}>
                      {copy.lab.voltageLabel}
                    </label>
                    <span
                      className="rounded-full px-3 py-0.5 text-xs font-extrabold lp-num"
                      style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                    >
                      {fmtNum(voltage)} {copy.lab.voltUnit}
                    </span>
                  </div>
                  <input
                    id="ohm-voltage"
                    type="range"
                    min={V_MIN}
                    max={V_MAX}
                    step={V_STEP}
                    value={voltage}
                    onChange={(e) => setVoltage(parseFloat(e.target.value))}
                    className="lp-slider"
                    style={{ '--lp-lab-fill': `${voltageFill}%` } as React.CSSProperties}
                    aria-label={copy.lab.voltageLabel}
                  />
                  <div className="mt-1 flex justify-between text-[11px] font-bold lp-num" style={{ color: 'var(--lp-ink-soft)' }}>
                    <span>1.5</span>
                    <span>12</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="ohm-resistance" className="text-sm font-extrabold" style={{ color: 'var(--lp-ink)' }}>
                      {copy.lab.resistanceLabel}
                    </label>
                    <span
                      className="rounded-full px-3 py-0.5 text-xs font-extrabold lp-num"
                      style={{ backgroundColor: 'var(--lp-second-tint)', color: 'var(--lp-ink)' }}
                    >
                      {resistance} {copy.lab.ohmUnit}
                    </span>
                  </div>
                  <input
                    id="ohm-resistance"
                    type="range"
                    min={R_MIN}
                    max={R_MAX}
                    step={R_STEP}
                    value={resistance}
                    onChange={(e) => setResistance(parseInt(e.target.value, 10))}
                    className="lp-slider"
                    style={{ '--lp-lab-fill': `${resistanceFill}%` } as React.CSSProperties}
                    aria-label={copy.lab.resistanceLabel}
                  />
                  <div className="mt-1 flex justify-between text-[11px] font-bold lp-num" style={{ color: 'var(--lp-ink-soft)' }}>
                    <span>2</span>
                    <span>24</span>
                  </div>
                </div>

                <div
                  className="rounded-xl px-4 py-3 text-xs sm:text-sm font-bold text-center"
                  style={{
                    backgroundColor: 'var(--lp-second-tint)',
                    color: 'var(--lp-ink)',
                  }}
                >
                  {copy.lab.tip}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
