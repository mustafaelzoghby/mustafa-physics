import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Users } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { AuthShell } from '../components/AuthShell';

export const ParentLoginPage: React.FC = () => {
  const { lang, loginParent } = useApp();
  const isRtl = lang === 'ar';
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!phone.trim()) {
      setError(isRtl ? 'اكتب رقم موبايل ولي الأمر.' : 'Enter parent phone number.');
      return;
    }
    const res = loginParent(phone);
    if (!res.ok) {
      setError(res.error || 'Error');
      return;
    }
    toast.success(
      isRtl ? 'أهلًا بحضرتك في بوابة متابعة ولي الأمر.' : 'Welcome to the Parent Portal.'
    );
    navigate('/parent');
  };

  return (
    <AuthShell
      subtitle={
        isRtl
          ? 'تابع حضور ابنك ودرجات امتحاناته واشتراكاته أول بأول من موبايلك بدون باسورد.'
          : "Track your child's attendance, quiz grades, and subscriptions live with just your phone number."
      }
    >
      <div
        className="rounded-[2rem] border p-7 sm:p-9 shadow-2xl"
        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
      >
        <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl mb-4"
          style={{ backgroundColor: 'var(--lp-second-tint)', color: '#0b7285' }}
        >
          <Users className="h-6 w-6" />
        </span>

        <h1 className="text-2xl sm:text-3xl font-black">
          {isRtl ? 'دخول ولي الأمر' : 'Parent Login'}
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
          {isRtl
            ? 'رقم ولي الأمر زي ما الطالب كتبه في التسجيل (بدون باسورد).'
            : 'Enter the parent phone number registered by your child (no password required).'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="parent-phone" className="mb-1.5 block text-sm font-bold">
              {isRtl ? 'رقم الموبايل' : 'Phone Number'}
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--lp-ink-soft)' }}
              />
              <input
                id="parent-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="h-12 w-full rounded-xl border ps-10 pe-4 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={{
                  backgroundColor: 'var(--lp-bg)',
                  borderColor: 'var(--lp-line)',
                  color: 'var(--lp-ink)',
                }}
              />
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

        <div
          className="mt-5 rounded-2xl border border-dashed p-3.5"
          style={{ borderColor: 'var(--lp-line)', backgroundColor: 'var(--lp-bg)' }}
        >
          <p className="mb-2 text-[11px] font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'جرّب حساب ولي أمر مرتبط بالطالب أحمد محمد:' : 'Try demo parent account:'}
          </p>
          <button
            type="button"
            onClick={() => {
              setPhone('01087654321');
              setError('');
            }}
            className="rounded-full border px-3 py-1.5 text-xs font-extrabold hover:border-[var(--lp-accent)]"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)', color: 'var(--lp-accent-ink)' }}
          >
            01087654321 ({isRtl ? 'ولي أمر أحمد' : "Ahmed's Parent"})
          </button>
        </div>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
          {isRtl ? 'انت طالب؟ ' : 'Are you a student? '}
          <Link to="/login" className="font-extrabold hover:underline" style={{ color: 'var(--lp-accent-ink)' }}>
            {isRtl ? 'ادخل من صفحة الطلبة' : 'Go to student login'}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
};
