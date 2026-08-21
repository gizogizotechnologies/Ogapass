import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastContainer } from './components/common/Toast';
import { AppLayout } from './components/layout/AppLayout';

// Public Landing & Auth Pages
import { LandingPage } from './pages/LandingPage';
import { ChooseRolePage } from './pages/ChooseRolePage';
import { ApprenticeSignupPage } from './pages/ApprenticeSignupPage';
import { MasterSignupPage } from './pages/MasterSignupPage';
import { LoginPage } from './pages/LoginPage';

// Apprentice App Pages
import { ApprenticeDashboard } from './pages/apprentice/ApprenticeDashboard';
import { FindMasterPage } from './pages/apprentice/FindMasterPage';
import { MasterDetailPage } from './pages/apprentice/MasterDetailPage';
import { SkillPassportPage } from './pages/apprentice/SkillPassportPage';
import { ApprenticeWorkHistoryPage } from './pages/apprentice/ApprenticeWorkHistoryPage';
import { ApprenticeMessagesPage } from './pages/apprentice/ApprenticeMessagesPage';

// Master Workshop App Pages
import { MasterDashboard } from './pages/master/MasterDashboard';
import { MasterApprenticesPage } from './pages/master/MasterApprenticesPage';
import { RecordWorkWizardPage } from './pages/master/RecordWorkWizardPage';
import { MasterProfilePage } from './pages/master/MasterProfilePage';

// Public Employer Verification
import { EmployerVerificationPage } from './pages/verify/EmployerVerificationPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen w-full bg-slate-950 flex flex-col font-sans overflow-x-hidden antialiased">
          {/* Toast Notification Container */}
          <ToastContainer />

          {/* Core App Viewport */}
          <div className="flex-1 w-full flex flex-col overflow-x-hidden">
            <Routes>
              {/* Public Landing Page */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/choose-role" element={<ChooseRolePage />} />
              <Route path="/signup" element={<ApprenticeSignupPage />} />
              <Route path="/master-signup" element={<MasterSignupPage />} />
              <Route path="/login" element={<LoginPage />} />

              {/* Apprentice Portal */}
              <Route 
                path="/apprentice/dashboard" 
                element={
                  <AppLayout title="Apprentice Dashboard" subtitle="Track skills, streak & daily progress">
                    <ApprenticeDashboard />
                  </AppLayout>
                } 
              />
              <Route 
                path="/apprentice/find-master" 
                element={
                  <AppLayout title="Connect with a Master" subtitle="Discover verified master artisans near you">
                    <FindMasterPage />
                  </AppLayout>
                } 
              />
              <Route 
                path="/apprentice/master/:masterId" 
                element={
                  <AppLayout title="Master Profile" subtitle="Workshop details and apprenticeships">
                    <MasterDetailPage />
                  </AppLayout>
                } 
              />
              <Route 
                path="/apprentice/passport" 
                element={
                  <AppLayout title="Digital Skill Passport" subtitle="Official verified credentials & competency ledger">
                    <SkillPassportPage />
                  </AppLayout>
                } 
              />
              <Route 
                path="/apprentice/history" 
                element={
                  <AppLayout title="Work Records & Confirmations" subtitle="Review master submissions and two-party verifications">
                    <ApprenticeWorkHistoryPage />
                  </AppLayout>
                } 
              />
              <Route 
                path="/apprentice/messages" 
                element={
                  <AppLayout title="Messages & Notifications" subtitle="Real-time alerts on work submissions and connections">
                    <ApprenticeMessagesPage />
                  </AppLayout>
                } 
              />

              {/* Master Portal */}
              <Route 
                path="/master/dashboard" 
                element={
                  <AppLayout title="Master Dashboard" subtitle="Manage workshop, verify skills, and track earnings">
                    <MasterDashboard />
                  </AppLayout>
                } 
              />
              <Route 
                path="/master/apprentices" 
                element={
                  <AppLayout title="My Apprentices" subtitle="Workshop learners and connection requests">
                    <MasterApprenticesPage />
                  </AppLayout>
                } 
              />
              <Route 
                path="/master/record-work" 
                element={
                  <AppLayout title="5-Step Work Recording" subtitle="Document practical tasks and assess apprentice competencies">
                    <RecordWorkWizardPage />
                  </AppLayout>
                } 
              />
              <Route 
                path="/master/profile" 
                element={
                  <AppLayout title="Master Workshop Profile" subtitle="Workshop credentials, specialties and location">
                    <MasterProfilePage />
                  </AppLayout>
                } 
              />

              {/* Public & Employer Verification */}
              <Route 
                path="/verify/:passportId" 
                element={
                  <AppLayout title="Employer Verification" subtitle="Tamper-proof real-time credential validation">
                    <EmployerVerificationPage />
                  </AppLayout>
                } 
              />
              <Route 
                path="/verify" 
                element={
                  <AppLayout title="Employer Verification" subtitle="Scan QR code or search Passport ID">
                    <EmployerVerificationPage />
                  </AppLayout>
                } 
              />

              {/* Admin Console */}
              <Route 
                path="/admin" 
                element={
                  <AppLayout title="Platform Admin Console" subtitle="Audit logs, master approvals & disputes">
                    <AdminDashboardPage />
                  </AppLayout>
                } 
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
