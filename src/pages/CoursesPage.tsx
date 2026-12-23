import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Play, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GRADES, t } from '../data/i18n';
import { DashboardLayout } from '../components/DashboardLayout';
import { CourseThumbnail } from '../components/CourseThumbnail';

export const CoursesPage: React.FC = () => {
  const { lang, courses, currentUser } = useApp();
  const copy = t(lang);
  const isRtl = lang === 'ar';

  const [grade, setGrade] = useState('all');
  const [query, setQuery] = useState('');
  const [onlyEnrolled, setOnlyEnrolled] = useState(false);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (grade !== 'all' && c.grade !== grade) return false;
      if (onlyEnrolled && !currentUser?.enrolledCourseIds.includes(c.id)) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          c.titleAr.toLowerCase().includes(q) ||
          c.titleEn.toLowerCase().includes(q) ||
          c.subtitleAr.toLowerCase().includes(q) ||
          c.subtitleEn.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [courses, grade, query, onlyEnrolled, currentUser]);

  return (
    <DashboardLayout
      title={isRtl ? 'الكورسات' : 'Courses'}
      subtitle={
        isRtl
          ? 'تصفح جميع كورسات الفيزياء واشترك من محفظتك فورًا.'
          : 'Browse all physics courses and subscribe instantly from your wallet.'
      }
    >
      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--lp-ink-soft)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isRtl ? 'ابحث عن كورس أو درس...' : 'Search courses or lessons...'}
              className="h-11 w-full rounded-full border ps-10 pe-4 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
            />
          </div>

          {currentUser && currentUser.role === 'student' && (
            <button
              type="button"
              onClick={() => setOnlyEnrolled((v) => !v)}
              className={`rounded-full border px-4 py-2 text-xs font-extrabold transition-colors ${
                onlyEnrolled ? 'text-white border-transparent' : ''
              }`}
              style={
                onlyEnrolled
                  ? { backgroundColor: 'var(--lp-success)' }
                  : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }
              }
            >
              {isRtl ? 'كورساتي المشترك فيها فقط' : 'Enrolled Only'} (
              {currentUser.enrolledCourseIds.length})
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setGrade('all')}
            className={`rounded-full border px-4 py-1.5 text-xs font-extrabold ${
              grade === 'all' ? 'text-white border-transparent' : ''
            }`}
            style={
              grade === 'all'
                ? { backgroundColor: 'var(--lp-accent)' }
                : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }
            }
          >
            {copy.courses.all} ({courses.length})
          </button>
          {GRADES.map((g) => (
            <button
              key={g.value}
              type="button"
              onClick={() => setGrade(g.value)}
              className={`rounded-full border px-4 py-1.5 text-xs font-extrabold ${
                grade === g.value ? 'text-white border-transparent' : ''
              }`}
              style={
                grade === g.value
                  ? { backgroundColor: 'var(--lp-accent)' }
                  : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }
              }
            >
              {isRtl ? g.value : g.en}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div
          className="rounded-3xl border p-12 text-center"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <p className="text-lg font-extrabold">
            {isRtl ? 'مفيش كورسات مطابقة للبحث.' : 'No matching courses found.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((course) => {
            const enrolled =
              currentUser?.enrolledCourseIds.includes(course.id) || currentUser?.role === 'admin';
            return (
              <div
                key={course.id}
                className="flex flex-col overflow-hidden rounded-[1.5rem] border shadow-sm transition-transform hover:-translate-y-1"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <CourseThumbnail course={course} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className="rounded-full px-2.5 py-1 font-bold"
                      style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                    >
                      {isRtl ? course.grade : course.gradeEn}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                      <Clock className="h-3.5 w-3.5" />
                      <span className="lp-num">{course.totalHours}</span> {isRtl ? 'ساعة' : 'hrs'}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-black">{isRtl ? course.titleAr : course.titleEn}</h2>
                  <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--lp-accent-ink)' }}>
                    {isRtl ? course.subtitleAr : course.subtitleEn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--lp-ink-soft)' }}>
                    {isRtl ? course.descriptionAr : course.descriptionEn}
                  </p>

                  <div className="my-4 border-t border-dashed" style={{ borderColor: 'var(--lp-line)' }} />

                  <div className="mt-auto flex items-center justify-between gap-3">
                    {enrolled ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                        {isRtl ? 'مشترك بالفعل' : 'Enrolled'}
                      </span>
                    ) : (
                      <p className="lp-num text-xl font-black">
                        {course.price}{' '}
                        <span className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                          {copy.courses.currency}
                        </span>
                      </p>
                    )}

                    <Link
                      to={`/courses/${course.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-white"
                      style={{ backgroundColor: enrolled ? 'var(--lp-success)' : 'var(--lp-accent)' }}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{enrolled ? copy.courses.openCourse : copy.courses.subscribe}</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
};
