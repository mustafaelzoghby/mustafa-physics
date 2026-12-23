import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Mail, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND, t } from '../data/i18n';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { lang } = useApp();
  const copy = t(lang);

  return (
    <footer
      className="border-t pt-14 pb-20 sm:pb-12"
      style={{
        backgroundColor: 'var(--lp-card)',
        borderColor: 'var(--lp-line)',
      }}
    >
      <div className="lp-wrap">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Social */}
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
              {copy.footer.bio}
            </p>
            <p className="mt-1 text-xs font-bold" style={{ color: 'var(--lp-accent-ink)' }}>
              {BRAND.brandSubEn}
            </p>

            <p className="mt-6 text-xs font-bold" style={{ color: 'var(--lp-ink)' }}>
              {copy.footer.followUs}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {/* Facebook */}
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent-ink)]"
                style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink)', backgroundColor: 'var(--lp-bg)' }}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.5-4 4.1V11H7.5v3h2.8v8h3.2z" />
                </svg>
              </a>
              {/* YouTube */}
              <a
                href={BRAND.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-rose-500 hover:text-rose-500"
                style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink)', backgroundColor: 'var(--lp-bg)' }}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.7 15.5v-7l6.2 3.5-6.2 3.5z" />
                </svg>
              </a>
              {/* TikTok */}
              <a
                href={BRAND.tiktok}
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent-ink)]"
                style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink)', backgroundColor: 'var(--lp-bg)' }}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.6 5.8A4.8 4.8 0 0 1 15.4 2h-3.3v13.2a2.9 2.9 0 1 1-2-2.7V9.1a6.2 6.2 0 1 0 5.3 6.1V8.6a8 8 0 0 0 4.6 1.5V6.8a4.7 4.7 0 0 1-3.4-1z" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-[#128c7e] hover:text-[#128c7e]"
                style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink)', backgroundColor: 'var(--lp-bg)' }}
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label={copy.footer.linksTitle} className="md:col-span-3">
            <h3 className="text-sm font-extrabold" style={{ color: 'var(--lp-ink)' }}>
              {copy.footer.linksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-bold">
              <li>
                <Link to="/register" style={{ color: 'var(--lp-accent-ink)' }} className="hover:underline">
                  {copy.footer.newAccount}
                </Link>
              </li>
              <li>
                <Link to="/login" style={{ color: 'var(--lp-accent-ink)' }} className="hover:underline">
                  {copy.footer.studentLogin}
                </Link>
              </li>
              <li>
                <Link to="/parent/login" style={{ color: 'var(--lp-accent-ink)' }} className="hover:underline">
                  {copy.footer.parentLogin}
                </Link>
              </li>
              <li>
                <Link to="/locations" style={{ color: 'var(--lp-ink-soft)' }} className="hover:text-[var(--lp-accent-ink)]">
                  {copy.footer.locations}
                </Link>
              </li>
              <li>
                <Link to="/results" style={{ color: 'var(--lp-ink-soft)' }} className="hover:text-[var(--lp-accent-ink)]">
                  {copy.footer.results}
                </Link>
              </li>
              <li>
                <Link to="/login?role=admin" style={{ color: 'var(--lp-ink-soft)' }} className="hover:text-[var(--lp-accent-ink)]">
                  {copy.footer.adminPortal}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-extrabold" style={{ color: 'var(--lp-ink)' }}>
              {copy.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
              <li>
                <a
                  href={`tel:${BRAND.phoneDisplay}`}
                  className="inline-flex items-center gap-2.5 font-semibold hover:text-[var(--lp-accent-ink)]"
                >
                  <Phone className="h-4 w-4" style={{ color: 'var(--lp-accent-ink)' }} />
                  <span dir="ltr">{BRAND.phoneDisplay} / {BRAND.phoneIntl}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2.5 font-semibold hover:text-[var(--lp-accent-ink)]"
                >
                  <Mail className="h-4 w-4" style={{ color: 'var(--lp-accent-ink)' }} />
                  <span dir="ltr">{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 font-semibold hover:text-[#128c7e]"
                >
                  <MessageCircle className="h-4 w-4 text-[#128c7e]" />
                  <span>{lang === 'ar' ? 'واتساب الدعم المباشر' : 'Direct WhatsApp Support'}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom credits bar (Updated for Mustafa Mahmoud) */}
        <div
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs sm:flex-row"
          style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink-soft)' }}
        >
          <p className="font-semibold">
            © {new Date().getFullYear()} {lang === 'ar' ? BRAND.teacherNameAr : BRAND.teacherNameEn} — {copy.footer.rights}.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span>{copy.footer.developedBy}</span>
            <a
              href={BRAND.portfolio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-extrabold transition-colors hover:border-[var(--lp-accent)]"
              style={{
                backgroundColor: 'var(--lp-bg)',
                borderColor: 'var(--lp-line)',
                color: 'var(--lp-accent-ink)',
              }}
            >
              <span>{lang === 'ar' ? 'مصطفى محمود' : 'Mustafa Mahmoud'}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={BRAND.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors hover:border-[var(--lp-accent)]"
              style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink)' }}
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
