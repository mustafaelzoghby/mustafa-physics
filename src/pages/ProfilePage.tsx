import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { GOVERNORATES } from '../data/i18n';
import type { StudyMode } from '../types';
import { DashboardLayout } from '../components/DashboardLayout';

export const ProfilePage: React.FC = () => {
  const { lang, currentUser, updateProfile } = useApp();
  const isRtl = lang === 'ar';

  const [firstName, setFirstName] = useState(currentUser?.firstName ?? '');
  const [lastName, setLastName] = useState(currentUser?.lastName ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [governorate, setGovernorate] = useState(currentUser?.governorate ?? 'القاهرة');
  const [studyMode, setStudyMode] = useState<StudyMode>(currentUser?.studyMode ?? 'online');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ firstName, lastName, email, governorate, studyMode });
    toast.success(isRtl ? 'تم حفظ تعديلات حسابك بنجاح!' : 'Profile updated!');
  };

  return (
    <DashboardLayout
      title={isRtl ? 'الملف الشخصي' : 'Profile'}
      subtitle={isRtl ? 'راجع بياناتك وعدّل معلومات التواصل.' : 'Review and update your account details.'}
    >
      <div className="max-w-2xl">
        <form
          onSubmit={handleSave}
          className="rounded-[2rem] border p-6 sm:p-8 space-y-5 shadow-sm"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <div className="flex items-center gap-4 pb-4 border-b" style={{ borderColor: 'var(--lp-line)' }}>
            <span
              className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-black text-white"
              style={{ backgroundColor: 'var(--lp-accent)' }}
            >
              {currentUser?.firstName[0] ?? 'ط'}
            </span>
            <div>
              <h2 className="text-xl font-black">
                {currentUser?.firstName} {currentUser?.lastName}
              </h2>
              <p className="text-xs font-bold" style={{ color: 'var(--lp-accent-ink)' }}>
                {currentUser?.grade} • {currentUser?.phone}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">{isRtl ? 'الاسم الأول' : 'First Name'}</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">{isRtl ? 'اسم العيلة' : 'Last Name'}</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">{isRtl ? 'الإيميل' : 'Email'}</label>
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">{isRtl ? 'المحافظة' : 'Governorate'}</label>
              <select
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              >
                {GOVERNORATES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold">{isRtl ? 'نظام الدراسة' : 'Study Mode'}</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: 'online', label: isRtl ? 'أونلاين' : 'Online' },
                { val: 'center', label: isRtl ? 'سنتر' : 'Center' },
              ].map((m) => (
                <button
                  key={m.val}
                  type="button"
                  onClick={() => setStudyMode(m.val as StudyMode)}
                  className={`h-10 rounded-full border text-sm font-extrabold ${
                    studyMode === m.val ? 'text-white border-transparent' : ''
                  }`}
                  style={
                    studyMode === m.val
                      ? { backgroundColor: 'var(--lp-accent)' }
                      : { backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }
                  }
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="lp-btn-primary inline-flex h-11 items-center gap-2 px-6 text-sm">
            <Save className="h-4 w-4" />
            <span>{isRtl ? 'حفظ التغييرات' : 'Save Changes'}</span>
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};
