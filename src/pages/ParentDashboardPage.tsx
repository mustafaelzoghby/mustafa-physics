import React from 'react';
import { Award, BookOpen, CalendarCheck, CheckCircle2, ClipboardCheck, MessageCircle } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { useApp } from '../context/AppContext';
import { BRAND } from '../data/i18n';
import { DashboardLayout } from '../components/DashboardLayout';

export const ParentDashboardPage: React.FC = () => {
  const { lang, currentUser, users, courses, attempts, assessments, attendance } = useApp();
  const isRtl = lang === 'ar';

  const student =
    users.find((u) => u.id === currentUser?.linkedStudentId) ??
    users.find((u) => u.role === 'student' && u.status === 'active');

  const studentAttempts = attempts.filter((a) => a.userId === student?.id);
  const studentAttendance = attendance.filter((a) => a.userId === student?.id);
  const enrolledCourses = courses.filter((c) => student?.enrolledCourseIds.includes(c.id));

  const chartData = studentAttempts.map((at, i) => {
    const a = assessments.find((x) => x.id === at.assessmentId);
    const shortTitle = isRtl
      ? a?.id === 'a-ohm' ? 'قانون أوم' : a?.id === 'a-waves' ? 'الموجات' : a?.titleAr.slice(0, 12) ?? 'امتحان'
      : a?.id === 'a-ohm' ? "Ohm's Law" : a?.id === 'a-waves' ? 'Waves' : a?.titleEn.slice(0, 12) ?? 'Quiz';
    return {
      name: `${shortTitle} #${studentAttempts.length - i}`,
      score: at.percentage,
    };
  });

  const avgScore = studentAttempts.length
    ? Math.round(studentAttempts.reduce((sum, x) => sum + x.percentage, 0) / studentAttempts.length)
    : 0;

  return (
    <DashboardLayout
      title={isRtl ? 'بوابة متابعة ولي الأمر' : 'Parent Monitoring Portal'}
      subtitle={
        student
          ? `${isRtl ? 'تقرير الطالب:' : 'Student Report:'} ${student.firstName} ${student.lastName} — ${student.grade}`
          : ''
      }
    >
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <div
          className="rounded-3xl border p-5"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'متوسط درجات الامتحانات' : 'Average Quiz Score'}
          </p>
          <p className="mt-2 lp-num text-3xl font-black" style={{ color: 'var(--lp-accent-ink)' }}>
            {avgScore}%
          </p>
        </div>

        <div
          className="rounded-3xl border p-5"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'الكورسات المشترك فيها' : 'Enrolled Courses'}
          </p>
          <p className="mt-2 lp-num text-3xl font-black text-[#0b7285]">
            {enrolledCourses.length}
          </p>
        </div>

        <div
          className="rounded-3xl border p-5"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'مجموع النقط' : 'Total Points'}
          </p>
          <p className="mt-2 lp-num text-3xl font-black text-emerald-600">
            {(student?.points ?? 0).toLocaleString()}
          </p>
        </div>

        <div
          className="rounded-3xl border p-5"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl ? 'سجل الحضور' : 'Attendance Records'}
          </p>
          <p className="mt-2 lp-num text-3xl font-black">{studentAttendance.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Quiz Scores Chart */}
        <div
          className="lg:col-span-7 rounded-[2rem] border p-6"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <h2 className="flex items-center gap-2 text-lg font-black mb-4">
            <ClipboardCheck className="h-5 w-5" style={{ color: 'var(--lp-accent-ink)' }} />
            {isRtl ? 'مستوى الطالب في الامتحانات (%)' : 'Quiz Performance (%)'}
          </h2>
          {chartData.length === 0 ? (
            <p className="py-12 text-center text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
              {isRtl ? 'لم يقم الطالب بحل امتحانات بعد.' : 'No quiz attempts yet.'}
            </p>
          ) : (
            <div className="h-64 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#6a00a8" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Attendance Log */}
        <div
          className="lg:col-span-5 rounded-[2rem] border p-6"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <h2 className="flex items-center gap-2 text-lg font-black mb-4">
            <CalendarCheck className="h-5 w-5" style={{ color: 'var(--lp-accent-ink)' }} />
            {isRtl ? 'سجل الحضور والمتابعة' : 'Attendance Log'}
          </h2>
          <div className="space-y-3">
            {studentAttendance.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-xs"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              >
                <div>
                  <p className="font-extrabold">{rec.titleAr}</p>
                  <p style={{ color: 'var(--lp-ink-soft)' }}>{rec.date}</p>
                </div>
                <span
                  className="rounded-full px-2.5 py-1 font-extrabold"
                  style={{
                    backgroundColor:
                      rec.status === 'present'
                        ? 'rgba(31,157,107,0.14)'
                        : rec.status === 'late'
                        ? 'rgba(194,122,0,0.15)'
                        : 'rgba(242,81,58,0.14)',
                    color:
                      rec.status === 'present'
                        ? 'var(--lp-success)'
                        : rec.status === 'late'
                        ? 'var(--lp-amber)'
                        : '#f2513a',
                  }}
                >
                  {rec.status === 'present'
                    ? isRtl ? 'حاضر' : 'Present'
                    : rec.status === 'late'
                    ? isRtl ? 'متأخر' : 'Late'
                    : isRtl ? 'غائب' : 'Absent'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enrolled Courses + WhatsApp Teacher CTA */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          className="lg:col-span-8 rounded-[2rem] border p-6"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <h2 className="flex items-center gap-2 text-lg font-black mb-4">
            <BookOpen className="h-5 w-5" style={{ color: 'var(--lp-accent-ink)' }} />
            {isRtl ? 'الكورسات المشترك فيها الطالب' : 'Subscribed Courses'}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {enrolledCourses.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                <div>
                  <p className="text-sm font-extrabold">{isRtl ? c.subtitleAr : c.subtitleEn}</p>
                  <p className="text-xs" style={{ color: 'var(--lp-ink-soft)' }}>
                    {isRtl ? c.titleAr : c.titleEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 lp-deep-card rounded-[2rem] p-6 text-white flex flex-col justify-between">
          <div>
            <Award className="h-8 w-8 text-[#46d9f8]" />
            <h3 className="mt-3 text-lg font-black text-white">
              {isRtl ? 'تواصل مباشر مع المستر' : 'Direct Teacher Contact'}
            </h3>
            <p className="mt-1.5 text-xs text-white/80">
              {isRtl
                ? 'لو عندك أي استفسار بخصوص مستوى ابنك أو مواعيد المجموعات، راسلنا على واتساب فورًا.'
                : 'Have any question about your child’s progress? Reach out on WhatsApp.'}
            </p>
          </div>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#46d9f8] px-5 text-sm font-extrabold text-[#15072b]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{isRtl ? 'تواصل عبر واتساب' : 'Message on WhatsApp'}</span>
          </a>
        </div>
      </div>
    </DashboardLayout>
  );
};
