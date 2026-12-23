import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BRAND } from '../data/i18n';

interface BrandLogoProps {
  compact?: boolean;
  light?: boolean;
  to?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, light = false, to = '/' }) => {
  const { lang } = useApp();

  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 shrink-0 select-none group"
      aria-label={lang === 'ar' ? BRAND.teacherNameAr : BRAND.teacherNameEn}
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6a00a8] to-[#46d9f8] shadow-md transition-transform duration-200 group-hover:scale-105">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <ellipse cx="20" cy="20" rx="14" ry="5.5" stroke="#fff" strokeWidth="1.9" opacity="0.95" transform="rotate(-30 20 20)" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" stroke="#fff" strokeWidth="1.9" opacity="0.95" transform="rotate(30 20 20)" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" stroke="#bdf3ff" strokeWidth="1.9" transform="rotate(90 20 20)" />
          <circle cx="20" cy="20" r="3" fill="#fff" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span
            className="text-[15px] sm:text-base font-extrabold tracking-tight"
            style={{ color: light ? '#ffffff' : 'var(--lp-ink)' }}
          >
            {lang === 'ar' ? 'مصطفى محمود' : 'Mustafa Mahmoud'}
          </span>
          <span
            className="text-[11px] font-semibold"
            style={{ color: light ? 'rgba(255,255,255,0.75)' : 'var(--lp-accent-ink)' }}
          >
            {lang === 'ar' ? 'منصة الفيزياء' : 'Physics Platform'}
          </span>
        </span>
      )}
    </Link>
  );
};
