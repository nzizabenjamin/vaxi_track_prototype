import { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import RoleSelectionScreen from './components/RoleSelectionScreen';
import ParentDashboard from './components/ParentDashboard';
import VaccinationTimeline from './components/VaccinationTimeline';
import CHWDashboard from './components/CHWDashboard';
import RecordVaccinationForm from './components/RecordVaccinationForm';
import NotificationsList from './components/NotificationsList';
import RegisterChildForm from './components/RegisterChildForm';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('login');
  const [selectedChild, setSelectedChild] = useState<any>(null);

  const navigateTo = (screen: string, data?: any) => {
    setCurrentScreen(screen);
    if (data) {
      setSelectedChild(data);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4">
      {/* Mobile frame container */}
      <div className="relative w-full max-w-[360px] h-[640px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Status bar */}
        <div className="h-6 bg-[#667eea] flex items-center justify-between px-4">
          <span className="text-white text-xs">9:41</span>
          <div className="flex gap-1">
            <div className="w-4 h-3 bg-white/80 rounded-sm"></div>
          </div>
        </div>

        {/* Screen content */}
        <div className="h-[614px] overflow-hidden">
          {currentScreen === 'login' && <LoginScreen onNavigate={navigateTo} />}
          {currentScreen === 'role-selection' && <RoleSelectionScreen onNavigate={navigateTo} />}
          {currentScreen === 'parent-dashboard' && <ParentDashboard onNavigate={navigateTo} />}
          {currentScreen === 'vaccination-timeline' && <VaccinationTimeline onNavigate={navigateTo} child={selectedChild} />}
          {currentScreen === 'chw-dashboard' && <CHWDashboard onNavigate={navigateTo} />}
          {currentScreen === 'record-vaccination' && <RecordVaccinationForm onNavigate={navigateTo} />}
          {currentScreen === 'notifications' && <NotificationsList onNavigate={navigateTo} />}
          {currentScreen === 'register-child' && <RegisterChildForm onNavigate={navigateTo} />}
        </div>
      </div>

      {/* Screen selector for demo purposes */}
      <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
        <div className="mb-2 opacity-60">Quick Navigation:</div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => navigateTo('login')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">Login</button>
          <button onClick={() => navigateTo('role-selection')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">Roles</button>
          <button onClick={() => navigateTo('parent-dashboard')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">Parent</button>
          <button onClick={() => navigateTo('vaccination-timeline')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">Timeline</button>
          <button onClick={() => navigateTo('chw-dashboard')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">CHW</button>
          <button onClick={() => navigateTo('record-vaccination')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">Record</button>
          <button onClick={() => navigateTo('notifications')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">Notifs</button>
          <button onClick={() => navigateTo('register-child')} className="px-2 py-1 bg-[#667eea] text-white rounded text-xs">Register</button>
        </div>
      </div>
    </div>
  );
}
