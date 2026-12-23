import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Pause,
  Play,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/DashboardLayout';

export const LessonPlayerPage: React.FC = () => {
  const { courseId, lessonId } = useParams();
  const { lang, courses, currentUser, toggleLessonComplete, addLessonComment } = useApp();
  const isRtl = lang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const course = courses.find((c) => c.id === courseId);
  const lesson = course?.lessons.find((l) => l.id === lessonId);

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(18);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.5));
    }, 300);
    return () => clearInterval(timer);
  }, [playing]);

  if (!course || !lesson) {
    return (
      <DashboardLayout title={isRtl ? 'المحاضرة غير موجودة' : 'Lesson not found'}>
        <Link to="/lectures" className="lp-btn-primary inline-flex px-6 py-3 text-sm">
          {isRtl ? 'رجوع للمحاضرات' : 'Back to lectures'}
        </Link>
      </DashboardLayout>
    );
  }

  const completed = currentUser?.completedLessonIds.includes(lesson.id) ?? false;

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addLessonComment(course.id, lesson.id, commentText);
    setCommentText('');
    toast.success(isRtl ? 'تم إضافة سؤالك بنجاح!' : 'Comment posted!');
  };

  return (
    <DashboardLayout
      title={isRtl ? lesson.titleAr : lesson.titleEn}
      subtitle={isRtl ? course.subtitleAr : course.subtitleEn}
    >
      <Link
        to={`/courses/${course.id}`}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
        style={{ color: 'var(--lp-accent-ink)' }}
      >
        <BackIcon className="h-4 w-4" />
        <span>{isRtl ? 'رجوع لتفاصيل الكورس' : 'Back to course'}</span>
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Video & Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* Interactive Simulated Lecture Player */}
          <div className="overflow-hidden rounded-[2rem] bg-[#12041f] text-white shadow-2xl border border-white/10">
            <div className="relative aspect-video flex flex-col items-center justify-center p-6 overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                }}
              />
              {/* Animated watermark showing student protection */}
              <div className="pointer-events-none absolute top-4 end-4 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white/70 backdrop-blur-sm lp-mono">
                {currentUser ? `${currentUser.phone}` : 'MUSTAFA-PHYSICS'}
              </div>

              <div className="relative z-10 text-center max-w-lg">
                <span className="inline-flex rounded-full bg-[#46d9f8]/20 px-4 py-1 text-xs font-extrabold text-[#46d9f8] lp-mono">
                  {lesson.formula}
                </span>
                <h2 className="mt-4 text-xl sm:text-3xl font-black text-white">
                  {isRtl ? lesson.titleAr : lesson.titleEn}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-white/75">
                  {isRtl ? lesson.summaryAr : lesson.summaryEn}
                </p>

                <button
                  type="button"
                  onClick={() => setPlaying((v) => !v)}
                  className="mt-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#46d9f8] text-[#15072b] shadow-2xl transition-transform hover:scale-110"
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? <Pause className="h-7 w-7 fill-current" /> : <Play className="h-7 w-7 fill-current ms-1" />}
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="bg-black/40 px-5 py-3 flex items-center gap-4">
              <button type="button" onClick={() => setPlaying((v) => !v)} className="text-[#46d9f8]">
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <div
                className="flex-1 h-2 rounded-full bg-white/20 cursor-pointer overflow-hidden"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = ((e.clientX - rect.left) / rect.width) * 100;
                  setProgress(Math.max(0, Math.min(100, pct)));
                }}
              >
                <div className="h-full bg-[#46d9f8] transition-all" style={{ width: `${progress}%` }} />
              </div>
              <span className="lp-mono text-xs text-white/80">
                {Math.floor((progress / 100) * lesson.durationMin)}:00 / {lesson.durationMin}:00
              </span>
            </div>
          </div>

          {/* Actions Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                toggleLessonComplete(lesson.id);
                toast.success(
                  completed
                    ? isRtl ? 'تم إلغاء تحديد المحاضرة كمكتملة.' : 'Marked as incomplete.'
                    : isRtl ? 'عاش! كسبت +30 نقطة لإتمام المحاضرة.' : 'Lesson completed! (+30 pts)'
                );
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-extrabold text-white transition-colors"
              style={{ backgroundColor: completed ? 'var(--lp-success)' : 'var(--lp-accent)' }}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {completed
                  ? isRtl ? 'مكتملة (+30 نقطة)' : 'Completed (+30 pts)'
                  : isRtl ? 'علّم المحاضرة كمكتملة' : 'Mark as Complete'}
              </span>
            </button>

            {lesson.assessmentId && (
              <Link
                to={`/assessments/${lesson.assessmentId}`}
                className="lp-btn-ghost inline-flex h-11 items-center gap-2 px-5 text-sm"
              >
                <ClipboardCheck className="h-4 w-4" style={{ color: 'var(--lp-accent-ink)' }} />
                <span>{isRtl ? 'ابدأ امتحان المحاضرة' : 'Take Lesson Quiz'}</span>
              </Link>
            )}
          </div>

          {/* Key Takeaways & PDF Note */}
          <div
            className="rounded-[2rem] border p-6 space-y-4"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <h3 className="text-lg font-black">{isRtl ? 'أهم النقاط والقوانين' : 'Key Takeaways'}</h3>
            <ul className="space-y-2 text-sm">
              {(isRtl ? lesson.keyPointsAr : lesson.keyPointsEn).map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 font-medium">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#46d9f8]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div
              className="flex items-center justify-between gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5" style={{ color: 'var(--lp-accent-ink)' }} />
                <span className="text-xs sm:text-sm font-bold">{lesson.pdfNoteAr}</span>
              </div>
              <button
                type="button"
                onClick={() => toast.success(isRtl ? 'تم تحميل ملزمة المحاضرة بنجاح (نسخة تجريبية).' : 'PDF downloaded!')}
                className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-white"
                style={{ backgroundColor: 'var(--lp-ink)' }}
              >
                {isRtl ? 'تحميل PDF' : 'Download'}
              </button>
            </div>
          </div>

          {/* Q&A Comments */}
          <div
            className="rounded-[2rem] border p-6"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <h3 className="text-lg font-black">
              {isRtl ? 'أسئلة الطلاب على المحاضرة' : 'Student Q&A'} ({lesson.comments.length})
            </h3>
            <form onSubmit={handleComment} className="mt-4 flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder={isRtl ? 'اكتب سؤالك للمستر أو ملاحظة...' : 'Ask a question...'}
                className="h-11 flex-1 rounded-full border px-4 text-sm font-semibold outline-none focus:border-[var(--lp-accent)]"
                style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
              />
              <button type="submit" className="lp-btn-primary inline-flex h-11 items-center gap-1.5 px-5 text-xs">
                <Send className="h-4 w-4" />
                <span>{isRtl ? 'إرسال' : 'Post'}</span>
              </button>
            </form>
            <div className="mt-5 space-y-3">
              {lesson.comments.map((cm) => (
                <div
                  key={cm.id}
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold" style={{ color: cm.authorRole === 'admin' ? 'var(--lp-accent-ink)' : 'var(--lp-ink)' }}>
                      {cm.authorName}
                      {cm.authorRole === 'admin' && ' ✓'}
                    </span>
                    <span style={{ color: 'var(--lp-ink-soft)' }}>{cm.createdAt}</span>
                  </div>
                  <p className="mt-1.5 text-sm">{cm.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chapters Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div
            className="rounded-[2rem] border p-5"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <h3 className="text-base font-black">{isRtl ? 'فصول المحاضرة' : 'Lesson Chapters'}</h3>
            <div className="mt-4 space-y-2">
              {lesson.chapters.map((ch, idx) => (
                <button
                  key={ch.time}
                  type="button"
                  onClick={() => {
                    setProgress((idx / lesson.chapters.length) * 100);
                    setPlaying(true);
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start text-xs font-bold hover:border-[var(--lp-accent)]"
                  style={{ backgroundColor: 'var(--lp-bg)', borderColor: 'var(--lp-line)' }}
                >
                  <span>{isRtl ? ch.labelAr : ch.labelEn}</span>
                  <span className="lp-mono" style={{ color: 'var(--lp-accent-ink)' }}>
                    {ch.time}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
