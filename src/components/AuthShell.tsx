import React from 'react';
import { Globe, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../data/i18n';
import { BrandLogo } from './BrandLogo';

interface AuthShellProps {
  children: React.ReactNode;
  subtitle?: string;
}

export const AuthShell: React.FC<AuthShellProps> = ({ children, subtitle }) => {
  const { lang, dark, toggleLang, toggleDark } = useApp();
  const isRtl = lang === 'ar';

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-x-hidden"
      style={{
        background:
          'radial-gradient(circle at 88% 12%, var(--lp-glow) 0%, transparent 42%), radial-gradient(circle at 12% 85%, var(--lp-glow-purple) 0%, transparent 45%), var(--lp-bg)',
      }}
    >
      {/* Minimal Top Bar */}
      <div className="lp-wrap flex h-20 items-center justify-between gap-4">
        <BrandLogo />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-extrabold"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <Globe className="h-3.5 w-3.5" style={{ color: 'var(--lp-accent-ink)' }} />
            <span>{isRtl ? 'EN' : 'عربي'}</span>
          </button>
          <button
            type="button"
            onClick={toggleDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="lp-wrap flex flex-1 items-center py-6 pb-12">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-6 xl:col-span-5">{children}</div>

          {/* Visual Physics Card (mirrors notebook split panel on abdelwahed-physics.com) */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-7">
            <div className="lp-deep-card relative overflow-hidden rounded-[2.5rem] p-10 text-white shadow-2xl min-h-[540px] flex flex-col justify-between">
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-extrabold backdrop-blur-sm text-[#46d9f8]">
                  <span className="h-2 w-2 rounded-full bg-[#46d9f8]" />
                  {isRtl ? BRAND.teacherNameAr : BRAND.teacherNameEn}
                </span>
                <span className="lp-mono text-sm font-bold text-white/75">V = I × R</span>
              </div>

              {/* Center portrait & floating notebook look */}
              <div className="relative z-10 my-8 flex items-center justify-center gap-6">
                <div className="w-56 overflow-hidden rounded-[2rem] border-2 border-white/25 shadow-2xl aspect-[4/4.6]">
                  <img
                    src="/images/teacher.jpg"
                    alt={BRAND.teacherNameAr}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="hidden xl:flex flex-col gap-3">
                  {['E = h f', 'F = B I L', 'λ = v / f', 'P = V I'].map((eq) => (
                    <div
                      key={eq}
                      className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm lp-mono text-sm font-bold text-[#bdf3ff]"
                    >
                      {eq}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <p className="lp-hand text-3xl font-bold text-[#46d9f8]">
                  {isRtl ? 'الفيزياء بالفهم.. مش بالحفظ!' : 'Understand Physics, never just memorize!'}
                </p>
                <p className="mt-2 max-w-md text-sm text-white/80">
                  {subtitle ||
                    (isRtl
                      ? 'محاضرات مقسمة، امتحانات بتصحيح فوري، محفظة إلكترونية، نقط وجوائز، ومتابعة كاملة لولي الأمر.'
                      : 'Chaptered lectures, instant-graded quizzes, smart wallet, points & prizes, and full parent tracking.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
