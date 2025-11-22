import { ArrowLeft, MoreVertical, Clock, CheckCircle, Calendar } from 'lucide-react';

interface NotificationsListProps {
  onNavigate: (screen: string) => void;
}

export default function NotificationsList({ onNavigate }: NotificationsListProps) {
  const notifications = [
    {
      id: 1,
      type: 'reminder',
      title: 'Vaccination Reminder',
      message: "Emma's Polio dose 2 is due in 4 days",
      time: '2 hours ago',
      read: false,
      icon: Clock,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      id: 2,
      type: 'success',
      title: 'Vaccination Recorded',
      message: 'BCG vaccine successfully recorded for Emma',
      time: '1 day ago',
      read: true,
      icon: CheckCircle,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      id: 3,
      type: 'appointment',
      title: 'Appointment Scheduled',
      message: 'Appointment confirmed for Nov 20, 2025',
      time: '3 days ago',
      read: true,
      icon: Calendar,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      id: 4,
      type: 'reminder',
      title: 'Vaccination Due',
      message: "Noah's annual checkup is coming up next month",
      time: '5 days ago',
      read: true,
      icon: Clock,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ];

  return (
    <div className="h-full bg-[#F5F5F5] flex flex-col">
      {/* Top App Bar */}
      <div className="h-14 bg-[#667eea] flex items-center justify-between px-4 shadow-md">
        <button onClick={() => onNavigate('parent-dashboard')} className="p-1">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <span className="text-white">Notifications</span>
        <button className="p-1">
          <MoreVertical className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Notifications List */}
        <div className="divide-y divide-gray-200">
          {notifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <div
                key={notification.id}
                className={`p-4 ${!notification.read ? 'bg-blue-50' : 'bg-white'} hover:bg-gray-50 transition-colors cursor-pointer`}
              >
                <div className="flex">
                  {/* Icon */}
                  <div className={`w-10 h-10 ${notification.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${notification.iconColor}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 ml-3">
                    <h3 className={`text-[#212121] mb-1 ${!notification.read ? 'font-semibold' : ''}`}>
                      {notification.title}
                    </h3>
                    <p className="text-[#757575] mb-1">{notification.message}</p>
                    <span className="text-[#9E9E9E]">{notification.time}</span>
                  </div>

                  {/* Unread indicator */}
                  {!notification.read && (
                    <div className="w-2 h-2 bg-[#667eea] rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
