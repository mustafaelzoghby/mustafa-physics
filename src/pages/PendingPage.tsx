import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, LogOut, MessageCircle, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND } from '../data/i18n';
import { AuthShell } from '../components/AuthShell';

export const PendingPage: React.FC = () => {
  const { lang, currentUser, logout, approveUser } = useApp();
  const isRtl = lang === 'ar';
  const navigate = useNavigate();

  const isApproved = currentUser?.status === 'active';

  return (
    <AuthShell>
      <div
        className="rounded-[2rem] border p-8 text-center shadow-2xl"
        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
      >
        <span
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl"
          style={{
            backgroundColor: isApproved ? 'rgba(31,157,107,0.15)' : 'var(--lp-accent-soft)',
            color: isApproved ? 'var(--lp-success)' : 'var(--lp-accent-ink)',
          }}
        >
          {isApproved ? <CheckCircle2 className="h-9 w-9" /> : <Clock className="h-9 w-9" />}
        </span>

        <h1 className="mt-5 text-2xl sm:text-3xl font-black">
          {isApproved
            ? isRtl ? 'حسابك مفعّل وجاهز!' : 'Your account is active!'
            : isRtl ? 'حسابك تحت المراجعة' : 'Account Pending Review'}
        </h1>

        <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
          {isApproved
            ? isRtl
              ? 'تقدر دلوقتي تدخل تتصفح الكورسات وتشحن محفظتك وتبدأ مذاكرة فورًا.'
              : 'You can now browse courses, top up your wallet, and start learning right away.'
            : isRtl
            ? `شكرًا لتسجيلك${currentUser ? ` يا ${currentUser.firstName}` : ''}! فريق مستر مصطفى محمود بيراجع بياناتك وصورة البطاقة لتفعيل الحساب في أسرع وقت.`
            : 'Thank you for registering! Our team is reviewing your details to activate your account shortly.'}
        </p>

        <div className="mt-7 space-y-3">
          {isApproved ? (
            <Link to="/courses" className="lp-btn-primary flex h-12 w-full items-center justify-center text-sm font-extrabold">
              {isRtl ? 'ادخل على الكورسات' : 'Go to Courses'}
            </Link>
          ) : (
            <>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-extrabold text-white shadow-md"
                style={{ backgroundColor: 'var(--lp-whatsapp)' }}
              >
                <MessageCircle className="h-5 w-5" />
                <span>{isRtl ? 'استعجل التفعيل على واتساب' : 'Speed up via WhatsApp'}</span>
              </a>

              {currentUser && (
                <button
                  type="button"
                  onClick={() => {
                    approveUser(currentUser.id);
                    navigate('/courses');
                  }}
                  className="lp-btn-ghost flex h-11 w-full items-center justify-center gap-2 text-xs font-extrabold"
                >
                  <ShieldCheck className="h-4 w-4" style={{ color: 'var(--lp-accent-ink)' }} />
                  <span>
                    {isRtl
                      ? 'تفعيل فوري (لتجربة المنصة الآن)'
                      : 'Activate immediately (demo preview)'}
                  </span>
                </button>
              )}
            </>
          )}

          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="inline-flex items-center gap-1.5 pt-2 text-xs font-bold hover:underline"
            style={{ color: 'var(--lp-ink-soft)' }}
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{isRtl ? 'العودة للرئيسية / تسجيل الخروج' : 'Back home / Sign out'}</span>
          </button>
        </div>
      </div>
    </AuthShell>
  );
};
