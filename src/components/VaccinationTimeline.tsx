import { ArrowLeft, MoreVertical, Download, Calendar, MapPin } from 'lucide-react';

interface VaccinationTimelineProps {
  onNavigate: (screen: string) => void;
  child?: any;
}

export default function VaccinationTimeline({ onNavigate, child }: VaccinationTimelineProps) {
  const childData = child || {
    name: 'Emma Johnson',
    age: '6 months old',
    dob: 'May 15, 2025',
    initial: 'EJ',
    color: 'bg-pink-400'
  };

  const vaccinations = [
    {
      id: 1,
      name: 'BCG Vaccine',
      date: 'May 16, 2025',
      location: 'City Health Center',
      status: 'completed',
      color: 'bg-[#4caf50]'
    },
    {
      id: 2,
      name: 'Polio (OPV) - Dose 1',
      date: 'June 15, 2025',
      location: 'City Health Center',
      status: 'completed',
      color: 'bg-[#4caf50]'
    },
    {
      id: 3,
      name: 'Polio (OPV) - Dose 2',
      date: 'Nov 20, 2025 (in 3 days)',
      location: 'City Health Center',
      status: 'due',
      color: 'bg-[#F57C00]'
    },
    {
      id: 4,
      name: 'Measles Vaccine',
      date: 'Nov 15, 2026',
      location: 'To be scheduled',
      status: 'upcoming',
      color: 'bg-[#9E9E9E]'
    }
  ];

  return (
    <div className="h-full bg-[#F5F5F5] flex flex-col">
      {/* Top App Bar */}
      <div className="h-14 bg-[#667eea] flex items-center justify-between px-4 shadow-md">
        <button onClick={() => onNavigate('parent-dashboard')} className="p-1">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <span className="text-white">Emma's Vaccines</span>
        <button className="p-1">
          <MoreVertical className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-4">
        {/* Child Info Header */}
        <div className="bg-white p-6 text-center shadow-sm">
          <div className={`w-20 h-20 ${childData.color} rounded-full flex items-center justify-center text-white mx-auto mb-3`}>
            <span className="text-2xl">{childData.initial}</span>
          </div>
          <h2 className="text-[#212121] mb-1">{childData.name}</h2>
          <p className="text-[#757575]">
            Born: {childData.dob} • {childData.age}
          </p>
        </div>

        {/* Timeline */}
        <div className="px-4 mt-4">
          {vaccinations.map((vaccine, index) => (
            <div key={vaccine.id} className="flex">
              {/* Timeline Line */}
              <div className="flex flex-col items-center mr-4">
                <div className={`w-4 h-4 ${vaccine.color} rounded-full border-4 border-white shadow-md`}></div>
                {index < vaccinations.length - 1 && (
                  <div className="w-0.5 h-full bg-gray-300 my-1"></div>
                )}
              </div>

              {/* Card */}
              <div className="flex-1 bg-white rounded-lg shadow-sm p-4 mb-4">
                <h3 className="text-[#212121] mb-2">{vaccine.name}</h3>
                
                <div className="flex items-center gap-2 text-[#757575] mb-1">
                  <Calendar className="w-4 h-4" />
                  <span>{vaccine.date}</span>
                </div>
                
                <div className="flex items-center gap-2 text-[#757575] mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{vaccine.location}</span>
                </div>

                {/* Status Badge */}
                <div className="inline-block">
                  {vaccine.status === 'completed' && (
                    <span className="px-3 py-1 bg-[#4caf50]/10 text-[#4caf50] rounded-full">
                      ✓ COMPLETED
                    </span>
                  )}
                  {vaccine.status === 'due' && (
                    <span className="px-3 py-1 bg-[#F57C00]/10 text-[#F57C00] rounded-full">
                      ⏰ DUE SOON
                    </span>
                  )}
                  {vaccine.status === 'upcoming' && (
                    <span className="px-3 py-1 bg-[#9E9E9E]/10 text-[#9E9E9E] rounded-full">
                      📅 UPCOMING
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Button */}
      <div className="p-4 bg-white border-t border-gray-200">
        <button className="w-full h-12 bg-[#667eea] text-white rounded-lg flex items-center justify-center gap-2 hover:bg-[#5563d1] transition-colors">
          <Download className="w-5 h-5" />
          Download Vaccination Card
        </button>
      </div>
    </div>
  );
}
