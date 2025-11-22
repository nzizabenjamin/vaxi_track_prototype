import { Menu, Search, Baby, AlertCircle, CheckCircle, Calendar, Plus, Home, Users, BarChart3, User } from 'lucide-react';

interface CHWDashboardProps {
  onNavigate: (screen: string) => void;
}

export default function CHWDashboard({ onNavigate }: CHWDashboardProps) {
  const stats = [
    {
      id: 1,
      icon: Baby,
      number: '156',
      label: 'Children Registered',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      id: 2,
      icon: AlertCircle,
      number: '12',
      label: 'Due This Week',
      color: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      id: 3,
      icon: CheckCircle,
      number: '87%',
      label: 'Coverage Rate',
      color: 'bg-green-100',
      iconColor: 'text-green-600',
      hasProgress: true
    },
    {
      id: 4,
      icon: Calendar,
      number: '5',
      label: "Today's Appointments",
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    }
  ];

  const patients = [
    {
      id: 1,
      name: 'Aisha Uwera',
      age: '9 months',
      vaccine: 'MMR Vaccine',
      initial: 'AU',
      color: 'bg-pink-400'
    },
    {
      id: 2,
      name: 'Jean Mbabazi',
      age: '2 years',
      vaccine: 'Polio Booster',
      initial: 'JM',
      color: 'bg-blue-400'
    },
    {
      id: 3,
      name: 'Grace Imena',
      age: '6 months',
      vaccine: 'DPT Vaccine',
      initial: 'GI',
      color: 'bg-green-400'
    }
  ];

  return (
    <div className="h-full bg-[#F5F5F5] flex flex-col">
      {/* Top App Bar */}
      <div className="h-14 bg-[#667eea] flex items-center justify-between px-4 shadow-md">
        <button className="p-1">
          <Menu className="w-6 h-6 text-white" />
        </button>
        <span className="text-white">CHW Dashboard</span>
        <button className="p-1">
          <Search className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 gap-3 p-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className={`${stat.color} rounded-lg p-4 shadow-sm`}
              >
                <Icon className={`w-8 h-8 ${stat.iconColor} mb-2`} />
                <div className="mb-1">{stat.number}</div>
                <div className="text-[#757575]">{stat.label}</div>
                {stat.hasProgress && (
                  <div className="mt-2 h-1.5 bg-white rounded-full overflow-hidden">
                    <div className="h-full bg-green-600 rounded-full" style={{ width: '87%' }}></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Section Title */}
        <div className="px-4 mb-3">
          <h2 className="text-[#212121]">Due Vaccinations Today</h2>
        </div>

        {/* Patient List */}
        <div className="px-4 space-y-2">
          {patients.map((patient) => (
            <div
              key={patient.id}
              className="bg-white rounded-lg shadow-sm p-4 flex items-center"
            >
              {/* Avatar */}
              <div className={`w-12 h-12 ${patient.color} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                {patient.initial}
              </div>

              {/* Info */}
              <div className="flex-1 ml-3">
                <h3 className="text-[#212121] mb-1">{patient.name}</h3>
                <p className="text-[#757575]">
                  {patient.age} • {patient.vaccine}
                </p>
              </div>

              {/* Record Button */}
              <button
                onClick={() => onNavigate('record-vaccination')}
                className="px-4 py-2 bg-[#667eea] text-white rounded-lg hover:bg-[#5563d1] transition-colors"
              >
                RECORD
              </button>
            </div>
          ))}
        </div>

        <div className="h-4"></div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => onNavigate('register-child')}
        className="absolute bottom-20 right-4 w-14 h-14 bg-[#667eea] rounded-full shadow-lg flex items-center justify-center hover:bg-[#5563d1] transition-colors active:scale-95"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>

      {/* Bottom Navigation */}
      <div className="h-14 bg-white border-t border-gray-200 flex items-center justify-around fixed bottom-0 w-full max-w-[360px]">
        <button className="flex flex-col items-center gap-1">
          <Home className="w-6 h-6 text-[#667eea]" />
          <span className="text-[#667eea]">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <Users className="w-6 h-6 text-[#757575]" />
          <span className="text-[#757575]">Patients</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <BarChart3 className="w-6 h-6 text-[#757575]" />
          <span className="text-[#757575]">Reports</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <User className="w-6 h-6 text-[#757575]" />
          <span className="text-[#757575]">Profile</span>
        </button>
      </div>
    </div>
  );
}
