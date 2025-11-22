import { Menu, Bell, Plus, Calendar, HelpCircle, Home, ClipboardList, FileText, User } from 'lucide-react';

interface ParentDashboardProps {
  onNavigate: (screen: string, data?: any) => void;
}

export default function ParentDashboard({ onNavigate }: ParentDashboardProps) {
  const children = [
    {
      id: 1,
      name: 'Emma Johnson',
      age: '6 months old',
      dob: 'May 15, 2025',
      nextDue: 'Polio (OPV) - Nov 20',
      status: 'due',
      initial: 'EJ',
      color: 'bg-pink-400'
    },
    {
      id: 2,
      name: 'Noah Johnson',
      age: '3 years old',
      dob: 'Jan 10, 2022',
      nextDue: null,
      status: 'complete',
      initial: 'NJ',
      color: 'bg-blue-400'
    }
  ];

  return (
    <div className="h-full bg-[#F5F5F5] flex flex-col">
      {/* Top App Bar */}
      <div className="h-14 bg-[#667eea] flex items-center justify-between px-4 shadow-md">
        <button className="p-1">
          <Menu className="w-6 h-6 text-white" />
        </button>
        <span className="text-white">My Children</span>
        <button className="p-1 relative" onClick={() => onNavigate('notifications')}>
          <Bell className="w-6 h-6 text-white" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-[#F44336] rounded-full"></span>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Header Card */}
        <div className="bg-white m-4 rounded-lg shadow-sm p-4">
          <h2 className="text-[#212121] mb-3">Hello, Sarah Johnson</h2>
          <div className="flex justify-around">
            <div className="text-center">
              <div className="text-[#667eea]">2</div>
              <div className="text-[#757575]">Children</div>
            </div>
            <div className="text-center">
              <div className="text-[#F57C00]">1</div>
              <div className="text-[#757575]">Due Soon</div>
            </div>
            <div className="text-center">
              <div className="text-[#4caf50]">89%</div>
              <div className="text-[#757575]">Complete</div>
            </div>
          </div>
        </div>

        {/* Children List */}
        <div className="px-4 space-y-2">
          {children.map((child) => (
            <div
              key={child.id}
              className="bg-white rounded-lg shadow-sm p-4"
            >
              <div className="flex items-center">
                {/* Avatar */}
                <div className={`w-14 h-14 ${child.color} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                  {child.initial}
                </div>

                {/* Info */}
                <div className="flex-1 ml-3">
                  <h3 className="text-[#212121] mb-1">{child.name}</h3>
                  <p className="text-[#757575] mb-1">{child.age}</p>
                  {child.status === 'due' ? (
                    <p className="text-[#F57C00]">{child.nextDue}</p>
                  ) : (
                    <p className="text-[#4caf50]">Up to date ✓</p>
                  )}
                </div>

                {/* View Button */}
                <button
                  onClick={() => onNavigate('vaccination-timeline', child)}
                  className="px-4 py-2 border-2 border-[#667eea] text-[#667eea] rounded-lg hover:bg-[#667eea] hover:text-white transition-colors"
                >
                  VIEW
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="p-4">
          <div className="flex justify-around">
            <button
              onClick={() => onNavigate('register-child')}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#667eea] rounded-full flex items-center justify-center">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <span className="text-[#212121]">Add Child</span>
            </button>
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-[#667eea] rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <span className="text-[#212121]">Calendar</span>
            </button>
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-[#667eea] rounded-full flex items-center justify-center">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-[#212121]">Get Help</span>
            </button>
          </div>
        </div>

        <div className="h-14"></div>
      </div>

      {/* Bottom Navigation */}
      <div className="h-14 bg-white border-t border-gray-200 flex items-center justify-around">
        <button className="flex flex-col items-center gap-1">
          <Home className="w-6 h-6 text-[#667eea]" />
          <span className="text-[#667eea]">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <Calendar className="w-6 h-6 text-[#757575]" />
          <span className="text-[#757575]">Schedule</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <FileText className="w-6 h-6 text-[#757575]" />
          <span className="text-[#757575]">Records</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <User className="w-6 h-6 text-[#757575]" />
          <span className="text-[#757575]">Profile</span>
        </button>
      </div>
    </div>
  );
}
