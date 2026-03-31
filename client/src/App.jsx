import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { AppShell } from './components/AppShell';
import { MobileNavCapsule } from './components/MobileNavCapsule';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ToastContainer } from './components/ToastContainer';
import { Spinner } from './components/UI';
import './styles/globals.css';

const LandingPage = lazy(() => import('./pages/Landing'));
const LoginPage = lazy(() => import('./pages/Login'));
const SignupPage = lazy(() => import('./pages/Signup'));
const UploadPage = lazy(() => import('./pages/Upload'));
const DashboardPage = lazy(() => import('./pages/Dashboard'));
const JobsPage = lazy(() => import('./pages/Jobs'));
const JobDetailPage = lazy(() => import('./pages/JobDetail'));
const SkillGapPage = lazy(() => import('./pages/SkillGap'));
const ProfilePage = lazy(() => import('./pages/Profile'));

const PageContainer = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.22 }}
  >
    {children}
  </motion.div>
);

const AppSuspense = ({ children }) => (
  <Suspense
    fallback={
      <div className="flex min-h-[40vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    }
  >
    {children}
  </Suspense>
);

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<AppSuspense><LandingPage /></AppSuspense>} />
          <Route path="/login" element={<AppSuspense><LoginPage /></AppSuspense>} />
          <Route path="/signup" element={<AppSuspense><SignupPage /></AppSuspense>} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route
              path="dashboard"
              element={<PageContainer><AppSuspense><DashboardPage /></AppSuspense></PageContainer>}
            />
            <Route
              path="dashboard/:resumeId"
              element={<PageContainer><AppSuspense><DashboardPage /></AppSuspense></PageContainer>}
            />
            <Route
              path="upload"
              element={<PageContainer><AppSuspense><UploadPage /></AppSuspense></PageContainer>}
            />
            <Route path="history" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="jobs"
              element={<PageContainer><AppSuspense><JobsPage /></AppSuspense></PageContainer>}
            />
            <Route
              path="jobs/:id"
              element={<PageContainer><AppSuspense><JobDetailPage /></AppSuspense></PageContainer>}
            />
            <Route
              path="skill-gap"
              element={<PageContainer><AppSuspense><SkillGapPage /></AppSuspense></PageContainer>}
            />
            <Route
              path="profile"
              element={<PageContainer><AppSuspense><ProfilePage /></AppSuspense></PageContainer>}
            />
            <Route path="settings" element={<Navigate to="/dashboard" replace />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
      <MobileNavCapsule />
      <ToastContainer />
    </>
  );
}

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <AppProvider>
            <AppRoutes />
          </AppProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
