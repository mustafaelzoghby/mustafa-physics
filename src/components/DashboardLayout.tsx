import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ClipboardCheck,
  Gift,
  Globe,
  Home,
  LogOut,
  Menu,
  Moon,
  PlaySquare,
  ShieldCheck,
  Sun,
  Trophy,
  User as UserIcon,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  const { lang, dark, toggleLang, toggleDark, currentUser, logout } = useApp();
  const isRtl = lang === 'ar';
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const studentLinks = [
    { to: '/courses', icon: BookOpen, label: isRtl ? 'الكورسات' : 'Courses' },
    { to: '/lectures', icon: PlaySquare, label: isRtl ? 'محاضراتي' : 'My Lectures' },
    { to: '/assessments', icon: ClipboardCheck, label: isRtl ? 'الامتحانات' : 'Assessments' },
    { to: '/wallet', icon: Wallet, label: isRtl ? 'المحفظة' : 'Wallet' },
    { to: '/leaderboard', icon: Trophy, label: isRtl ? 'لوحة الأبطال' : 'Leaderboard' },
    { to: '/prizes', icon: Gift, label: isRtl ? 'الجوائز' : 'Prizes' },
    { to: '/profile', icon: UserIcon, label: isRtl ? 'حسابي' : 'Profile' },
  ];

  const links =
    currentUser?.role === 'admin'
      ? [
          { to: '/admin', icon: ShieldCheck, label: isRtl ? 'لوحة الإدارة' : 'Admin Panel' },
          ...studentLinks,
        ]
      : currentUser?.role === 'parent'
      ? [{ to: '/parent', icon: Users, label: isRtl ? 'متابعة الطالب' : 'Student Tracker' }]
      : studentLinks;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="mb-6 flex items-center justify-between px-2 pt-1">
          <BrandLogo />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-full p-1.5"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User mini card */}
        {currentUser && (
          <div
            className="mb-5 rounded-2xl border p-3.5"
            style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white"
                style={{ backgroundColor: 'var(--lp-accent)' }}
              >
                {currentUser.firstName[0]}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold">
                  {currentUser.firstName} {currentUser.lastName}
                </p>
                <p className="truncate text-[11px] font-semibold" style={{ color: 'var(--lp-ink-soft)' }}>
                  {currentUser.role === 'admin'
                    ? isRtl ? 'المدرس / الأدمن' : 'Teacher / Admin'
                    : currentUser.role === 'parent'
                    ? isRtl ? 'حساب ولي أمر' : 'Parent Account'
                    : currentUser.grade}
                </p>
              </div>
            </div>

            {currentUser.role === 'student' && (
              <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                <div
                  className="rounded-xl px-2 py-1.5"
                  style={{ backgroundColor: 'var(--lp-card)' }}
                >
                  <p className="text-[10px] font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                    {isRtl ? 'الرصيد' : 'Balance'}
                  </p>
                  <p className="lp-num text-xs font-black" style={{ color: 'var(--lp-accent-ink)' }}>
                    {currentUser.walletBalance} {isRtl ? 'ج.م' : 'EGP'}
                  </p>
                </div>
                <div
                  className="rounded-xl px-2 py-1.5"
                  style={{ backgroundColor: 'var(--lp-card)' }}
                >
                  <p className="text-[10px] font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                    {isRtl ? 'النقط' : 'Points'}
                  </p>
                  <p className="lp-num text-xs font-black text-[#0b7285]">
                    {currentUser.points.toLocaleString()}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        <nav className="space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'hover:bg-[var(--lp-bg-deep)]'
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? { backgroundColor: 'var(--lp-accent)' }
                    : { color: 'var(--lp-ink)' }
                }
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-1 border-t pt-4" style={{ borderColor: 'var(--lp-line)' }}>
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold hover:bg-[var(--lp-bg-deep)]"
          style={{ color: 'var(--lp-ink-soft)' }}
        >
          <Home className="h-4 w-4" />
          <span>{isRtl ? 'الصفحة الرئيسية' : 'Home Page'}</span>
        </Link>
        {currentUser && (
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-rose-500 hover:bg-rose-500/10"
          >
            <LogOut className="h-4 w-4" />
            <span>{isRtl ? 'تسجيل الخروج' : 'Sign Out'}</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--lp-bg)' }}>
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:block w-72 shrink-0 border-e sticky top-0 h-screen overflow-y-auto"
        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside
            className="relative z-10 w-72 max-w-[85vw] h-full overflow-y-auto shadow-2xl"
            style={{ backgroundColor: 'var(--lp-card)' }}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b px-4 sm:px-7 backdrop-blur-md"
          style={{
            backgroundColor: 'var(--lp-header-bg)',
            borderColor: 'var(--lp-line)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              aria-label="Open sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              {title && <h1 className="truncate text-base sm:text-xl font-black">{title}</h1>}
              {subtitle && (
                <p className="hidden sm:block truncate text-xs" style={{ color: 'var(--lp-ink-soft)' }}>
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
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
        </header>

        <main className="flex-1 p-4 sm:p-7 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
