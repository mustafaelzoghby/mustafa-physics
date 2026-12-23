import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Info, Lock, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { BRAND } from '../data/i18n';
import { AuthShell } from '../components/AuthShell';

export const LoginPage: React.FC = () => {
  const { lang, loginStudent } = useApp();
  const isRtl = lang === 'ar';
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const isAdminHint = params.get('role') === 'admin';
  const nextUrl = params.get('next');

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!phone.trim() || !password) {
      setError(isRtl ? 'اكتب رقم الموبايل والباسورد.' : 'Enter your phone and password.');
      return;
    }
    const res = loginStudent(phone, password);
    if (!res.ok) {
      setError(res.error || 'Error');
      return;
    }
    toast.success(
      isRtl
        ? `أهلًا بيك يا ${res.user?.firstName}!`
        : `Welcome back, ${res.user?.firstName}!`
    );
    if (res.user?.role === 'admin') {
      navigate('/admin');
    } else if (res.user?.status === 'pending') {
      navigate('/pending');
    } else if (nextUrl && nextUrl.startsWith('/')) {
      navigate(nextUrl);
    } else {
      navigate('/courses');
    }
  };

  const fillDemoStudent = () => {
    setPhone('01012345678');
    setPassword('password123');
    setError('');
  };

  const fillDemoAdmin = () => {
    setPhone('01063636663');
    setPassword('admin1234');
    setError('');
  };

  return (
    <AuthShell>
      <div
        className="rounded-[2rem] border p-7 sm:p-9 shadow-2xl"
        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
      >
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-black">
            {isAdminHint
              ? isRtl ? 'دخول المدرس' : 'Teacher Sign In'
              : isRtl ? 'سجّل دخولك' : 'Sign In'}
          </h1>
          {isAdminHint && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold"
              style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </span>
          )}
        </div>

        {/* Single-session notice matching abdelwahed-physics.com */}
        <div
          className="mt-4 flex items-start gap-2.5 rounded-2xl border px-3.5 py-3 text-xs font-semibold"
          style={{
            backgroundColor: 'var(--lp-second-tint)',
            borderColor: 'color-mix(in srgb, var(--lp-second) 35%, transparent)',
            color: 'var(--lp-ink)',
          }}
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0b7285]" />
          <span>
            {isRtl
              ? 'الدخول من هنا بيقفل جلستك على أي جهاز تاني لحماية حسابك.'
              : 'Signing in here signs out your session on any other device.'}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-phone" className="mb-1.5 block text-sm font-bold">
              {isRtl ? 'رقم الموبايل' : 'Phone Number'}
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--lp-ink-soft)' }}
              />
              <input
                id="login-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="h-12 w-full rounded-xl border ps-10 pe-4 text-sm font-semibold outline-none transition-colors focus:border-[var(--lp-accent)] text-start"
                style={{
                  backgroundColor: 'var(--lp-bg)',
                  borderColor: 'var(--lp-line)',
                  color: 'var(--lp-ink)',
                }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-bold">
              {isRtl ? 'الباسورد' : 'Password'}
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--lp-ink-soft)' }}
              />
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-12 w-full rounded-xl border ps-10 pe-11 text-sm font-semibold outline-none transition-colors focus:border-[var(--lp-accent)] text-start"
                style={{
                  backgroundColor: 'var(--lp-bg)',
                  borderColor: 'var(--lp-line)',
                  color: 'var(--lp-ink)',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute top-1/2 end-3 -translate-y-1/2 p-1"
                style={{ color: 'var(--lp-ink-soft)' }}
                aria-label="Show password"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-rose-500/10 px-3.5 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <button type="submit" className="lp-btn-primary h-12 w-full text-sm sm:text-base">
            {isRtl ? 'سجّل الدخول' : 'Sign In'}
          </button>
        </form>

        {/* Quick Demo Access Pills */}
        <div
          className="mt-5 rounded-2xl border border-dashed p-3.5"
          style={{ borderColor: 'var(--lp-line)', backgroundColor: 'var(--lp-bg)' }}
        >
          <p className="mb-2 text-[11px] font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'تجربة سريعة للحسابات التجريبية:' : 'Quick demo login:'}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={fillDemoStudent}
              className="rounded-full border px-3 py-1.5 text-xs font-extrabold transition-colors hover:border-[var(--lp-accent)]"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)', color: 'var(--lp-accent-ink)' }}
            >
              {isRtl ? 'حساب طالب تجريبي' : 'Demo Student'}
            </button>
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="rounded-full border px-3 py-1.5 text-xs font-extrabold transition-colors hover:border-[var(--lp-accent)]"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)', color: 'var(--lp-ink)' }}
            >
              {isRtl ? 'لوحة المدرس (Admin)' : 'Demo Admin'}
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-2.5 text-center text-sm">
          <p style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'معندكش حساب؟ ' : "Don't have an account? "}
            <Link to="/register" className="font-extrabold hover:underline" style={{ color: 'var(--lp-accent-ink)' }}>
              {isRtl ? 'اعمل حسابك' : 'Create Account'}
            </Link>
          </p>
          <p style={{ color: 'var(--lp-ink-soft)' }}>
            <Link to="/parent/login" className="font-bold hover:underline" style={{ color: 'var(--lp-ink)' }}>
              {isRtl ? 'انت ولي أمر؟ ادخل من هنا' : 'Are you a parent? Sign in here'}
            </Link>
          </p>
          <p className="pt-2 text-xs leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'نسيت الباسورد؟ ' : 'Forgot your password? '}
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#128c7e] hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {isRtl
                ? 'ابعت للمدرس على واتساب عشان يعمل لك باسورد جديد.'
                : 'Message us on WhatsApp to reset it.'}
            </a>
          </p>
        </div>
      </div>
    </AuthShell>
  );
};
