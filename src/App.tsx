import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppProvider, useApp } from './context/AppContext';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { ParentLoginPage } from './pages/ParentLoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { PendingPage } from './pages/PendingPage';
import { LocationsPage } from './pages/LocationsPage';
import { ResultsPage } from './pages/ResultsPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { LecturesPage } from './pages/LecturesPage';
import { LessonPlayerPage } from './pages/LessonPlayerPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { QuizRunnerPage } from './pages/QuizRunnerPage';
import { WalletPage } from './pages/WalletPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { PrizesPage } from './pages/PrizesPage';
import { ProfilePage } from './pages/ProfilePage';
import { ParentDashboardPage } from './pages/ParentDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';

const RequireAuth: React.FC<{ children: React.ReactNode; role?: 'parent' | 'admin' }> = ({
  children,
  role,
}) => {
  const { currentUser } = useApp();
  const location = useLocation();

  if (!currentUser) {
    const loginPath = role === 'parent' ? '/parent/login' : role === 'admin' ? '/login?role=admin' : `/login?next=${encodeURIComponent(location.pathname)}`;
    return <Navigate to={loginPath} replace />;
  }
  if (role === 'admin' && currentUser.role !== 'admin') {
    return <Navigate to="/courses" replace />;
  }
  if (role === 'parent' && currentUser.role !== 'parent' && currentUser.role !== 'admin') {
    return <Navigate to="/courses" replace />;
  }
  if (!role && currentUser.role === 'student' && currentUser.status === 'pending') {
    return <Navigate to="/pending" replace />;
  }
  return <>{children}</>;
};

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toaster position="top-center" richColors />
        <Routes>
          {/* Public Marketing & Info */}
          <Route path="/" element={<HomePage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/results" element={<ResultsPage />} />

          {/* Auth Flows */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/parent/login" element={<ParentLoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/pending" element={<PendingPage />} />

          {/* Publicly browsable Course Catalog & Details (checkout requires login) */}
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />

          {/* Student Portal */}
          <Route path="/lectures" element={<RequireAuth><LecturesPage /></RequireAuth>} />
          <Route path="/lectures/:courseId/:lessonId" element={<RequireAuth><LessonPlayerPage /></RequireAuth>} />
          <Route path="/assessments" element={<RequireAuth><AssessmentsPage /></RequireAuth>} />
          <Route path="/assessments/:id" element={<RequireAuth><QuizRunnerPage /></RequireAuth>} />
          <Route path="/wallet" element={<RequireAuth><WalletPage /></RequireAuth>} />
          <Route path="/leaderboard" element={<RequireAuth><LeaderboardPage /></RequireAuth>} />
          <Route path="/prizes" element={<RequireAuth><PrizesPage /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />

          {/* Parent & Admin Portals */}
          <Route path="/parent" element={<RequireAuth role="parent"><ParentDashboardPage /></RequireAuth>} />
          <Route path="/admin" element={<RequireAuth role="admin"><AdminDashboardPage /></RequireAuth>} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
