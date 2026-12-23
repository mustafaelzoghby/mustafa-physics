import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, ClipboardCheck, Clock, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/DashboardLayout';

export const AssessmentsPage: React.FC = () => {
  const { lang, assessments, attempts, currentUser } = useApp();
  const isRtl = lang === 'ar';

  return (
    <DashboardLayout
      title={isRtl ? 'الامتحانات والواجبات' : 'Assessments & Quizzes'}
      subtitle={
        isRtl
          ? 'حل الامتحانات بوقت محدد وشوف درجتك وتفسير كل سؤال فورًا.'
          : 'Take timed quizzes and get instant scores with full explanations.'
      }
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {assessments.map((a) => {
          const userAttempts = attempts.filter(
            (at) => at.assessmentId === a.id && (!currentUser || at.userId === currentUser.id)
          );
          const best = userAttempts.reduce((m, x) => Math.max(m, x.percentage), 0);

          return (
            <div
              key={a.id}
              className="flex flex-col justify-between rounded-[2rem] border p-6 shadow-sm"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    {a.grade}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold lp-num"
                    style={{ backgroundColor: 'var(--lp-second-tint)', color: 'var(--lp-ink)' }}
                  >
                    <Award className="h-3.5 w-3.5 text-[#0b7285]" />
                    +{a.pointsReward} {isRtl ? 'نقطة' : 'pts'}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-black">{isRtl ? a.titleAr : a.titleEn}</h2>
                <div className="mt-2 flex flex-wrap gap-4 text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {a.durationMin} {isRtl ? 'دقائق' : 'min'}
                  </span>
                  <span>
                    {a.questions.length} {isRtl ? 'أسئلة' : 'questions'}
                  </span>
                  <span>
                    {isRtl ? 'النجاح من' : 'Pass'}: {a.passScore}%
                  </span>
                </div>

                {userAttempts.length > 0 && (
                  <div
                    className="mt-4 flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-extrabold"
                    style={{ backgroundColor: 'rgba(31,157,107,0.12)', color: 'var(--lp-success)' }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4" />
                      {isRtl ? `أعلى درجة (${userAttempts.length} محاولات)` : `Best score (${userAttempts.length} attempts)`}
                    </span>
                    <span className="lp-num text-sm">{best}%</span>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <Link
                  to={`/assessments/${a.id}`}
                  className="lp-btn-primary inline-flex h-11 w-full items-center justify-center gap-2 text-sm"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>
                    {userAttempts.length > 0
                      ? isRtl ? 'إعادة المحاولة' : 'Retake Quiz'
                      : isRtl ? 'ابدأ الامتحان الآن' : 'Start Quiz Now'}
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
};
