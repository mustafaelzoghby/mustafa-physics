import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const NotFoundPage: React.FC = () => {
  const { lang } = useApp();
  const isRtl = lang === 'ar';

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--lp-bg)' }}>
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-20 text-center">
        <div className="max-w-md">
          <p className="lp-num text-7xl font-black" style={{ color: 'var(--lp-accent-ink)' }}>
            404
          </p>
          <h1 className="mt-3 text-3xl font-black">
            {isRtl ? 'الصفحة دي مش موجودة' : 'Page not found'}
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--lp-ink-soft)' }}>
            {isRtl
              ? 'الرابط اللي دخلت عليه مش صحيح أو اتنقل. ارجع للرئيسية أو تصفح الكورسات.'
              : 'The link you visited does not exist. Head home or browse our courses.'}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/courses" className="lp-btn-primary inline-flex h-11 items-center gap-2 px-6 text-sm">
              <BookOpen className="h-4 w-4" />
              <span>{isRtl ? 'الكورسات' : 'Courses'}</span>
            </Link>
            <Link to="/" className="lp-btn-ghost inline-flex h-11 items-center gap-2 px-6 text-sm">
              <Home className="h-4 w-4" />
              <span>{isRtl ? 'الرئيسية' : 'Home'}</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
