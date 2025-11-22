import { ArrowLeft, Camera, Upload, Calendar } from 'lucide-react';
import { useState } from 'react';

interface RegisterChildFormProps {
  onNavigate: (screen: string) => void;
}

export default function RegisterChildForm({ onNavigate }: RegisterChildFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'male',
    guardianName: '',
    phoneNumber: '',
    email: '',
    address: ''
  });

  const handleSubmit = () => {
    alert('Child registered successfully!');
    onNavigate('parent-dashboard');
  };

  return (
    <div className="h-full bg-[#F5F5F5] flex flex-col">
      {/* Top App Bar */}
      <div className="h-14 bg-[#667eea] flex items-center justify-between px-4 shadow-md">
        <button onClick={() => onNavigate('parent-dashboard')} className="p-1">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <span className="text-white">Register Child</span>
        <span className="text-white/80">Step 1 of 2</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Form */}
        <div className="p-4 space-y-6">
          {/* Section: Child Information */}
          <div>
            <h2 className="text-[#212121] mb-4">Child Information</h2>

            {/* Profile Photo */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-[120px] h-[120px] bg-gray-200 rounded-full flex items-center justify-center mb-3">
                <Camera className="w-12 h-12 text-gray-400" />
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-[#667eea] flex items-center gap-2 hover:bg-gray-50">
                  <Camera className="w-4 h-4" />
                  Camera
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-[#667eea] flex items-center gap-2 hover:bg-gray-50">
                  <Upload className="w-4 h-4" />
                  Gallery
                </button>
              </div>
            </div>

            {/* First Name */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">
                First Name <span className="text-[#F44336]">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full h-12 px-4 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
              />
            </div>

            {/* Last Name */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">
                Last Name <span className="text-[#F44336]">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full h-12 px-4 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
              />
            </div>

            {/* Date of Birth */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">
                Date of Birth <span className="text-[#F44336]">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Select date of birth"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="w-full h-12 px-4 pr-12 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
                />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575]" />
              </div>
            </div>

            {/* Gender */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">
                Gender <span className="text-[#F44336]">*</span>
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={formData.gender === 'male'}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-5 h-5 text-[#667eea] focus:ring-[#667eea]"
                  />
                  <span className="ml-2 text-[#212121]">Male</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={formData.gender === 'female'}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-5 h-5 text-[#667eea] focus:ring-[#667eea]"
                  />
                  <span className="ml-2 text-[#212121]">Female</span>
                </label>
              </div>
            </div>
          </div>

          {/* Section: Guardian Information */}
          <div>
            <h2 className="text-[#212121] mb-4">Guardian Information</h2>

            {/* Guardian Name */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">
                Guardian Name <span className="text-[#F44336]">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter guardian name"
                value={formData.guardianName}
                onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                className="w-full h-12 px-4 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
              />
            </div>

            {/* Phone Number */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">
                Phone Number <span className="text-[#F44336]">*</span>
              </label>
              <div className="flex gap-2">
                <div className="w-16 h-12 bg-gray-100 border border-gray-300 rounded-lg flex items-center justify-center text-[#212121]">
                  +250
                </div>
                <input
                  type="tel"
                  placeholder="788 123 456"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className="flex-1 h-12 px-4 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">Email (Optional)</label>
              <input
                type="email"
                placeholder="guardian@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-12 px-4 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
              />
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="block text-[#757575] mb-2">
                Address <span className="text-[#F44336]">*</span>
              </label>
              <textarea
                placeholder="Enter home address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="p-4 bg-white border-t border-gray-200">
        <button
          onClick={handleSubmit}
          className="w-full h-12 bg-[#667eea] text-white rounded-lg hover:bg-[#5563d1] transition-colors"
        >
          CONTINUE
        </button>
      </div>
    </div>
  );
}
