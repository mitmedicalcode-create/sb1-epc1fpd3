import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { RealtimeProvider } from './contexts/RealtimeContext';
import { PortalSelection } from './components/PortalSelection';
import { LoginForm } from './components/LoginForm';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { AdminDashboardEnhanced } from './components/AdminDashboardEnhanced';
import { StudentDashboardEnhanced } from './components/StudentDashboardEnhanced';
import { CourseCard } from './components/CourseCard';
import { LearningPathCard } from './components/LearningPathCard';
import { SkillsOverview } from './components/SkillsOverview';
import { CodePracticeLab } from './components/CodePracticeLab';
import { AILab } from './components/AILab';
import { BackendHub } from './components/BackendHub';
import { DeploymentHub } from './components/DeploymentHub';
import { Achievements } from './components/Achievements';
import { Community } from './components/Community';
import { Settings } from './components/Settings';
import { AdminPortal } from './components/AdminPortal';
import { courses, learningPaths } from './data/courses';

const AppContent: React.FC = () => {
  const { authState } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Show portal selection if not authenticated and no portal selected
  if (!authState.isAuthenticated && !authState.selectedPortal) {
    return <PortalSelection />;
  }

  // Show login form if portal selected but not authenticated
  if (!authState.isAuthenticated && authState.selectedPortal) {
    return <LoginForm />;
  }

  // Show appropriate portal based on user role
  if (authState.isAuthenticated && authState.user?.role === 'admin') {
    return <AdminPortal />;
  }

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSidebarOpen(false); // Close sidebar on mobile when tab changes
  };

  const handleEnrollCourse = (courseId: string) => {
    console.log('Enrolling in course:', courseId);
    // TODO: Implement course enrollment logic
  };

  const handleViewCourseDetails = (courseId: string) => {
    console.log('Viewing course details:', courseId);
    // TODO: Implement course details view
  };

  const handleStartLearningPath = (pathId: string) => {
    console.log('Starting learning path:', pathId);
    // TODO: Implement learning path start logic
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return authState.user?.role === 'admin' ? <AdminDashboardEnhanced /> : <StudentDashboardEnhanced />;
      
      case 'courses':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Master AI & Full-Stack Development
              </h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Comprehensive courses designed to take you from beginner to expert in AI, machine learning, 
                and modern full-stack development with hands-on projects.
              </p>
            </div>
            
            <SkillsOverview />
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onEnroll={handleEnrollCourse}
                    onViewDetails={handleViewCourseDetails}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'paths':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Structured Learning Paths
              </h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Follow curated learning paths designed by industry experts to master specific career tracks 
                in AI and full-stack development.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {learningPaths.map((path) => (
                <LearningPathCard
                  key={path.id}
                  path={path}
                  onStart={handleStartLearningPath}
                />
              ))}
            </div>
          </div>
        );
      
      case 'practice':
        return (
          <CodePracticeLab />
        );
      
      case 'ai-lab':
        return (
          <AILab />
        );
      
      case 'backend':
        return (
          <BackendHub />
        );
      
      case 'deployment':
        return (
          <DeploymentHub />
        );
      
      case 'achievements':
        return <Achievements />;
      
      case 'community':
        return <Community />;
      
      case 'settings':
        return <Settings />;
      
      case 'admin':
        return <AdminPortal />;
      
      default:
        return (
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Feature Coming Soon</h1>
            <p className="text-gray-600">This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={handleTabChange}
        isOpen={sidebarOpen}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenuToggle={handleMenuToggle} />
        
        <main className="flex-1 p-3 sm:p-4 lg:p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <RealtimeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </RealtimeProvider>
  );
}

export default App;