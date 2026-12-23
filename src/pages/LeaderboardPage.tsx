import React from 'react';
import { Award, Medal, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/DashboardLayout';

export const LeaderboardPage: React.FC = () => {
  const { lang, users, currentUser } = useApp();
  const isRtl = lang === 'ar';

  const ranked = users
    .filter((u) => u.role === 'student' && u.status === 'active')
    .sort((a, b) => b.points - a.points);

  const top3 = ranked.slice(0, 3);

  return (
    <DashboardLayout
      title={isRtl ? 'لوحة الأبطال والترتيب' : 'Leaderboard'}
      subtitle={
        isRtl
          ? 'كل محاضرة وامتحان بيزوّد نقطك ويطلعك للمركز الأول!'
          : 'Every lecture & quiz earns points and lifts your rank!'
      }
    >
      {/* Top 3 Podium */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {top3.map((s, idx) => (
          <div
            key={s.id}
            className={`rounded-[2rem] border p-6 text-center ${
              idx === 0 ? 'lp-deep-card text-white border-transparent shadow-2xl' : 'shadow-sm'
            }`}
            style={idx === 0 ? undefined : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <span
              className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${
                idx === 0 ? 'bg-[#46d9f8] text-[#15072b]' : ''
              }`}
              style={
                idx === 0
                  ? undefined
                  : { backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }
              }
            >
              {idx === 0 ? <Trophy className="h-6 w-6" /> : <Medal className="h-6 w-6" />}
            </span>
            <p className={`mt-3 text-xs font-extrabold ${idx === 0 ? 'text-[#46d9f8]' : ''}`}>
              {isRtl ? `المركز ${idx + 1}` : `Rank #${idx + 1}`}
            </p>
            <h2 className={`mt-1 text-xl font-black ${idx === 0 ? 'text-white' : ''}`}>
              {s.firstName} {s.lastName}
            </h2>
            <p className={`text-xs ${idx === 0 ? 'text-white/75' : ''}`} style={idx === 0 ? undefined : { color: 'var(--lp-ink-soft)' }}>
              {s.grade}
            </p>
            <p className="mt-4 lp-num text-3xl font-black">
              {s.points.toLocaleString()}{' '}
              <span className="text-xs font-bold opacity-80">{isRtl ? 'نقطة' : 'pts'}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Full Table */}
      <div
        className="overflow-hidden rounded-[2rem] border shadow-sm"
        style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead style={{ backgroundColor: 'var(--lp-bg-deep)', color: 'var(--lp-ink-soft)' }}>
              <tr>
                <th className="px-6 py-3.5 text-start font-extrabold">#</th>
                <th className="px-6 py-3.5 text-start font-extrabold">{isRtl ? 'الطالب' : 'Student'}</th>
                <th className="px-6 py-3.5 text-start font-extrabold">{isRtl ? 'الصف' : 'Grade'}</th>
                <th className="px-6 py-3.5 text-start font-extrabold">{isRtl ? 'المحافظة' : 'Governorate'}</th>
                <th className="px-6 py-3.5 text-start font-extrabold">{isRtl ? 'النقط' : 'Points'}</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--lp-line)' }}>
              {ranked.map((s, idx) => {
                const isMe = currentUser?.id === s.id;
                return (
                  <tr
                    key={s.id}
                    style={isMe ? { backgroundColor: 'var(--lp-accent-soft)' } : undefined}
                  >
                    <td className="px-6 py-4 font-black lp-num">{idx + 1}</td>
                    <td className="px-6 py-4 font-extrabold">
                      {s.firstName} {s.lastName}{' '}
                      {isMe && (
                        <span className="ms-1.5 rounded-full bg-[#6a00a8] px-2 py-0.5 text-[10px] font-bold text-white">
                          {isRtl ? 'أنت' : 'You'}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                      {s.grade}
                    </td>
                    <td className="px-6 py-4 text-xs font-bold" style={{ color: 'var(--lp-ink-soft)' }}>
                      {s.governorate || '—'}
                    </td>
                    <td className="px-6 py-4 lp-num font-black" style={{ color: 'var(--lp-accent-ink)' }}>
                      <span className="inline-flex items-center gap-1">
                        <Award className="h-4 w-4" />
                        {s.points.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};
