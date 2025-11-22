import { ArrowLeft, Save, Calendar, Camera, MapPin } from 'lucide-react';
import { useState } from 'react';

interface RecordVaccinationFormProps {
  onNavigate: (screen: string) => void;
}

export default function RecordVaccinationForm({ onNavigate }: RecordVaccinationFormProps) {
  const [formData, setFormData] = useState({
    vaccineName: 'MMR Vaccine',
    date: 'Nov 16, 2025',
    lotNumber: '',
    location: 'City Health Center',
    notes: ''
  });

  const handleSubmit = () => {
    // Show success and navigate back
    alert('Vaccination recorded successfully!');
    onNavigate('chw-dashboard');
  };

  return (
    <div className="h-full bg-[#F5F5F5] flex flex-col">
      {/* Top App Bar */}
      <div className="h-14 bg-[#667eea] flex items-center justify-between px-4 shadow-md">
        <button onClick={() => onNavigate('chw-dashboard')} className="p-1">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <span className="text-white">Record Vaccination</span>
        <button onClick={handleSubmit} className="p-1">
          <Save className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Patient Info Card */}
        <div className="bg-white m-4 rounded-lg shadow-sm p-4 flex items-center">
          <div className="w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center text-white flex-shrink-0">
            AU
          </div>
          <div className="ml-3">
            <h3 className="text-[#212121]">Aisha Uwera</h3>
            <p className="text-[#757575]">9 months old</p>
          </div>
        </div>

        {/* Form */}
        <div className="px-4 space-y-4">
          {/* Vaccine Name */}
          <div>
            <label className="block text-[#757575] mb-2">Vaccine Name</label>
            <input
              type="text"
              value={formData.vaccineName}
              readOnly
              className="w-full h-12 px-4 bg-gray-100 border border-gray-300 rounded-lg text-[#212121]"
            />
          </div>

          {/* Date Administered */}
          <div>
            <label className="block text-[#757575] mb-2">Date Administered</label>
            <div className="relative">
              <input
                type="text"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full h-12 px-4 pr-12 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
              />
              <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575]" />
            </div>
          </div>

          {/* Lot Number */}
          <div>
            <label className="block text-[#757575] mb-2">Lot Number</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter vaccine lot number"
                value={formData.lotNumber}
                onChange={(e) => setFormData({ ...formData, lotNumber: e.target.value })}
                className="w-full h-12 px-4 pr-12 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2">
                <Camera className="w-5 h-5 text-[#757575]" />
              </button>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-[#757575] mb-2">Location</label>
            <div className="relative">
              <select
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full h-12 px-4 pr-10 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none appearance-none"
              >
                <option>City Health Center</option>
                <option>District Hospital</option>
                <option>Community Clinic</option>
                <option>Private Clinic</option>
              </select>
              <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575] pointer-events-none" />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[#757575] mb-2">Notes (Optional)</label>
            <textarea
              placeholder="Any additional notes..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-[#212121] focus:border-[#667eea] outline-none resize-none"
            />
          </div>
        </div>

        <div className="h-24"></div>
      </div>

      {/* Bottom Buttons */}
      <div className="p-4 bg-white border-t border-gray-200 flex gap-3">
        <button
          onClick={() => onNavigate('chw-dashboard')}
          className="flex-1 h-12 border-2 border-gray-300 text-[#757575] rounded-lg hover:bg-gray-50 transition-colors"
        >
          CANCEL
        </button>
        <button
          onClick={handleSubmit}
          className="flex-1 h-12 bg-[#667eea] text-white rounded-lg hover:bg-[#5563d1] transition-colors"
        >
          RECORD VACCINATION
        </button>
      </div>
    </div>
  );
}
