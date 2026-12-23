import React from 'react';
import { Award, Medal, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { t } from '../data/i18n';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppFab } from '../components/WhatsAppFab';

export const ResultsPage: React.FC = () => {
  const { lang, users } = useApp();
  const copy = t(lang);
  const isRtl = lang === 'ar';

  const topStudents = users
    .filter((u) => u.role === 'student' && u.status === 'active')
    .sort((a, b) => b.points - a.points);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--lp-bg)' }}>
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <div className="lp-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold"
              style={{ backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }}
            >
              <Trophy className="h-3.5 w-3.5" />
              {isRtl ? 'لوحة الشرف الرسمية' : 'Official Hall of Fame'}
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-black">{copy.results.title}</h1>
            <p className="mt-3 text-base" style={{ color: 'var(--lp-ink-soft)' }}>
              {copy.results.lead}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {copy.results.items.map((item, i) => (
              <div
                key={i}
                className={`rounded-[2rem] border p-7 flex flex-col justify-between ${
                  item.featured ? 'lp-deep-card text-white border-transparent shadow-2xl' : 'shadow-sm'
                }`}
                style={
                  item.featured
                    ? undefined
                    : { backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                      item.featured ? 'bg-[#46d9f8] text-[#15072b]' : ''
                    }`}
                    style={
                      item.featured
                        ? undefined
                        : { backgroundColor: 'var(--lp-accent-soft)', color: 'var(--lp-accent-ink)' }
                    }
                  >
                    <Award className="h-3.5 w-3.5" />
                    {item.badge}
                  </span>
                  <span dir="ltr" className="lp-num lp-mono text-sm font-black">{item.score}</span>
                </div>
                <div className="mt-8">
                  <h2 className={`text-2xl font-black ${item.featured ? 'text-white' : ''}`}>
                    {item.name}
                  </h2>
                  <p className={`mt-1 text-sm font-bold ${item.featured ? 'text-[#46d9f8]' : ''}`}>
                    {item.track}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Live platform top points */}
          <div
            className="mt-14 overflow-hidden rounded-[2rem] border shadow-md"
            style={{ backgroundColor: 'var(--lp-card)', borderColor: 'var(--lp-line)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b p-6" style={{ borderColor: 'var(--lp-line)' }}>
              <div>
                <h2 className="text-xl sm:text-2xl font-black">
                  {isRtl ? 'متصدري النقط على المنصة حاليًا' : 'Live Platform Points Leaders'}
                </h2>
                <p className="text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
                  {isRtl ? 'يتحدث تلقائيًا مع كل محاضرة وامتحان.' : 'Updated live with every quiz & lecture.'}
                </p>
              </div>
              <Link to="/register" className="lp-btn-primary px-5 py-2.5 text-sm">
                {isRtl ? 'انضم للأبطال' : 'Join the Heroes'}
              </Link>
            </div>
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
                  {topStudents.map((s, idx) => (
                    <tr key={s.id} className="hover:bg-[var(--lp-bg)]">
                      <td className="px-6 py-4 font-black lp-num">
                        {idx < 3 ? (
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#46d9f8]/25 text-[#6a00a8]">
                            <Medal className="h-4 w-4" />
                          </span>
                        ) : (
                          idx + 1
                        )}
                      </td>
                      <td className="px-6 py-4 font-extrabold">{s.firstName} {s.lastName}</td>
                      <td className="px-6 py-4" style={{ color: 'var(--lp-ink-soft)' }}>{s.grade}</td>
                      <td className="px-6 py-4" style={{ color: 'var(--lp-ink-soft)' }}>{s.governorate || '—'}</td>
                      <td className="px-6 py-4 font-black lp-num" style={{ color: 'var(--lp-accent-ink)' }}>
                        {s.points.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
};
