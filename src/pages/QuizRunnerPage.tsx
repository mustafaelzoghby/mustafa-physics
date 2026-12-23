import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import type { ExamAttempt } from '../types';
import { DashboardLayout } from '../components/DashboardLayout';

export const QuizRunnerPage: React.FC = () => {
  const { id } = useParams();
  const { lang, assessments, submitAssessment } = useApp();
  const isRtl = lang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const assessment = assessments.find((a) => a.id === id);

  const [answers, setAnswers] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(Date.now());
  const [result, setResult] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    if (!assessment) return;
    setAnswers(Array(assessment.questions.length).fill(-1));
    setSecondsLeft(assessment.durationMin * 60);
    setStartedAt(Date.now());
    setResult(null);
  }, [assessment?.id]);

  useEffect(() => {
    if (!assessment || result) return;
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [assessment, result, secondsLeft]);

  if (!assessment) {
    return (
      <DashboardLayout title={isRtl ? 'الامتحان غير موجود' : 'Quiz not found'}>
        <Link to="/assessments" className="lp-btn-primary inline-flex px-6 py-3 text-sm">
          {isRtl ? 'رجوع للامتحانات' : 'Back to quizzes'}
        </Link>
      </DashboardLayout>
    );
  }

  const handleSubmit = () => {
    const spent = Math.max(5, Math.round((Date.now() - startedAt) / 1000));
    const attempt = submitAssessment(assessment.id, answers, spent);
    setResult(attempt);
    toast.success(
      isRtl
        ? `تم تصحيح الامتحان! نتيجتك: ${attempt.score}/${attempt.total} (${attempt.percentage}%)`
        : `Graded! Score: ${attempt.score}/${attempt.total} (${attempt.percentage}%)`
    );
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <DashboardLayout
      title={isRtl ? assessment.titleAr : assessment.titleEn}
      subtitle={`${assessment.questions.length} ${isRtl ? 'أسئلة' : 'questions'} • +${assessment.pointsReward} ${isRtl ? 'نقطة' : 'pts'}`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/assessments"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
          style={{ color: 'var(--lp-accent-ink)' }}
        >
          <BackIcon className="h-4 w-4" />
          <span>{isRtl ? 'رجوع لكل الامتحانات' : 'Back to all quizzes'}</span>
        </Link>

        {!result && (
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-black lp-mono"
            style={{
              backgroundColor: secondsLeft < 60 ? 'rgba(242,81,58,0.12)' : 'var(--lp-card)',
              borderColor: secondsLeft < 60 ? '#f2513a' : 'var(--lp-line)',
              color: secondsLeft < 60 ? '#f2513a' : 'var(--lp-ink)',
            }}
          >
            <Clock className="h-4 w-4" />
            <span>
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>

      {/* Result Banner */}
      {result && (
        <div
          className="mb-6 rounded-[2rem] p-7 text-center text-white shadow-xl lp-deep-card"
        >
          <p className="text-sm font-bold text-[#46d9f8]">
            {result.passed
              ? isRtl ? 'مبروك! اجتزت الامتحان بنجاح 🎉' : 'Congratulations! You passed!'
              : isRtl ? 'محتاج مراجعة سريعة — حاول تاني!' : 'Needs a quick review — try again!'}
          </p>
          <p className="mt-2 lp-num text-5xl font-black">
            {result.percentage}%
          </p>
          <p className="mt-1 text-sm text-white/85">
            {result.score} / {result.total} {isRtl ? 'إجابات صحيحة' : 'correct answers'} • +
            {Math.round((result.percentage / 100) * assessment.pointsReward)} {isRtl ? 'نقطة' : 'pts'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setAnswers(Array(assessment.questions.length).fill(-1));
                setSecondsLeft(assessment.durationMin * 60);
                setStartedAt(Date.now());
                setResult(null);
              }}
              className="lp-btn-cyan inline-flex h-10 items-center gap-1.5 px-5 text-xs sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{isRtl ? 'إعادة الامتحان' : 'Retake Quiz'}</span>
            </button>
            <Link
              to="/leaderboard"
              className="inline-flex h-10 items-center rounded-full border border-white/30 bg-white/10 px-5 text-xs sm:text-sm font-bold text-white"
            >
              {isRtl ? 'شوف ترتيبك في الأبطال' : 'View Leaderboard'}
            </Link>
          </div>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-5">
        {assessment.questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          const isCorrect = result && picked === q.correctIndex;
          return (
            <div
              key={q.id}
              className="rounded-[1.75rem] border p-5 sm:p-6 shadow-sm"
              style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="rounded-full px-3 py-0.5 text-xs font-extrabold"
                  style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
                >
                  {isRtl ? `سؤال ${qIdx + 1}` : `Question ${qIdx + 1}`}
                </span>
                {q.formula && (
                  <span
                    className="rounded-full px-3 py-0.5 text-xs font-bold lp-mono"
                    style={{ backgroundColor: 'var(--lp-second-tint)', color: 'var(--lp-ink)' }}
                  >
                    {q.formula}
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-base sm:text-lg font-extrabold leading-relaxed">
                {isRtl ? q.textAr : q.textEn}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(isRtl ? q.optionsAr : q.optionsEn).map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  const showRight = result && optIdx === q.correctIndex;
                  const showWrong = result && selected && optIdx !== q.correctIndex;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={Boolean(result)}
                      onClick={() =>
                        setAnswers((prev) => prev.map((v, i) => (i === qIdx ? optIdx : v)))
                      }
                      className="flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-start text-sm font-bold transition-colors"
                      style={{
                        backgroundColor: showRight
                          ? 'rgba(31,157,107,0.14)'
                          : showWrong
                          ? 'rgba(242,81,58,0.12)'
                          : selected
                          ? 'var(--lp-accent-soft)'
                          : 'var(--lp-bg)',
                        borderColor: showRight
                          ? 'var(--lp-success)'
                          : showWrong
                          ? '#f2513a'
                          : selected
                          ? 'var(--lp-accent)'
                          : 'var(--lp-line)',
                        color: 'var(--lp-ink)',
                      }}
                    >
                      <span>{opt}</span>
                      {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
                      {showWrong && <XCircle className="h-4 w-4 shrink-0 text-rose-500" />}
                    </button>
                  );
                })}
              </div>

              {result && (
                <div
                  className="mt-4 rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold"
                  style={{
                    backgroundColor: isCorrect ? 'rgba(31,157,107,0.08)' : 'var(--lp-second-tint)',
                    borderColor: isCorrect ? 'rgba(31,157,107,0.3)' : 'var(--lp-line)',
                  }}
                >
                  <strong className="me-1.5">{isRtl ? 'التفسير:' : 'Explanation:'}</strong>
                  {isRtl ? q.explanationAr : q.explanationEn}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!result && (
        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="lp-btn-primary h-12 px-8 text-sm sm:text-base"
          >
            {isRtl ? 'تسليم الامتحان وتصحيحه فورًا' : 'Submit & Grade Now'}
          </button>
        </div>
      )}
    </DashboardLayout>
  );
};
