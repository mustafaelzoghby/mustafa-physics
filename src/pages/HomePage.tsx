import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND, GRADES, t } from '../data/i18n';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppFab } from '../components/WhatsAppFab';
import { CourseThumbnail } from '../components/CourseThumbnail';
import { OhmSimulator } from '../components/OhmSimulator';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ManifestoText } from '../components/ManifestoText';
import { ConfettiCannon } from '../components/ConfettiCannon';
import { PhysicsPile } from '../components/PhysicsPile';

const FORMULAS_1 = [
  'V = I R',
  'F = B I L',
  'E = h f',
  'λ = v / f',
  'P = V I',
  'emf = −N ΔΦ / Δt',
  'R = ρ L / A',
  'Φ = B A',
  'c = 3 × 10⁸ m/s',
  'ΣI = 0',
];

const FORMULAS_2 = [
  'n₁ sin θ₁ = n₂ sin θ₂',
  'Rm = (V − Vg) / Ig',
  'T = 1 / f',
  'I / Ig = R₀ / (R₀ + Rx)',
  'P = I² R',
  'v = λ f',
  'p = h / λ',
  'K.E = ½ m v²',
  'Δy = λ R / d',
  'Q = I × t',
];

export const HomePage: React.FC = () => {
  const { lang, courses, locations, currentUser } = useApp();
  const copy = t(lang);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [carouselPlaying, setCarouselPlaying] = useState(true);
  const carouselPausedRef = useRef(false);
  const trackRef = useRef<HTMLUListElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);

  // Auto-scroll Courses Carousel smoothly like abdelwahed-physics.com (.lp-course-carousel)
  React.useEffect(() => {
    const el = trackRef.current;
    if (!el || !carouselPlaying) return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!carouselPausedRef.current) {
        const dir = isRtl ? -1 : 1;
        el.scrollLeft += dir * 42 * dt;
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        if (!isRtl && el.scrollLeft >= maxScroll - 2) {
          el.scrollLeft = 0;
        } else if (isRtl && Math.abs(el.scrollLeft) >= maxScroll - 2) {
          el.scrollLeft = 0;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [carouselPlaying, isRtl, selectedGrade]);

  // Hero stage gentle scroll parallax (matches .lp-hero__stage lp-drift-slow)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const stageY = useTransform(heroScroll, [0, 1], [0, 64]);

  // Angled formula ribbon subtle horizontal slide on scroll (matches lp-band-slide)
  const { scrollYProgress: bandScroll } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });
  const bandX = useTransform(bandScroll, [0, 1], ['3.5%', '-3.5%']);
  const bandXRev = useTransform(bandScroll, [0, 1], ['-3.5%', '3.5%']);

  // Steps timeline scroll-linked vertical gradient fill (matches .lp-journey__fill)
  const { scrollYProgress: journeyScroll } = useScroll({
    target: journeyRef,
    offset: ['start 0.78', 'end 0.55'],
  });
  const journeyScaleY = useTransform(journeyScroll, [0, 1], [0, 1]);

  const parseStat = (val: string) => {
    const num = parseInt(val.replace(/[^\d]/g, ''), 10) || 0;
    const suffix = val.replace(/[\d,]/g, '');
    return { num, suffix };
  };

  const heroWords = copy.hero.title.split(' ');

  const filteredCourses = useMemo(() => {
    if (selectedGrade === 'all') return courses;
    return courses.filter((c) => c.grade === selectedGrade);
  }, [courses, selectedGrade]);

  const scrollTrack = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = 300;
    const delta = isRtl ? (dir === 'next' ? -step : step) : dir === 'next' ? step : -step;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const stepIcons = [UserPlus, Wallet, BookOpen, Zap, Award];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--lp-bg)' }}>
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section ref={heroRef} className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
          {/* Graph paper grid with radial mask */}
          <div className="lp-grid-bg lp-hero-grid-mask pointer-events-none absolute inset-0" />
          {/* Ambient radial glows */}
          <div
            className="lp-anim-glow pointer-events-none absolute -top-24 start-0 h-[420px] w-[420px] rounded-full blur-3xl opacity-70"
            style={{ background: 'var(--lp-glow-purple)' }}
          />
          <div
            className="lp-anim-glow pointer-events-none absolute bottom-10 end-8 h-[460px] w-[460px] rounded-full blur-3xl opacity-75"
            style={{ background: 'var(--lp-glow)', animationDelay: '-2.5s' }}
          />

          <div className="lp-wrap relative z-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
              {/* Copy Column (Right in RTL) */}
              <div className="lg:col-span-7">
                <div className="lp-hero-rise flex flex-wrap items-center gap-2.5" style={{ '--d': 0 } as React.CSSProperties}>
                  <span
                    className="text-base sm:text-lg font-extrabold"
                    style={{ color: 'var(--lp-accent-ink)' }}
                  >
                    {isRtl ? BRAND.teacherNameAr : BRAND.teacherNameEn}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--lp-card)',
                      borderColor: 'var(--lp-line)',
                      color: 'var(--lp-ink-soft)',
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--lp-accent-ink)' }} />
                    {isRtl ? BRAND.roleAr : BRAND.roleEn}
                  </span>
                </div>

                {/* Word-by-word rotated entrance matching .lp-hero__word */}
                <h1
                  className="mt-5 font-black leading-[1.12] tracking-tight"
                  style={{
                    fontSize: 'clamp(2.5rem, 1.5rem + 3.6vw, 4.75rem)',
                    color: 'var(--lp-ink)',
                  }}
                >
                  {heroWords.map((word, idx) => (
                    <span
                      key={`${word}-${idx}`}
                      className="lp-hero-word me-[0.22em]"
                      style={{ '--i': idx } as React.CSSProperties}
                    >
                      {word}
                    </span>
                  ))}
                </h1>

                {/* Handwritten Callout wipe-in + Cyan Zigzag scribble draw */}
                <div className="lp-hero-note-wrap mt-3 inline-block">
                  <p
                    className="lp-hand text-3xl sm:text-4xl font-bold"
                    style={{ color: 'var(--lp-accent-ink)' }}
                  >
                    <span className="lp-hero-note-text">{copy.hero.note}</span>
                  </p>
                  <svg
                    viewBox="0 0 220 16"
                    className="mt-0.5 h-3.5 w-full overflow-visible"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 11 C 28 3, 52 15, 78 8 C 104 2, 130 14, 156 7 C 180 2, 200 11, 218 6"
                      stroke="#46d9f8"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      pathLength={1}
                      className="lp-scribble-path"
                    />
                  </svg>
                </div>

                <p
                  className="lp-hero-rise mt-5 max-w-xl text-base sm:text-lg leading-relaxed"
                  style={{ color: 'var(--lp-ink-soft)', '--d': 4 } as React.CSSProperties}
                >
                  {copy.hero.lead}
                </p>

                <div
                  className="lp-hero-rise mt-8 flex flex-wrap items-center gap-3.5"
                  style={{ '--d': 6 } as React.CSSProperties}
                >
                  <Link
                    to={currentUser ? (currentUser.role === 'admin' ? '/admin' : currentUser.role === 'parent' ? '/parent' : '/courses') : '/register'}
                    className="lp-btn-primary group inline-flex h-13 items-center gap-2 px-7 text-base"
                  >
                    <span>{currentUser ? copy.nav.dashboard : copy.hero.ctaPrimary}</span>
                    <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-200 group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                  </Link>
                  {!currentUser && (
                    <Link
                      to="/login"
                      className="lp-btn-ghost inline-flex h-13 items-center gap-2 px-7 text-base"
                    >
                      <span>{copy.hero.ctaSecondary}</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Visual Stage Column (Left in RTL) with scroll parallax */}
              <motion.div
                style={{ y: stageY }}
                className="relative mx-auto w-full max-w-[430px] lg:col-span-5 lg:max-w-none"
              >
                {/* Rotating Concentric Orbital Rings + Orbiting Electrons */}
                <svg
                  viewBox="0 0 460 460"
                  className="lp-hero-orbits pointer-events-none absolute -inset-7 z-0 h-[calc(100%+3.5rem)] w-[calc(100%+3.5rem)] opacity-75"
                  fill="none"
                  aria-hidden="true"
                >
                  <g transform="rotate(-18 230 230)">
                    <ellipse cx="230" cy="230" rx="220" ry="88" stroke="#6a00a8" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.38" />
                  </g>
                  <g transform="rotate(24 230 230)">
                    <ellipse cx="230" cy="230" rx="212" ry="76" stroke="#46d9f8" strokeWidth="1.8" opacity="0.55" />
                  </g>
                  <g className="lp-hero-arm" style={{ transformOrigin: '230px 230px', '--dur': '12s', '--at': '0s' } as React.CSSProperties}>
                    <circle cx="442" cy="230" r="6" fill="#46d9f8" />
                    <circle cx="442" cy="230" r="12" fill="#46d9f8" opacity="0.22" />
                  </g>
                  <g className="lp-hero-arm" style={{ transformOrigin: '230px 230px', '--dur': '18s', '--at': '-6s' } as React.CSSProperties}>
                    <circle cx="230" cy="18" r="5" fill="#6a00a8" />
                    <circle cx="230" cy="18" r="11" fill="#6a00a8" opacity="0.2" />
                  </g>
                </svg>

                {/* Decorative Atom SVG */}
                <svg
                  viewBox="0 0 120 120"
                  className="lp-hero-atom-anim pointer-events-none absolute -top-8 -end-4 z-20 h-24 w-24 sm:h-28 sm:w-28 opacity-85"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse cx="60" cy="60" rx="46" ry="18" stroke="#6a00a8" strokeWidth="2.4" transform="rotate(-30 60 60)" />
                  <ellipse cx="60" cy="60" rx="46" ry="18" stroke="#46d9f8" strokeWidth="2.4" transform="rotate(30 60 60)" />
                  <ellipse cx="60" cy="60" rx="46" ry="18" stroke="#6a00a8" strokeWidth="2" opacity="0.6" transform="rotate(90 60 60)" />
                  <circle cx="60" cy="60" r="6.5" fill="#6a00a8" />
                </svg>

                {/* Main Squircle Portrait Disc */}
                <div
                  className="lp-hero-disc lp-hero-disc-anim relative z-10 overflow-hidden rounded-[2.5rem] border shadow-2xl p-2 sm:p-2.5"
                  style={{ borderColor: 'color-mix(in srgb, var(--lp-line) 75%, white)' }}
                >
                  <div className="lp-grid-bg lp-hero-figure-anim relative overflow-hidden rounded-[2rem] aspect-[4/4.6]">
                    <img
                      src="/images/teacher.jpg"
                      alt={BRAND.teacherNameAr}
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(31, 4, 52, 0.55) 0%, transparent 100%)',
                      }}
                    />
                  </div>
                </div>

                {/* Floating Pill 1: E = h f */}
                <div
                  className="lp-chip-anim lp-chip-a absolute top-8 -start-3 sm:-start-6 z-20 rounded-2xl border px-4 py-2 shadow-xl backdrop-blur-md"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--lp-card) 92%, transparent)',
                    borderColor: 'var(--lp-line)',
                  }}
                >
                  <span className="lp-mono text-sm sm:text-base font-extrabold" style={{ color: 'var(--lp-accent-ink)' }}>
                    E = h f
                  </span>
                </div>

                {/* Floating Pill 2: V = I R */}
                <div
                  className="lp-chip-anim lp-chip-b absolute bottom-24 -end-2 sm:-end-5 z-20 rounded-2xl border px-4 py-2 shadow-xl backdrop-blur-md"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--lp-card) 92%, transparent)',
                    borderColor: 'var(--lp-line)',
                  }}
                >
                  <span className="lp-mono text-sm sm:text-base font-extrabold text-[#0b7285]">
                    V = I R
                  </span>
                </div>

                {/* Floating Badge 3: Quiz after every lecture */}
                <div
                  className="lp-chip-anim lp-chip-c absolute -bottom-4 start-4 sm:start-6 z-20 flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 shadow-xl"
                  style={{
                    backgroundColor: 'var(--lp-card)',
                    borderColor: 'var(--lp-line)',
                  }}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black text-white"
                    style={{ backgroundColor: 'var(--lp-accent)' }}
                  >
                    A+
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold whitespace-nowrap" style={{ color: 'var(--lp-ink)' }}>
                    {copy.hero.badgeExam}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. ANGLED FORMULA TICKER + STORY & STATS */}
        <section className="relative overflow-hidden pt-8 pb-16 sm:pb-24">
          {/* Two Overlapping Angled Marquee Ribbons with scroll-linked slide */}
          <div ref={bandRef} className="lp-marquee-wrap relative py-8">
            {/* Dark purple angled strip */}
            <motion.div
              style={{ x: bandX, backgroundColor: 'var(--lp-deep)', color: '#fff' }}
              className="w-[114%] -ms-[7%] py-3.5 shadow-lg -rotate-[2deg]"
            >
              <div className="lp-marquee-track lp-mono text-sm sm:text-base font-bold">
                {[...FORMULAS_1, ...FORMULAS_1].map((eq, i) => (
                  <span key={i} className="lp-band-diamond mx-6 inline-flex items-center whitespace-nowrap">
                    <span>{eq}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Cyan angled strip */}
            <motion.div
              style={{ x: bandXRev, backgroundColor: 'var(--lp-second)', color: '#15072b' }}
              className="w-[114%] -ms-[7%] -mt-2 py-2.5 shadow-md rotate-[1.4deg]"
            >
              <div className="lp-marquee-track-rev lp-mono text-sm font-extrabold">
                {[...FORMULAS_2, ...FORMULAS_2].map((eq, i) => (
                  <span key={i} className="lp-band-diamond-purple mx-6 inline-flex items-center whitespace-nowrap">
                    <span>{eq}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lp-wrap mt-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45 }}
              className="text-3xl font-black sm:text-5xl"
            >
              {copy.story.title}
            </motion.h2>

            {/* Word-by-word scroll illumination matching .lp-manifesto__w */}
            <ManifestoText
              text={copy.story.text}
              className="mx-auto mt-6 max-w-3xl text-lg sm:text-2xl font-bold leading-relaxed"
            />

            {/* 3 Animated Count-Up Numeric Stats */}
            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
              {copy.story.stats.map((stat, i) => {
                const { num, suffix } = parseStat(stat.value);
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: i * 0.1, duration: 0.45 }}
                    className="rounded-[1.75rem] border p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
                    style={{
                      backgroundColor: 'var(--lp-card)',
                      borderColor: 'var(--lp-line)',
                    }}
                  >
                    <p
                      className="text-4xl sm:text-5xl font-black tracking-tight"
                      style={{ color: 'var(--lp-accent-ink)' }}
                    >
                      <AnimatedCounter target={num} suffix={suffix} />
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. COURSES CAROUSEL */}
        <section id="lp-courses" className="py-16 sm:py-24" style={{ backgroundColor: 'var(--lp-bg-deep)' }}>
          <div className="lp-wrap">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <h2 className="text-3xl font-black sm:text-5xl">{copy.courses.title}</h2>
                <p className="mt-3 max-w-xl text-base sm:text-lg" style={{ color: 'var(--lp-ink-soft)' }}>
                  {copy.courses.lead}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setCarouselPlaying((v) => !v)}
                  aria-label={carouselPlaying ? (isRtl ? 'إيقاف الحركة التلقائية' : 'Pause auto-scroll') : (isRtl ? 'تشغيل الحركة التلقائية' : 'Play auto-scroll')}
                  title={carouselPlaying ? (isRtl ? 'إيقاف مؤقت' : 'Pause') : (isRtl ? 'تشغيل تلقائي' : 'Auto-scroll')}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--lp-accent)]"
                  style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)', color: 'var(--lp-accent-ink)' }}
                >
                  {carouselPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ms-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('prev')}
                  aria-label="Previous courses"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--lp-accent)]"
                  style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
                >
                  {isRtl ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('next')}
                  aria-label="Next courses"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--lp-accent)]"
                  style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
                >
                  {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                </button>
                <Link
                  to="/courses"
                  className="lp-btn-ghost ms-1 hidden sm:inline-flex h-10 items-center px-4 text-sm"
                >
                  {copy.courses.viewAll}
                </Link>
              </div>
            </div>

            {/* Grade Filter Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedGrade('all')}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors border ${
                  selectedGrade === 'all' ? 'text-white border-transparent' : ''
                }`}
                style={
                  selectedGrade === 'all'
                    ? { backgroundColor: 'var(--lp-accent)' }
                    : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)', color: 'var(--lp-ink)' }
                }
              >
                {copy.courses.all} ({courses.length})
              </button>
              {GRADES.map((g) => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => setSelectedGrade(g.value)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors border ${
                    selectedGrade === g.value ? 'text-white border-transparent' : ''
                  }`}
                  style={
                    selectedGrade === g.value
                      ? { backgroundColor: 'var(--lp-accent)' }
                      : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)', color: 'var(--lp-ink)' }
                  }
                >
                  {isRtl ? g.value : g.en}
                </button>
              ))}
            </div>

            {/* Horizontal Scrollable Track (auto-scrolls smoothly, pauses on hover/touch) */}
            <ul
              ref={trackRef}
              onMouseEnter={() => { carouselPausedRef.current = true; }}
              onMouseLeave={() => { carouselPausedRef.current = false; }}
              onTouchStart={() => { carouselPausedRef.current = true; }}
              onTouchEnd={() => { carouselPausedRef.current = false; }}
              className="lp-no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-4"
            >
              {filteredCourses.map((course) => {
                const enrolled = currentUser?.enrolledCourseIds.includes(course.id);
                return (
                  <li
                    key={course.id}
                    className="group snap-start flex w-[285px] shrink-0 flex-col overflow-hidden rounded-[1.5rem] border shadow-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl"
                    style={{
                      backgroundColor: 'var(--lp-card)',
                      borderColor: 'var(--lp-line)',
                    }}
                  >
                    <CourseThumbnail course={course} />

                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className="rounded-full px-2.5 py-1 font-bold"
                          style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                        >
                          {isRtl ? course.grade : course.gradeEn}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                          <Play className="h-3.5 w-3.5 fill-current" style={{ color: 'var(--lp-accent-ink)' }} />
                          <span className="lp-num">{course.lectureCount}</span>{' '}
                          {course.lectureCount === 1 ? copy.courses.lectureSingular : copy.courses.lecturePlural}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-extrabold leading-snug" style={{ color: 'var(--lp-ink)' }}>
                        {isRtl ? course.titleAr : course.titleEn}
                      </h3>
                      <p className="mt-1 text-sm line-clamp-2" style={{ color: 'var(--lp-ink-soft)' }}>
                        {isRtl ? course.subtitleAr : course.subtitleEn}
                      </p>

                      <div
                        className="my-4 border-t border-dashed"
                        style={{ borderColor: 'var(--lp-line)' }}
                      />

                      <div className="mt-auto flex items-center justify-between gap-2">
                        <p className="lp-num text-xl font-black" style={{ color: 'var(--lp-ink)' }}>
                          {course.price}{' '}
                          <span className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                            {copy.courses.currency}
                          </span>
                        </p>
                        <Link
                          to={`/courses/${course.id}`}
                          className="inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-extrabold text-white transition-transform hover:scale-105"
                          style={{ backgroundColor: enrolled ? 'var(--lp-success)' : 'var(--lp-ink)' }}
                        >
                          {enrolled ? copy.courses.openCourse : copy.courses.subscribe}
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 4. PLATFORM FEATURES BENTO GRID */}
        <section className="py-16 sm:py-24">
          <div className="lp-wrap">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-black sm:text-5xl">{copy.why.title}</h2>
              <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--lp-ink-soft)' }}>
                {copy.why.lead}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* Card 1: Exam after every lecture (Large Lavender) */}
              <div
                className="relative overflow-hidden rounded-[2rem] border p-7 sm:p-8 md:col-span-7 flex flex-col justify-between min-h-[260px]"
                style={{
                  background: 'linear-gradient(135deg, var(--lp-accent-soft) 0%, var(--lp-card) 100%)',
                  borderColor: 'var(--lp-line)',
                }}
              >
                <div className="relative z-10 max-w-md">
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md"
                    style={{ backgroundColor: 'var(--lp-accent)' }}
                  >
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-2xl font-black">{copy.why.cards.examTitle}</h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
                    {copy.why.cards.examText}
                  </p>
                </div>
                <div className="lp-anim-check-halo pointer-events-none absolute -bottom-8 -end-8 flex h-44 w-44 items-center justify-center rounded-full border-[12px] border-[#46d9f8]/35 bg-[#46d9f8]/15">
                  <CheckCircle2 className="h-20 w-20 text-[#46d9f8]" />
                </div>
              </div>

              {/* Card 2: Points & Prizes (Deep Purple + Shimmer Sweep) */}
              <div className="lp-deep-card lp-shimmer-card relative overflow-hidden rounded-[2rem] p-7 sm:p-8 text-white md:col-span-5 flex flex-col justify-between min-h-[260px] shadow-xl">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm text-[#46d9f8]">
                  <Trophy className="h-6 w-6" />
                </span>
                <div className="mt-5">
                  <h3 className="text-2xl font-black text-white">{copy.why.cards.pointsTitle}</h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white/80">
                    {copy.why.cards.pointsText}
                  </p>
                </div>
                <Link
                  to="/prizes"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#46d9f8] hover:underline w-fit"
                >
                  <span>{lang === 'ar' ? 'تصفح متجر الجوايز' : 'Explore prizes store'}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>

              {/* Card 3: Parent Tracking (Soft Cyan Tint) */}
              <div
                className="rounded-[2rem] border p-7 sm:p-8 md:col-span-4 flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--lp-second-tint)',
                  borderColor: 'color-mix(in srgb, var(--lp-second) 35%, transparent)',
                }}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#15072b] text-[#46d9f8]">
                  <Users className="h-6 w-6" />
                </span>
                <div className="mt-5">
                  <h3 className="text-xl font-black">{copy.why.cards.parentTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
                    {copy.why.cards.parentText}
                  </p>
                </div>
                <Link
                  to="/parent/login"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold w-fit hover:underline"
                  style={{ color: 'var(--lp-accent-ink)' }}
                >
                  <span>{copy.why.cards.parentLink}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>

              {/* Card 4: Any Device (Sine Wave SVG) */}
              <div
                className="overflow-hidden rounded-[2rem] border p-7 sm:p-8 md:col-span-4 flex flex-col justify-between"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <div>
                  <h3 className="text-xl font-black">{copy.why.cards.deviceTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
                    {copy.why.cards.deviceText}
                  </p>
                </div>
                <div className="mt-5 overflow-hidden">
                  <svg viewBox="0 0 560 70" className="lp-anim-wave w-[200%] h-16" fill="none" aria-hidden="true">
                    <path
                      d="M0 35 Q 35 2, 70 35 T 140 35 T 210 35 T 280 35 T 350 35 T 420 35 T 490 35 T 560 35"
                      stroke="#6a00a8"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0 35 Q 35 68, 70 35 T 140 35 T 210 35 T 280 35 T 350 35 T 420 35 T 490 35 T 560 35"
                      stroke="#46d9f8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 5: Every law with experiment (Grid + Animated Pendulum + Shadow) */}
              <div
                className="lp-grid-bg relative overflow-hidden rounded-[2rem] border p-7 sm:p-8 md:col-span-4 flex items-center justify-between gap-4"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <div className="relative z-10 max-w-[60%]">
                  <h3 className="text-xl font-black">{copy.why.cards.expTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
                    {copy.why.cards.expText}
                  </p>
                </div>
                <svg viewBox="0 0 180 140" className="w-28 shrink-0 overflow-visible" fill="none" aria-hidden="true">
                  <line x1="80" y1="16" x2="160" y2="16" stroke="var(--lp-ink)" strokeWidth="4" strokeLinecap="round" />
                  <ellipse cx="120" cy="128" rx="18" ry="4" fill="#6a00a8" className="lp-anim-pendulum-shadow" />
                  <g className="lp-anim-pendulum" style={{ transformOrigin: '120px 16px' }}>
                    <line x1="120" y1="16" x2="120" y2="96" stroke="#6a00a8" strokeWidth="3" />
                    <circle cx="120" cy="100" r="14" fill="#46d9f8" stroke="var(--lp-ink)" strokeWidth="3" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE OHM'S LAW SIMULATOR */}
        <OhmSimulator />

        {/* 6. HOW TO START TIMELINE */}
        <section id="lp-steps" className="py-16 sm:py-24" style={{ backgroundColor: 'var(--lp-bg-deep)' }}>
          <div className="lp-wrap">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Sticky Right Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                <h2 className="text-3xl font-black sm:text-5xl">{copy.steps.title}</h2>
                <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--lp-ink-soft)' }}>
                  {copy.steps.lead}
                </p>

                {/* Bar Magnet SVG with marching magnetic field lines */}
                <div className="mt-8 hidden lg:block">
                  <svg viewBox="0 0 320 180" className="w-full max-w-[300px]" fill="none" aria-hidden="true">
                    {/* Magnetic field dashed lines */}
                    <path className="lp-anim-field-march" d="M 90 70 C 90 15, 230 15, 230 70" stroke="#46d9f8" strokeWidth="2.5" strokeDasharray="6 6" />
                    <path className="lp-anim-field-march-rev" d="M 90 110 C 90 165, 230 165, 230 110" stroke="#46d9f8" strokeWidth="2.5" strokeDasharray="6 6" />
                    <path className="lp-anim-field-march" d="M 75 78 C 40 2, 280 2, 245 78" stroke="#6a00a8" strokeWidth="2" strokeDasharray="5 7" opacity="0.5" />
                    <path className="lp-anim-field-march-rev" d="M 75 102 C 40 178, 280 178, 245 102" stroke="#6a00a8" strokeWidth="2" strokeDasharray="5 7" opacity="0.5" />
                    {/* Bar Magnet */}
                    <rect x="70" y="68" width="90" height="44" rx="10" fill="#f2513a" />
                    <rect x="160" y="68" width="90" height="44" rx="10" fill="#6a00a8" />
                    <rect x="150" y="68" width="20" height="44" fill="#6a00a8" />
                    <text x="115" y="98" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">N</text>
                    <text x="205" y="98" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">S</text>
                  </svg>
                </div>

                <Link
                  to="/register"
                  className="lp-btn-primary mt-8 inline-flex h-12 items-center gap-2 px-6 text-sm sm:text-base"
                >
                  <span>{copy.steps.cta}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>

              {/* Vertical Steps Timeline with scroll-linked gradient fill */}
              <div ref={journeyRef} className="relative lg:col-span-7 space-y-5">
                {/* Base muted track */}
                <div
                  className="pointer-events-none absolute top-6 bottom-6 start-6 w-1 rounded-full"
                  style={{ backgroundColor: 'var(--lp-line)' }}
                />
                {/* Scroll-linked purple→cyan fill (matches .lp-journey__fill) */}
                <motion.div
                  className="pointer-events-none absolute top-6 bottom-6 start-6 w-1 rounded-full origin-top"
                  style={{
                    scaleY: journeyScaleY,
                    background: 'linear-gradient(to bottom, #6a00a8, #46d9f8)',
                  }}
                />
                {copy.steps.items.map((step, i) => {
                  const Icon = stepIcons[i] ?? CreditCard;
                  return (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: i * 0.05, duration: 0.35 }}
                      className="relative flex items-start gap-4 ps-1"
                    >
                      <span
                        className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 shadow-md text-white"
                        style={{
                          backgroundColor: i % 2 === 0 ? 'var(--lp-accent)' : '#0b7285',
                          borderColor: 'var(--lp-bg-deep)',
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div
                        className="flex-1 rounded-[1.5rem] border p-5 sm:p-6 shadow-sm"
                        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="lp-mono text-xs font-extrabold rounded-full px-2.5 py-0.5"
                            style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                          >
                            {step.num}
                          </span>
                          <h3 className="text-lg sm:text-xl font-black">{step.title}</h3>
                        </div>
                        <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--lp-ink-soft)' }}>
                          {step.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. TOP STUDENTS / RESULTS (with dual 3D Confetti Cannons!) */}
        <section id="lp-results" className="relative overflow-hidden py-16 sm:py-24">
          <ConfettiCannon />
          <div className="lp-wrap relative z-10">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-black sm:text-5xl">{copy.results.title}</h2>
              <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--lp-ink-soft)' }}>
                {copy.results.lead}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {copy.results.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                  className={`relative overflow-hidden rounded-[2rem] border p-7 flex flex-col justify-between min-h-[190px] transition-transform duration-300 hover:-translate-y-1.5 ${
                    item.featured ? 'lp-deep-card lp-shimmer-card text-white border-transparent shadow-2xl' : 'shadow-sm hover:shadow-lg'
                  }`}
                  style={
                    item.featured
                      ? undefined
                      : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }
                  }
                >
                  {/* Animated confetti specks */}
                  <span className="lp-anim-confetti-a pointer-events-none absolute top-4 end-6 h-2.5 w-2.5 rounded-full bg-[#46d9f8] opacity-80" />
                  <span className="lp-anim-confetti-b pointer-events-none absolute bottom-5 end-10 h-2 w-4 rounded-sm bg-[#f2513a] rotate-12 opacity-65" />
                  <span className="lp-anim-confetti-a pointer-events-none absolute bottom-12 start-8 h-2 w-2 rounded-sm bg-[#6a00a8] rotate-45 opacity-45" style={{ animationDelay: '-1.5s' }} />

                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                        item.featured ? 'bg-[#46d9f8] text-[#15072b]' : ''
                      }`}
                      style={
                        item.featured
                          ? undefined
                          : { backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }
                      }
                    >
                      <Award className="h-3.5 w-3.5" />
                      {item.badge}
                    </span>
                    <span
                      dir="ltr"
                      className={`lp-num lp-mono text-sm font-black ${
                        item.featured ? 'text-white/90' : ''
                      }`}
                      style={item.featured ? undefined : { color: 'var(--lp-ink-soft)' }}
                    >
                      {item.score}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3
                      className={`text-2xl font-black ${item.featured ? 'text-white' : ''}`}
                    >
                      {item.name}
                    </h3>
                    <p
                      className={`mt-1 text-sm font-bold ${item.featured ? 'text-[#46d9f8]' : ''}`}
                      style={item.featured ? undefined : { color: 'var(--lp-ink-soft)' }}
                    >
                      {item.track}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link to="/results" className="lp-btn-ghost inline-flex h-11 items-center gap-2 px-6 text-sm">
                <span>{copy.results.viewAll}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 8. STUDENT TESTIMONIALS (CHAT WINDOW) */}
        <section className="py-16 sm:py-24" style={{ backgroundColor: 'var(--lp-bg-deep)' }}>
          <div className="lp-wrap">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <h2 className="text-3xl font-black sm:text-5xl">{copy.quotes.title}</h2>
                <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--lp-ink-soft)' }}>
                  {copy.quotes.lead}
                </p>
              </div>

              <div className="lg:col-span-8">
                <div
                  className="overflow-hidden rounded-[2rem] border shadow-2xl"
                  style={{ borderColor: 'var(--lp-line)', backgroundColor: 'var(--lp-card)' }}
                >
                  {/* Chat Header */}
                  <div
                    className="flex items-center gap-3 px-6 py-4 text-white"
                    style={{ background: 'linear-gradient(120deg, var(--lp-deep), var(--lp-accent))' }}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#46d9f8] text-[#15072b] font-black">
                      φ
                    </span>
                    <div>
                      <p className="text-sm sm:text-base font-extrabold">{copy.quotes.chatTitle}</p>
                      <p className="text-xs text-white/80">{copy.quotes.chatSub}</p>
                    </div>
                  </div>

                  {/* Dotted Chat Canvas with sequential bubble pop-in */}
                  <div className="lp-dotted-chat space-y-4 p-5 sm:p-7">
                    {copy.quotes.messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 16, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          delay: i * 0.09,
                          duration: 0.45,
                          ease: [0.34, 1.56, 0.64, 1],
                        }}
                        className="max-w-xl rounded-2xl rounded-ts-sm border p-4 shadow-sm"
                        style={{
                          backgroundColor: 'var(--lp-card)',
                          borderColor: 'var(--lp-line)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-extrabold" style={{ color: 'var(--lp-accent-ink)' }}>
                              {msg.name}
                            </p>
                            <p className="text-[11px] font-semibold" style={{ color: 'var(--lp-ink-soft)' }}>
                              {msg.grade}
                            </p>
                          </div>
                          <span className="text-[11px]" style={{ color: 'var(--lp-ink-soft)' }}>
                            {msg.time}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--lp-ink)' }}>
                          {msg.text}
                        </p>
                      </motion.div>
                    ))}

                    {/* Typing Indicator Pill (matches .lp-msg--typing 1.2s with .15s/.3s delays) */}
                    <div
                      className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 shadow-sm"
                      style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
                      aria-hidden="true"
                    >
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: 'var(--lp-accent-ink)',
                            animation: `lp-typing 1.2s ease-in-out infinite ${d * 0.15}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. LOCATIONS & WHATSAPP BANNER */}
        <section id="lp-places" className="py-16 sm:py-24">
          <div className="lp-wrap">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-black sm:text-5xl">{copy.places.title}</h2>
                <p className="mt-3 text-base sm:text-lg" style={{ color: 'var(--lp-ink-soft)' }}>
                  {copy.places.lead}
                </p>
              </div>
              <Link to="/locations" className="lp-btn-ghost inline-flex h-10 items-center px-5 text-sm self-start sm:self-auto">
                {copy.places.viewAll}
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {locations.slice(0, 4).map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-[1.5rem] border p-5 shadow-sm flex flex-col justify-between"
                  style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
                >
                  <div>
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                      style={{
                        backgroundColor: loc.type === 'center' ? 'var(--lp-accent-soft)' : 'var(--lp-second-tint)',
                        color: loc.type === 'center' ? 'var(--lp-accent-ink)' : 'var(--lp-ink)',
                      }}
                    >
                      <MapPin className="h-3 w-3" />
                      {loc.type === 'center' ? copy.places.centerLabel : copy.places.bookshopLabel}
                    </span>
                    <h3 className="mt-3 text-base font-black">{isRtl ? loc.nameAr : loc.nameEn}</h3>
                    <p className="mt-1 text-xs font-bold" style={{ color: 'var(--lp-accent-ink)' }}>
                      {isRtl ? loc.cityAr : loc.cityEn}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
                      {isRtl ? loc.addressAr : loc.addressEn}
                    </p>
                  </div>
                  <div
                    className="mt-4 flex items-center gap-1.5 border-t pt-3 text-[11px] font-bold"
                    style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink-soft)' }}
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--lp-accent-ink)' }} />
                    <span>{isRtl ? loc.scheduleAr : loc.scheduleEn}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Gravity Physics Pills Pile (matches .lp-pile) */}
            <div className="mt-10">
              <PhysicsPile />
            </div>

            {/* Cyan Ask Banner */}
            <div
              className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border px-6 py-6 sm:flex-row sm:px-8"
              style={{
                backgroundColor: 'var(--lp-second-tint)',
                borderColor: 'color-mix(in srgb, var(--lp-second) 40%, transparent)',
              }}
            >
              <div>
                <h3 className="text-xl font-black" style={{ color: 'var(--lp-ink)' }}>
                  {copy.places.askTitle}
                </h3>
                <p className="mt-1 text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
                  {copy.places.askSub}
                </p>
              </div>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-sm font-extrabold text-[#128c7e] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{copy.places.askCta}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 10. FINAL CTA BANNER */}
        <section className="pb-20 pt-4">
          <div className="lp-wrap">
            <div className="lp-deep-card lp-shimmer-card relative overflow-hidden rounded-[2.5rem] p-8 sm:p-12 lg:p-14 text-white shadow-2xl">
              {/* Vertical grid lines */}
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '42px 100%',
                }}
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h2 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                    {copy.finalCta.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base sm:text-lg text-white/80">
                    {copy.finalCta.lead}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <Link
                      to="/register"
                      className="lp-btn-cyan inline-flex h-13 items-center gap-2 px-7 text-base"
                    >
                      <span>{copy.finalCta.primary}</span>
                      <ArrowIcon className="h-4.5 w-4.5" />
                    </Link>
                    <Link
                      to="/login"
                      className="inline-flex h-13 items-center rounded-full border border-white/30 bg-white/10 px-7 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      {copy.finalCta.secondary}
                    </Link>
                    <Link
                      to="/parent/login"
                      className="px-2 text-sm font-bold text-[#46d9f8] underline underline-offset-4 hover:text-white"
                    >
                      {copy.finalCta.parent}
                    </Link>
                  </div>
                </div>

                <div className="mx-auto w-60 sm:w-72 lg:col-span-5 lg:me-0">
                  <div className="overflow-hidden rounded-[2rem] border-2 border-white/20 shadow-2xl aspect-[4/4.3]">
                    <img
                      src="/images/teacher.jpg"
                      alt={BRAND.teacherNameAr}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </div>
  );
};
