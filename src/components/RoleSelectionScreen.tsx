import { Users, Stethoscope, BarChart3, ChevronRight } from 'lucide-react';

interface RoleSelectionScreenProps {
  onNavigate: (screen: string) => void;
}

export default function RoleSelectionScreen({ onNavigate }: RoleSelectionScreenProps) {
  const roles = [
    {
      id: 'parent',
      title: 'Parent/Guardian',
      description: "Track your child's vaccinations",
      icon: Users,
      screen: 'parent-dashboard'
    },
    {
      id: 'chw',
      title: 'Health Worker',
      description: 'Manage community immunizations',
      icon: Stethoscope,
      screen: 'chw-dashboard'
    },
    {
      id: 'officer',
      title: 'Health Officer',
      description: 'View reports and analytics',
      icon: BarChart3,
      screen: 'parent-dashboard' // Using parent dashboard as placeholder
    }
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Top Section */}
      <div className="pt-12 pb-8 px-4 text-center">
        <h1 className="text-[#212121] mb-2">Select Your Role</h1>
        <p className="text-[#757575]">Choose how you'll use ImmuniTrack</p>
      </div>

      {/* Middle Section - Role Cards */}
      <div className="flex-1 px-4 space-y-3">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <button
              key={role.id}
              onClick={() => onNavigate(role.screen)}
              className="w-full bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden active:scale-98"
            >
              <div className="flex items-center p-4 h-[120px]">
                {/* Icon */}
                <div className="w-12 h-12 bg-gradient-to-br from-[#667eea] to-[#5563d1] rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 ml-4 text-left">
                  <h3 className="text-[#212121] mb-1">{role.title}</h3>
                  <p className="text-[#757575]">{role.description}</p>
                </div>

                {/* Arrow */}
                <ChevronRight className="w-6 h-6 text-[#757575] flex-shrink-0" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom spacing */}
      <div className="h-8"></div>
    </div>
  );
}
