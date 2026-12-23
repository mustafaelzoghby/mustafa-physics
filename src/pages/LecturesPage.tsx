import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/DashboardLayout';

export const LecturesPage: React.FC = () => {
  const { lang, courses, currentUser } = useApp();
  const isRtl = lang === 'ar';

  const enrolledCourses = courses.filter(
    (c) => currentUser?.role === 'admin' || currentUser?.enrolledCourseIds.includes(c.id)
  );

  const allLessons = enrolledCourses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course, lesson }))
  );

  return (
    <DashboardLayout
      title={isRtl ? 'محاضراتي' : 'My Lectures'}
      subtitle={
        isRtl
          ? 'كل المحاضرات المفتوحة في حسابك وتقدمك فيها.'
          : 'All unlocked lectures and your completion progress.'
      }
    >
      {allLessons.length === 0 ? (
        <div
          className="rounded-[2rem] border p-12 text-center"
          style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
        >
          <p className="text-xl font-black">
            {isRtl ? 'لسه مشتركش في أي كورس!' : 'No enrolled courses yet!'}
          </p>
          <p className="mt-2 text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl
              ? 'اختار الكورس المناسب لسنتك واشترك من محفظتك لفتح المحاضرات فورًا.'
              : 'Pick a course for your grade and unlock all lectures instantly.'}
          </p>
          <Link to="/courses" className="lp-btn-primary mt-6 inline-flex px-6 py-3 text-sm">
            {isRtl ? 'تصفح الكورسات' : 'Browse Courses'}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {allLessons.map(({ course, lesson }) => {
            const done = currentUser?.completedLessonIds.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className="flex flex-col gap-4 rounded-[1.5rem] border p-5 sm:flex-row sm:items-center sm:justify-between shadow-sm"
                style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: done ? 'var(--lp-success)' : 'var(--lp-accent)' }}
                  >
                    {done ? <CheckCircle2 className="h-6 w-6" /> : <Play className="h-5 w-5 fill-current" />}
                  </span>
                  <div>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                    >
                      {isRtl ? course.subtitleAr : course.subtitleEn}
                    </span>
                    <h2 className="mt-1.5 text-base sm:text-lg font-black">
                      {isRtl ? lesson.titleAr : lesson.titleEn}
                    </h2>
                    <p className="mt-1 flex items-center gap-3 text-xs font-semibold" style={{ color: 'var(--lp-ink-soft)' }}>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {lesson.durationMin} {isRtl ? 'دقيقة' : 'min'}
                      </span>
                      <span className="lp-mono">{lesson.formula}</span>
                    </p>
                  </div>
                </div>

                <Link
                  to={`/lectures/${course.id}/${lesson.id}`}
                  className="lp-btn-primary inline-flex h-10 shrink-0 items-center justify-center gap-1.5 px-5 text-xs sm:text-sm"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{done ? (isRtl ? 'إعادة المشاهدة' : 'Rewatch') : (isRtl ? 'مشاهدة الآن' : 'Watch Now')}</span>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
};
