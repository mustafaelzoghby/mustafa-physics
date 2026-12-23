import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
  Play,
  Wallet,
} from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/DashboardLayout';
import { CourseThumbnail } from '../components/CourseThumbnail';

export const CourseDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang, courses, currentUser, enrollCourse } = useApp();
  const isRtl = lang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <DashboardLayout title={isRtl ? 'الكورس غير موجود' : 'Course not found'}>
        <Link to="/courses" className="lp-btn-primary inline-flex px-6 py-3 text-sm">
          {isRtl ? 'رجوع للكورسات' : 'Back to courses'}
        </Link>
      </DashboardLayout>
    );
  }

  const enrolled =
    currentUser?.enrolledCourseIds.includes(course.id) || currentUser?.role === 'admin';

  const handleEnroll = () => {
    if (!currentUser) {
      navigate(`/login?next=${encodeURIComponent(`/courses/${course.id}`)}`);
      return;
    }
    const res = enrollCourse(course.id);
    if (!res.ok) {
      toast.error(res.error || 'Error');
      return;
    }
    toast.success(
      isRtl
        ? `مبروك! تم الاشتراك في "${course.subtitleAr}" بنجاح وفتح جميع المحاضرات (+80 نقطة).`
        : `Subscribed to "${course.subtitleEn}"! (+80 pts)`
    );
  };

  return (
    <DashboardLayout
      title={isRtl ? course.titleAr : course.titleEn}
      subtitle={isRtl ? course.subtitleAr : course.subtitleEn}
    >
      <Link
        to="/courses"
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
        style={{ color: 'var(--lp-accent-ink)' }}
      >
        <BackIcon className="h-4 w-4" />
        <span>{isRtl ? 'العودة إلى كل الكورسات' : 'Back to all courses'}</span>
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main info */}
        <div className="lg:col-span-8 space-y-6">
          <div
            className="overflow-hidden rounded-[2rem] border shadow-md"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <CourseThumbnail course={course} />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-xs font-extrabold"
                  style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                >
                  {isRtl ? course.grade : course.gradeEn}
                </span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-bold lp-mono"
                  style={{ backgroundColor: 'var(--lp-second-tint)', color: 'var(--lp-ink)' }}
                >
                  {course.formula}
                </span>
              </div>

              <h1 className="mt-4 text-2xl sm:text-3xl font-black">
                {isRtl ? course.subtitleAr : course.subtitleEn}
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--lp-ink-soft)' }}>
                {isRtl ? course.descriptionAr : course.descriptionEn}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(isRtl ? course.featuresAr : course.featuresEn).map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-bold"
                    style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-500" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lessons List */}
          <div
            className="rounded-[2rem] border p-6 sm:p-7"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <h2 className="text-xl font-black">
              {isRtl ? 'محتوى الكورس والمحاضرات' : 'Course Lectures'} ({course.lessons.length})
            </h2>
            <div className="mt-4 space-y-3">
              {course.lessons.map((lesson, idx) => {
                const completed = currentUser?.completedLessonIds.includes(lesson.id);
                return (
                  <div
                    key={lesson.id}
                    className="flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between"
                    style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white"
                        style={{
                          backgroundColor: completed
                            ? 'var(--lp-success)'
                            : enrolled
                            ? 'var(--lp-accent)'
                            : 'var(--lp-ink-3)',
                        }}
                      >
                        {enrolled ? (completed ? <CheckCircle2 className="h-5 w-5" /> : idx + 1) : <Lock className="h-4 w-4" />}
                      </span>
                      <div>
                        <h3 className="text-sm sm:text-base font-extrabold">
                          {isRtl ? lesson.titleAr : lesson.titleEn}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-3 text-xs font-semibold" style={{ color: 'var(--lp-ink-soft)' }}>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {lesson.durationMin} {isRtl ? 'دقيقة' : 'min'}
                          </span>
                          <span className="lp-mono">{lesson.formula}</span>
                        </p>
                      </div>
                    </div>

                    {enrolled ? (
                      <div className="flex items-center gap-2 shrink-0">
                        {lesson.assessmentId && (
                          <Link
                            to={`/assessments/${lesson.assessmentId}`}
                            className="lp-btn-ghost inline-flex items-center gap-1 px-3.5 py-2 text-xs"
                          >
                            <ClipboardCheck className="h-3.5 w-3.5" />
                            <span>{isRtl ? 'الامتحان' : 'Quiz'}</span>
                          </Link>
                        )}
                        <Link
                          to={`/lectures/${course.id}/${lesson.id}`}
                          className="lp-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>{isRtl ? 'مشاهدة' : 'Watch'}</span>
                        </Link>
                      </div>
                    ) : (
                      <span className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                        {isRtl ? 'مغلق — اشترك لفتحه' : 'Locked'}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Subscribe Card */}
        <div className="lg:col-span-4">
          <div
            className="lg:sticky lg:top-24 rounded-[2rem] border p-6 shadow-xl"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <p className="text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
              {isRtl ? 'سعر الكورس الكامل' : 'Full Course Price'}
            </p>
            <p className="mt-1 lp-num text-4xl font-black" style={{ color: 'var(--lp-ink)' }}>
              {course.price}{' '}
              <span className="text-base font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                {isRtl ? 'ج.م' : 'EGP'}
              </span>
            </p>

            {currentUser && currentUser.role === 'student' && !enrolled && (
              <div
                className="mt-4 flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold"
                style={{ backgroundColor: 'var(--lp-bg)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="h-4 w-4" style={{ color: 'var(--lp-accent-ink)' }} />
                  {isRtl ? 'رصيد محفظتك' : 'Wallet balance'}
                </span>
                <span className="lp-num font-black">{currentUser.walletBalance} {isRtl ? 'ج.م' : 'EGP'}</span>
              </div>
            )}

            <div className="mt-5 space-y-2.5">
              {enrolled ? (
                <Link
                  to={`/lectures/${course.id}/${course.lessons[0]?.id}`}
                  className="lp-btn-primary flex h-12 w-full items-center justify-center gap-2 text-sm"
                  style={{ backgroundColor: 'var(--lp-success)' }}
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{isRtl ? 'ابدأ المشاهدة الآن' : 'Start Watching Now'}</span>
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleEnroll}
                    className="lp-btn-primary h-12 w-full text-sm sm:text-base"
                  >
                    {currentUser
                      ? isRtl ? 'اشترك من محفظتك الآن' : 'Subscribe with Wallet'
                      : isRtl ? 'سجّل دخولك للاشتراك' : 'Sign In to Subscribe'}
                  </button>
                  {currentUser && currentUser.walletBalance < course.price && (
                    <Link
                      to="/wallet"
                      className="lp-btn-ghost flex h-11 w-full items-center justify-center gap-2 text-xs"
                    >
                      <Wallet className="h-4 w-4" />
                      <span>{isRtl ? 'اشحن محفظتك أولًا' : 'Top Up Wallet First'}</span>
                    </Link>
                  )}
                </>
              )}
            </div>

            <div className="mt-6 space-y-2 border-t pt-4 text-xs font-semibold" style={{ borderColor: 'var(--lp-line)', color: 'var(--lp-ink-soft)' }}>
              <p>✓ {isRtl ? 'وصول مفتوح طوال العام الدراسي' : 'Full academic year access'}</p>
              <p>✓ {isRtl ? 'تصحيح فوري للامتحانات والواجبات' : 'Instant auto-graded quizzes'}</p>
              <p>✓ {isRtl ? 'مذكرات PDF قابلة للطباعة' : 'Printable PDF summaries'}</p>
              <p>✓ {isRtl ? '+80 نقطة هدية فور الاشتراك' : '+80 bonus leaderboard points'}</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
