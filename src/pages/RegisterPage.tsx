import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { GOVERNORATES, GRADES } from '../data/i18n';
import type { AcademicGrade, StudyMode } from '../types';
import { AuthShell } from '../components/AuthShell';

export const RegisterPage: React.FC = () => {
  const { lang, registerStudent } = useApp();
  const isRtl = lang === 'ar';
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [governorate, setGovernorate] = useState('القاهرة');
  const [studyMode, setStudyMode] = useState<StudyMode>('online');
  const [grade, setGrade] = useState<AcademicGrade>('الصف الثالث الثانوي');
  const [parentPhone, setParentPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [idCardImage, setIdCardImage] = useState<string | undefined>();
  const [idCardName, setIdCardName] = useState('');
  const [error, setError] = useState('');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError(isRtl ? 'حجم الصورة كبير، اختار صورة أقل من 5 ميجا.' : 'Please choose an image under 5MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setIdCardImage(reader.result as string);
      setIdCardName(file.name);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!firstName.trim() || !lastName.trim()) {
      setError(isRtl ? 'اكتب الاسم الأول واسم العيلة.' : 'Enter first and last name.');
      return;
    }
    if (!/^01[0-9]{9}$/.test(phone.trim())) {
      setError(isRtl ? 'اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01).' : 'Enter a valid 11-digit Egyptian phone.');
      return;
    }
    if (!/^01[0-9]{9}$/.test(parentPhone.trim())) {
      setError(isRtl ? 'اكتب رقم ولي أمر مصري صحيح (11 رقم).' : 'Enter a valid parent phone number.');
      return;
    }
    if (phone.trim() === parentPhone.trim()) {
      setError(isRtl ? 'رقم ولي الأمر لازم يكون مختلف عن رقمك.' : 'Parent phone must differ from yours.');
      return;
    }
    if (password.length < 8) {
      setError(isRtl ? 'الباسورد لازم يكون 8 أحرف على الأقل.' : 'Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError(isRtl ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      return;
    }

    const res = registerStudent({
      firstName,
      lastName,
      phone,
      email,
      gender,
      governorate,
      studyMode,
      grade,
      parentPhone,
      password,
      idCardImage,
    });
    if (!res.ok) {
      setError(res.error || 'Error');
      return;
    }
    toast.success(
      isRtl
        ? 'تم إنشاء حسابك بنجاح! حسابك الآن قيد المراجعة.'
        : 'Account created! It is now pending review.'
    );
    navigate('/pending');
  };

  const inputStyle = {
    backgroundColor: 'var(--lp-bg)',
    borderColor: 'var(--lp-line)',
    color: 'var(--lp-ink)',
  };

  return (
    <AuthShell>
      <div
        className="max-h-[82vh] overflow-y-auto rounded-[2rem] border p-6 sm:p-8 shadow-2xl"
        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
      >
        <h1 className="text-2xl sm:text-3xl font-black">
          {isRtl ? 'حساب جديد' : 'Create Account'}
        </h1>
        <p className="mt-1.5 text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
          {isRtl
            ? 'سجّل بياناتك مرة واحدة وابدأ رحلتك مع مستر مصطفى محمود.'
            : 'Fill in your details once and start studying with Mr. Mustafa Mahmoud.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* 1. Personal Info */}
          <div className="space-y-3">
            <h2 className="text-sm font-black" style={{ color: 'var(--lp-accent-ink)' }}>
              1. {isRtl ? 'بياناتك' : 'Personal Info'}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder={isRtl ? 'الاسم الأول' : 'First Name'}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
                style={inputStyle}
              />
              <input
                type="text"
                placeholder={isRtl ? 'اسم العيلة' : 'Last Name'}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
                style={inputStyle}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="tel"
                dir="ltr"
                placeholder={isRtl ? 'رقم موبايلك (01XXXXXXXXX)' : 'Your Phone (01XXXXXXXXX)'}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={inputStyle}
              />
              <input
                type="email"
                dir="ltr"
                placeholder={isRtl ? 'الإيميل (اختياري)' : 'Email (optional)'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={inputStyle}
              />
            </div>

            {/* Gender Pill Radios */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { val: 'male', label: isRtl ? 'ذكر' : 'Male' },
                { val: 'female', label: isRtl ? 'أنثى' : 'Female' },
              ].map((g) => (
                <button
                  key={g.val}
                  type="button"
                  onClick={() => setGender(g.val as 'male' | 'female')}
                  className={`h-10 rounded-full border text-sm font-extrabold transition-colors ${
                    gender === g.val ? 'text-white border-transparent' : ''
                  }`}
                  style={
                    gender === g.val
                      ? { backgroundColor: 'var(--lp-accent)' }
                      : inputStyle
                  }
                >
                  {g.label}
                </button>
              ))}
            </div>

            <select
              value={governorate}
              onChange={(e) => setGovernorate(e.target.value)}
              className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
              style={inputStyle}
              aria-label={isRtl ? 'المحافظة' : 'Governorate'}
            >
              {GOVERNORATES.map((gov) => (
                <option key={gov} value={gov}>{gov}</option>
              ))}
            </select>
          </div>

          {/* 2. Study */}
          <div className="space-y-3">
            <h2 className="text-sm font-black" style={{ color: 'var(--lp-accent-ink)' }}>
              2. {isRtl ? 'دراستك' : 'Study Details'}
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                { val: 'center', label: isRtl ? 'السنتر — بحضر مع مجموعة' : 'Center — In-person' },
                { val: 'online', label: isRtl ? 'أونلاين — من البيت بس' : 'Online — From home' },
              ].map((m) => (
                <button
                  key={m.val}
                  type="button"
                  onClick={() => setStudyMode(m.val as StudyMode)}
                  className={`rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm font-extrabold transition-colors ${
                    studyMode === m.val ? 'text-white border-transparent' : ''
                  }`}
                  style={
                    studyMode === m.val
                      ? { backgroundColor: 'var(--lp-accent)' }
                      : inputStyle
                  }
                >
                  {m.label}
                </button>
              ))}
            </div>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value as AcademicGrade)}
              className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
              style={inputStyle}
              aria-label={isRtl ? 'السنة الدراسية' : 'Academic Grade'}
            >
              {GRADES.map((g) => (
                <option key={g.value} value={g.value}>
                  {isRtl ? g.value : g.en}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Parent */}
          <div className="space-y-2">
            <h2 className="text-sm font-black" style={{ color: 'var(--lp-accent-ink)' }}>
              3. {isRtl ? 'ولي الأمر' : 'Parent Contact'}
            </h2>
            <input
              type="tel"
              dir="ltr"
              placeholder={isRtl ? 'رقم ولي الأمر (لازم يكون غير رقمك)' : 'Parent Phone (must differ)'}
              value={parentPhone}
              onChange={(e) => setParentPhone(e.target.value)}
              className="h-11 w-full rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
              style={inputStyle}
            />
          </div>

          {/* 4. Password */}
          <div className="space-y-2.5">
            <h2 className="text-sm font-black" style={{ color: 'var(--lp-accent-ink)' }}>
              4. {isRtl ? 'الباسورد' : 'Password'}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="password"
                dir="ltr"
                placeholder={isRtl ? 'الباسورد (8 أحرف على الأقل)' : 'Password (min 8 chars)'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={inputStyle}
              />
              <input
                type="password"
                dir="ltr"
                placeholder={isRtl ? 'اكتب الباسورد تاني' : 'Confirm password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-11 rounded-xl border px-3.5 text-sm font-semibold outline-none focus:border-[var(--lp-accent)] text-start"
                style={inputStyle}
              />
            </div>
          </div>

          {/* 5. ID Card Upload */}
          <div className="space-y-2.5">
            <h2 className="text-sm font-black" style={{ color: 'var(--lp-accent-ink)' }}>
              5. {isRtl ? 'صورة البطاقة أو شهادة الميلاد' : 'ID Card / Birth Certificate'}
            </h2>
            {idCardImage ? (
              <div
                className="flex items-center justify-between gap-3 rounded-2xl border p-3"
                style={inputStyle}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src={idCardImage} alt="ID preview" className="h-12 w-16 rounded-lg object-cover border" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">{idCardName}</p>
                    <p className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isRtl ? 'تم اختيار الصورة' : 'Uploaded'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIdCardImage(undefined);
                    setIdCardName('');
                  }}
                  className="p-1.5 rounded-full hover:bg-rose-500/10 text-rose-500"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label
                className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition-colors hover:border-[var(--lp-accent)]"
                style={{ borderColor: 'var(--lp-line)', backgroundColor: 'var(--lp-bg)' }}
              >
                <Upload className="h-6 w-6 mb-1.5" style={{ color: 'var(--lp-accent-ink)' }} />
                <span className="text-xs font-extrabold">
                  {isRtl ? 'اختار صورة البطاقة (PNG أو JPG)' : 'Choose ID Image (PNG or JPG)'}
                </span>
                <span className="mt-0.5 text-[11px]" style={{ color: 'var(--lp-ink-soft)' }}>
                  {isRtl ? 'اختياري في النسخة التجريبية — للمراجعة والتفعيل' : 'Optional for demo — for manual approval'}
                </span>
                <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleFile} />
              </label>
            )}
          </div>

          {error && (
            <p className="rounded-xl bg-rose-500/10 px-3.5 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <button type="submit" className="lp-btn-primary h-12 w-full text-sm sm:text-base">
            {isRtl ? 'اعمل الحساب' : 'Create Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
          {isRtl ? 'عندك حساب؟ ' : 'Already have an account? '}
          <Link to="/login" className="font-extrabold hover:underline" style={{ color: 'var(--lp-accent-ink)' }}>
            {isRtl ? 'سجّل دخولك' : 'Sign In'}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
};
