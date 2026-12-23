import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  ChevronDown,
  Globe,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/i18n';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const { lang, dark, toggleLang, toggleDark, currentUser, logout } = useApp();
  const copy = t(lang);
  const location = useLocation();
  const navigate = useNavigate();

  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Scroll progress bar along bottom edge of sticky header (matches .lp-progress)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLoginOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  useEffect(() => {
    setLoginOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const dashboardHref =
    currentUser?.role === 'admin'
      ? '/admin'
      : currentUser?.role === 'parent'
      ? '/parent'
      : currentUser?.status === 'pending'
      ? '/pending'
      : '/courses';

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="lp-header">
      <div className="lp-wrap flex h-full items-center justify-between gap-3">
        {/* Right (RTL start): Brand Logo */}
        <BrandLogo />

        {/* Center anchor links (Desktop) */}
        <nav aria-label={lang === 'ar' ? 'أقسام الصفحة' : 'Page sections'} className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => scrollToSection('lp-courses')}
            className="text-sm font-bold transition-colors hover:text-[var(--lp-accent-ink)]"
            style={{ color: 'var(--lp-ink)' }}
          >
            {copy.nav.courses}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('lp-steps')}
            className="text-sm font-bold transition-colors hover:text-[var(--lp-accent-ink)]"
            style={{ color: 'var(--lp-ink)' }}
          >
            {copy.nav.steps}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('lp-results')}
            className="text-sm font-bold transition-colors hover:text-[var(--lp-accent-ink)]"
            style={{ color: 'var(--lp-ink)' }}
          >
            {copy.nav.results}
          </button>
          <Link
            to="/locations"
            className="text-sm font-bold transition-colors hover:text-[var(--lp-accent-ink)]"
            style={{ color: 'var(--lp-ink)' }}
          >
            {copy.nav.places}
          </Link>
        </nav>

        {/* Left (RTL end): Utility & Account Controls */}
        <nav aria-label={lang === 'ar' ? 'الحساب' : 'Account'} className="flex items-center gap-2">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-extrabold transition-colors hover:border-[var(--lp-accent)]"
            style={{
              backgroundColor: 'var(--lp-card)',
              borderColor: 'var(--lp-line)',
              color: 'var(--lp-ink)',
            }}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
          >
            <Globe className="h-3.5 w-3.5" style={{ color: 'var(--lp-accent-ink)' }} />
            <span>{copy.nav.langSwitch}</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--lp-accent)]"
            style={{
              backgroundColor: 'var(--lp-card)',
              borderColor: 'var(--lp-line)',
              color: 'var(--lp-ink)',
            }}
            aria-label={dark ? copy.nav.lightMode : copy.nav.darkMode}
            title={dark ? copy.nav.lightMode : copy.nav.darkMode}
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to={dashboardHref}
                className="lp-btn-primary inline-flex h-9 items-center gap-1.5 px-4 text-xs sm:text-sm"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>{copy.nav.dashboard}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-rose-500 hover:text-rose-500"
                style={{
                  backgroundColor: 'var(--lp-card)',
                  borderColor: 'var(--lp-line)',
                  color: 'var(--lp-ink-soft)',
                }}
                aria-label={copy.nav.logout}
                title={copy.nav.logout}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              {/* Login Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setLoginOpen((v) => !v)}
                  className="lp-btn-ghost inline-flex h-9 items-center gap-1 px-4 text-xs sm:text-sm"
                  aria-expanded={loginOpen}
                  aria-haspopup="menu"
                >
                  <span>{copy.nav.login}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${loginOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {loginOpen && (
                  <div
                    role="menu"
                    className="absolute end-0 top-12 z-50 w-72 rounded-2xl border p-2 shadow-2xl"
                    style={{
                      backgroundColor: 'var(--lp-card)',
                      borderColor: 'var(--lp-line)',
                    }}
                  >
                    <Link
                      to="/login"
                      role="menuitem"
                      className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[var(--lp-accent-soft)]"
                    >
                      <span
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                      >
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-extrabold" style={{ color: 'var(--lp-ink)' }}>
                          {copy.nav.studentLogin}
                        </p>
                        <p className="text-xs" style={{ color: 'var(--lp-ink-soft)' }}>
                          {copy.nav.studentLoginDesc}
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/parent/login"
                      role="menuitem"
                      className="mt-1 flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[var(--lp-second-tint)]"
                    >
                      <span
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: 'var(--lp-second-tint)', color: 'var(--lp-ink)' }}
                      >
                        <Users className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-extrabold" style={{ color: 'var(--lp-ink)' }}>
                          {copy.nav.parentLogin}
                        </p>
                        <p className="text-xs" style={{ color: 'var(--lp-ink-soft)' }}>
                          {copy.nav.parentLoginDesc}
                        </p>
                      </div>
                    </Link>

                    <div className="my-1.5 border-t" style={{ borderColor: 'var(--lp-line)' }} />

                    <Link
                      to="/login?role=admin"
                      role="menuitem"
                      className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[var(--lp-bg-deep)]"
                    >
                      <span
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                        style={{ backgroundColor: 'var(--lp-bg-deep)', color: 'var(--lp-accent-ink)' }}
                      >
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold" style={{ color: 'var(--lp-ink)' }}>
                          {copy.nav.adminLogin}
                        </p>
                        <p className="text-[11px]" style={{ color: 'var(--lp-ink-soft)' }}>
                          {copy.nav.adminLoginDesc}
                        </p>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/register"
                className="lp-btn-primary inline-flex h-9 items-center px-4 text-xs sm:text-sm whitespace-nowrap"
              >
                {copy.nav.register}
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--lp-card)',
              borderColor: 'var(--lp-line)',
              color: 'var(--lp-ink)',
            }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-b px-4 pb-5 pt-3 shadow-xl"
          style={{
            backgroundColor: 'var(--lp-card)',
            borderColor: 'var(--lp-line)',
          }}
        >
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => scrollToSection('lp-courses')}
              className="rounded-xl px-3 py-2.5 text-start text-sm font-bold hover:bg-[var(--lp-bg-deep)]"
            >
              {copy.nav.courses}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('lp-steps')}
              className="rounded-xl px-3 py-2.5 text-start text-sm font-bold hover:bg-[var(--lp-bg-deep)]"
            >
              {copy.nav.steps}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('lp-results')}
              className="rounded-xl px-3 py-2.5 text-start text-sm font-bold hover:bg-[var(--lp-bg-deep)]"
            >
              {copy.nav.results}
            </button>
            <Link
              to="/locations"
              className="rounded-xl px-3 py-2.5 text-sm font-bold hover:bg-[var(--lp-bg-deep)]"
            >
              {copy.nav.places}
            </Link>

            <div className="my-2 border-t" style={{ borderColor: 'var(--lp-line)' }} />

            {currentUser ? (
              <>
                <Link to={dashboardHref} className="lp-btn-primary py-2.5 text-center text-sm">
                  {copy.nav.dashboard}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="lp-btn-ghost py-2.5 text-center text-sm"
                >
                  {copy.nav.logout}
                </button>
              </>
            ) : (
              <>
                <Link to="/register" className="lp-btn-primary py-2.5 text-center text-sm">
                  {copy.nav.register}
                </Link>
                <Link to="/login" className="lp-btn-ghost py-2.5 text-center text-sm">
                  {copy.nav.studentLogin}
                </Link>
                <Link to="/parent/login" className="lp-btn-ghost py-2.5 text-center text-sm">
                  {copy.nav.parentLogin}
                </Link>
                <Link
                  to="/login?role=admin"
                  className="rounded-xl px-3 py-2 text-center text-xs font-bold"
                  style={{ color: 'var(--lp-accent-ink)' }}
                >
                  {copy.nav.adminLogin}
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      {/* Scroll-linked purple→cyan progress line */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
        style={{
          scaleX,
          transformOrigin: lang === 'ar' ? 'right center' : 'left center',
          background: 'linear-gradient(to left, var(--lp-accent), var(--lp-second))',
        }}
      />
    </header>
  );
};
