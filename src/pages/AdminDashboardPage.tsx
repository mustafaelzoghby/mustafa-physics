import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  Gift,
  MapPin,
  Plus,
  RotateCcw,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import type { AcademicGrade } from '../types';
import { GRADES } from '../data/i18n';
import { DashboardLayout } from '../components/DashboardLayout';

export const AdminDashboardPage: React.FC = () => {
  const {
    lang,
    users,
    courses,
    rechargeCodes,
    rechargeRequests,
    locations,
    approveUser,
    suspendUser,
    adjustUserWallet,
    approveRechargeRequest,
    rejectRechargeRequest,
    generateRechargeCode,
    addCourse,
    deleteCourse,
    addLocation,
    deleteLocation,
    resetDemoData,
  } = useApp();
  const isRtl = lang === 'ar';

  const [tab, setTab] = useState<'students' | 'recharges' | 'codes' | 'courses' | 'locations'>('students');

  // Forms state
  const [newCodeAmount, setNewCodeAmount] = useState('150');
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseSub, setNewCourseSub] = useState('');
  const [newCoursePrice, setNewCoursePrice] = useState('150');
  const [newCourseGrade, setNewCourseGrade] = useState<AcademicGrade>('الصف الثالث الثانوي');

  const [locName, setLocName] = useState('');
  const [locCity, setLocCity] = useState('');
  const [locAddress, setLocAddress] = useState('');
  const [locSchedule, setLocSchedule] = useState('');
  const [locType, setLocType] = useState<'center' | 'bookshop'>('center');

  const students = users.filter((u) => u.role === 'student');
  const pendingStudents = students.filter((u) => u.status === 'pending').length;
  const pendingRecharges = rechargeRequests.filter((r) => r.status === 'pending').length;

  return (
    <DashboardLayout
      title={isRtl ? 'لوحة تحكم مستر مصطفى محمود' : 'Teacher Admin Dashboard'}
      subtitle={
        isRtl
          ? 'إدارة الطلاب، تفعيل الحسابات، طلبات الشحن، الأكواد، الكورسات، والأماكن.'
          : 'Manage students, approvals, top-ups, recharge codes, courses, and locations.'
      }
    >
      {/* KPI Summary */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-3xl border p-5" style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}>
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>{isRtl ? 'إجمالي الطلاب' : 'Total Students'}</p>
          <p className="mt-1 lp-num text-3xl font-black" style={{ color: 'var(--lp-accent-ink)' }}>{students.length}</p>
        </div>
        <div className="rounded-3xl border p-5" style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}>
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>{isRtl ? 'حسابات تنتظر التفعيل' : 'Pending Approvals'}</p>
          <p className="mt-1 lp-num text-3xl font-black text-amber-500">{pendingStudents}</p>
        </div>
        <div className="rounded-3xl border p-5" style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}>
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>{isRtl ? 'طلبات شحن معلقة' : 'Pending Top-ups'}</p>
          <p className="mt-1 lp-num text-3xl font-black text-[#0b7285]">{pendingRecharges}</p>
        </div>
        <div className="rounded-3xl border p-5" style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}>
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>{isRtl ? 'إجمالي الكورسات' : 'Courses'}</p>
          <p className="mt-1 lp-num text-3xl font-black text-emerald-600">{courses.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'students', icon: Users, label: isRtl ? 'الطلاب' : 'Students' },
            { id: 'recharges', icon: CreditCard, label: `${isRtl ? 'طلبات الشحن' : 'Top-ups'} (${pendingRecharges})` },
            { id: 'codes', icon: Gift, label: isRtl ? 'أكواد الشحن' : 'Codes' },
            { id: 'courses', icon: BookOpen, label: isRtl ? 'الكورسات' : 'Courses' },
            { id: 'locations', icon: MapPin, label: isRtl ? 'الأماكن' : 'Locations' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs sm:text-sm font-extrabold ${
                  tab === item.id ? 'text-white border-transparent' : ''
                }`}
                style={
                  tab === item.id
                    ? { backgroundColor: 'var(--lp-accent)' }
                    : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }
                }
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            resetDemoData();
            toast.success(isRtl ? 'تم إعادة تعيين البيانات التجريبية.' : 'Demo data reset.');
          }}
          className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold hover:border-rose-500 hover:text-rose-500"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{isRtl ? 'إعادة ضبط البيانات' : 'Reset Demo'}</span>
        </button>
      </div>

      {/* TAB 1: STUDENTS */}
      {tab === 'students' && (
        <div className="overflow-hidden rounded-[2rem] border" style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead style={{ backgroundColor: 'var(--lp-bg-deep)', color: 'var(--lp-ink-soft)' }}>
                <tr>
                  <th className="px-5 py-3.5 text-start font-extrabold">{isRtl ? 'الطالب' : 'Student'}</th>
                  <th className="px-5 py-3.5 text-start font-extrabold">{isRtl ? 'الموبايل' : 'Phone'}</th>
                  <th className="px-5 py-3.5 text-start font-extrabold">{isRtl ? 'الصف' : 'Grade'}</th>
                  <th className="px-5 py-3.5 text-start font-extrabold">{isRtl ? 'الرصيد' : 'Wallet'}</th>
                  <th className="px-5 py-3.5 text-start font-extrabold">{isRtl ? 'الحالة' : 'Status'}</th>
                  <th className="px-5 py-3.5 text-start font-extrabold">{isRtl ? 'إجراء' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--lp-line)' }}>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="px-5 py-3.5 font-extrabold">{s.firstName} {s.lastName}</td>
                    <td className="px-5 py-3.5 lp-mono text-xs">{s.phone}</td>
                    <td className="px-5 py-3.5 text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>{s.grade}</td>
                    <td className="px-5 py-3.5 lp-num font-black">{s.walletBalance} ج.م</td>
                    <td className="px-5 py-3.5">
                      <span
                        className="rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                        style={{
                          backgroundColor:
                            s.status === 'active'
                              ? 'rgba(31,157,107,0.14)'
                              : s.status === 'pending'
                              ? 'rgba(194,122,0,0.15)'
                              : 'rgba(242,81,58,0.14)',
                          color:
                            s.status === 'active'
                              ? 'var(--lp-success)'
                              : s.status === 'pending'
                              ? 'var(--lp-amber)'
                              : '#f2513a',
                        }}
                      >
                        {s.status === 'active'
                          ? isRtl ? 'مفعّل' : 'Active'
                          : s.status === 'pending'
                          ? isRtl ? 'قيد المراجعة' : 'Pending'
                          : isRtl ? 'موقوف' : 'Suspended'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {s.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => {
                              approveUser(s.id);
                              toast.success(isRtl ? `تم تفعيل حساب ${s.firstName}` : 'Approved!');
                            }}
                            className="rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold text-white"
                          >
                            {isRtl ? 'تفعيل' : 'Approve'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            adjustUserWallet(s.id, 100, 'هدية / شحن من المستر');
                            toast.success(isRtl ? 'تم إضافة 100 ج.م للمحفظة.' : '+100 EGP added.');
                          }}
                          className="rounded-full px-3 py-1 text-[11px] font-extrabold text-white"
                          style={{ backgroundColor: 'var(--lp-accent)' }}
                        >
                          +100 ج.م
                        </button>
                        <button
                          type="button"
                          onClick={() => suspendUser(s.id)}
                          className="rounded-full border px-3 py-1 text-[11px] font-extrabold"
                          style={{ borderColor: 'var(--lp-line)' }}
                        >
                          {s.status === 'suspended' ? (isRtl ? 'فك الإيقاف' : 'Restore') : (isRtl ? 'إيقاف' : 'Suspend')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: RECHARGE REQUESTS */}
      {tab === 'recharges' && (
        <div className="space-y-3">
          {rechargeRequests.map((req) => (
            <div
              key={req.id}
              className="flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
            >
              <div>
                <p className="text-base font-black">
                  {req.userName} — <span className="lp-num text-[#0b7285]">{req.amount} ج.م</span>
                </p>
                <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--lp-ink-soft)' }}>
                  {req.method} • {req.senderPhone} • {isRtl ? 'مرجع:' : 'Ref:'}{' '}
                  <span className="lp-mono">{req.referenceNumber}</span>
                </p>
              </div>
              {req.status === 'pending' ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      approveRechargeRequest(req.id);
                      toast.success(isRtl ? 'تم قبول الطلب وإضافة الرصيد.' : 'Approved!');
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isRtl ? 'قبول' : 'Approve'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      rejectRechargeRequest(req.id);
                      toast.info(isRtl ? 'تم رفض الطلب.' : 'Rejected.');
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-rose-500 px-4 py-2 text-xs font-extrabold text-white"
                  >
                    <XCircle className="h-4 w-4" />
                    {isRtl ? 'رفض' : 'Reject'}
                  </button>
                </div>
              ) : (
                <span className="text-xs font-extrabold" style={{ color: req.status === 'approved' ? 'var(--lp-success)' : '#f2513a' }}>
                  {req.status === 'approved' ? (isRtl ? 'تم القبول ✓' : 'Approved') : (isRtl ? 'مرفوض' : 'Rejected')}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: CODES */}
      {tab === 'codes' && (
        <div className="space-y-5">
          <div
            className="flex flex-wrap items-center gap-3 rounded-2xl border p-5"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <input
              type="number"
              value={newCodeAmount}
              onChange={(e) => setNewCodeAmount(e.target.value)}
              className="h-11 w-36 rounded-xl border px-3.5 text-sm font-bold outline-none"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <button
              type="button"
              onClick={() => {
                const c = generateRechargeCode(Number(newCodeAmount) || 150);
                toast.success(isRtl ? `تم توليد الكود: ${c.code} (${c.amount} ج.م)` : `Generated ${c.code}`);
              }}
              className="lp-btn-primary inline-flex h-11 items-center gap-1.5 px-5 text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>{isRtl ? 'توليد كود شحن جديد' : 'Generate Code'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {rechargeCodes.map((c) => (
              <div
                key={c.code}
                className="rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <p className="lp-mono text-base font-black" style={{ color: 'var(--lp-accent-ink)' }}>
                  {c.code}
                </p>
                <p className="mt-1 lp-num text-sm font-extrabold">{c.amount} ج.م</p>
                <p className="mt-1 text-[11px] font-bold" style={{ color: c.used ? '#f2513a' : 'var(--lp-success)' }}>
                  {c.used ? (isRtl ? `مستخدم (${c.usedBy})` : 'Used') : (isRtl ? 'متاح للاستخدام' : 'Available')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: COURSES */}
      {tab === 'courses' && (
        <div className="space-y-5">
          <div
            className="grid grid-cols-1 gap-3 rounded-2xl border p-5 sm:grid-cols-5"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <input
              type="text"
              placeholder={isRtl ? 'عنوان الكورس (مثال: الفصل 3)' : 'Course Title'}
              value={newCourseTitle}
              onChange={(e) => setNewCourseTitle(e.target.value)}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <input
              type="text"
              placeholder={isRtl ? 'الوصف المختصر' : 'Subtitle'}
              value={newCourseSub}
              onChange={(e) => setNewCourseSub(e.target.value)}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <select
              value={newCourseGrade}
              onChange={(e) => setNewCourseGrade(e.target.value as AcademicGrade)}
              className="h-11 rounded-xl border px-3 text-xs font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            >
              {GRADES.map((g) => (
                <option key={g.value} value={g.value}>{g.value}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder={isRtl ? 'السعر' : 'Price'}
              value={newCoursePrice}
              onChange={(e) => setNewCoursePrice(e.target.value)}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <button
              type="button"
              onClick={() => {
                if (!newCourseTitle.trim() || !newCourseSub.trim()) return;
                addCourse({
                  titleAr: newCourseTitle,
                  titleEn: newCourseTitle,
                  subtitleAr: newCourseSub,
                  subtitleEn: newCourseSub,
                  descriptionAr: newCourseSub,
                  descriptionEn: newCourseSub,
                  grade: newCourseGrade,
                  gradeEn: GRADES.find((g) => g.value === newCourseGrade)?.en ?? 'Secondary',
                  price: Number(newCoursePrice) || 150,
                  lectureCount: 1,
                  totalHours: 2,
                  themeColor: 'purple',
                  formula: 'F = B I L',
                  iconKey: 'zap',
                  featuresAr: ['شرح HD', 'مذكرة PDF', 'امتحان فوري'],
                  featuresEn: ['HD video', 'PDF notes', 'Instant quiz'],
                });
                setNewCourseTitle('');
                setNewCourseSub('');
                toast.success(isRtl ? 'تم إضافة الكورس بنجاح!' : 'Course added!');
              }}
              className="lp-btn-primary h-11 text-sm"
            >
              {isRtl ? '+ إضافة كورس' : '+ Add Course'}
            </button>
          </div>

          <div className="space-y-2.5">
            {courses.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-3 rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <div>
                  <p className="text-sm font-black">{c.titleAr} — {c.subtitleAr}</p>
                  <p className="text-xs" style={{ color: 'var(--lp-ink-soft)' }}>
                    {c.grade} • {c.price} ج.م
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deleteCourse(c.id);
                    toast.info(isRtl ? 'تم حذف الكورس.' : 'Deleted.');
                  }}
                  className="p-2 rounded-full text-rose-500 hover:bg-rose-500/10"
                  aria-label="Delete course"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: LOCATIONS */}
      {tab === 'locations' && (
        <div className="space-y-5">
          <div
            className="grid grid-cols-1 gap-3 rounded-2xl border p-5 sm:grid-cols-3"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <input
              type="text"
              placeholder={isRtl ? 'اسم السنتر / المكتبة' : 'Name'}
              value={locName}
              onChange={(e) => setLocName(e.target.value)}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <input
              type="text"
              placeholder={isRtl ? 'المدينة / المنطقة' : 'City'}
              value={locCity}
              onChange={(e) => setLocCity(e.target.value)}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <select
              value={locType}
              onChange={(e) => setLocType(e.target.value as 'center' | 'bookshop')}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            >
              <option value="center">{isRtl ? 'سنتر دراسي' : 'Center'}</option>
              <option value="bookshop">{isRtl ? 'مكتبة / أكواد' : 'Bookshop'}</option>
            </select>
            <input
              type="text"
              placeholder={isRtl ? 'العنوان بالتفصيل' : 'Address'}
              value={locAddress}
              onChange={(e) => setLocAddress(e.target.value)}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <input
              type="text"
              placeholder={isRtl ? 'المواعيد' : 'Schedule'}
              value={locSchedule}
              onChange={(e) => setLocSchedule(e.target.value)}
              className="h-11 rounded-xl border px-3 text-sm font-semibold"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            />
            <button
              type="button"
              onClick={() => {
                if (!locName.trim() || !locCity.trim()) return;
                addLocation({
                  type: locType,
                  nameAr: locName,
                  nameEn: locName,
                  cityAr: locCity,
                  cityEn: locCity,
                  addressAr: locAddress,
                  addressEn: locAddress,
                  scheduleAr: locSchedule,
                  scheduleEn: locSchedule,
                  phone: '01063636663',
                });
                setLocName('');
                setLocCity('');
                setLocAddress('');
                setLocSchedule('');
                toast.success(isRtl ? 'تم إضافة المكان بنجاح!' : 'Location added!');
              }}
              className="lp-btn-primary h-11 text-sm"
            >
              {isRtl ? '+ إضافة مكان' : '+ Add Location'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="flex items-start justify-between gap-3 rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <div>
                  <p className="text-sm font-black">{loc.nameAr}</p>
                  <p className="text-xs font-bold" style={{ color: 'var(--lp-accent-ink)' }}>{loc.cityAr}</p>
                  <p className="mt-1 text-xs" style={{ color: 'var(--lp-ink-soft)' }}>{loc.scheduleAr}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteLocation(loc.id)}
                  className="p-2 rounded-full text-rose-500 hover:bg-rose-500/10"
                  aria-label="Delete location"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
