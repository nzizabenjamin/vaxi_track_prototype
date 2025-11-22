import { useState } from 'react';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  onNavigate: (screen: string) => void;
}

export default function LoginScreen({ onNavigate }: LoginScreenProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    onNavigate('role-selection');
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Top Section - 30% */}
      <div className="flex-[3] flex flex-col items-center justify-center">
        {/* App Logo */}
        <div className="w-24 h-24 bg-gradient-to-br from-[#667eea] to-[#5563d1] rounded-3xl flex items-center justify-center mb-4 shadow-lg">
          <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        
        {/* App Name */}
        <h1 className="text-[#212121] mb-2">ImmuniTrack</h1>
        
        {/* Tagline */}
        <p className="text-[#757575]">Track Vaccinations, Protect Lives</p>
      </div>

      {/* Middle Section - 50% */}
      <div className="flex-[5] px-4">
        {/* Username Input */}
        <div className="mb-4">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575]" />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-12 pl-11 pr-4 border-b-2 border-[#E0E0E0] focus:border-[#667eea] outline-none transition-colors bg-transparent"
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="mb-2">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575]" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 pl-11 pr-11 border-b-2 border-[#E0E0E0] focus:border-[#667eea] outline-none transition-colors bg-transparent"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-[#757575]" />
              ) : (
                <Eye className="w-5 h-5 text-[#757575]" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-6">
          <button className="text-[#667eea]">Forgot Password?</button>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full h-12 bg-[#667eea] text-white rounded-lg hover:bg-[#5563d1] transition-colors active:scale-98 shadow-md"
        >
          LOGIN
        </button>
      </div>

      {/* Bottom Section - 20% */}
      <div className="flex-[2] flex flex-col items-center justify-center px-4 pb-4">
        {/* Register Link */}
        <p className="text-[#757575] mb-3">
          Don't have an account?{' '}
          <button className="text-[#667eea]">Register</button>
        </p>

        {/* Language Selector */}
        <div className="flex gap-2 text-[#757575]">
          <button className="text-[#667eea]">English</button>
          <span>|</span>
          <button className="hover:text-[#667eea]">Kinyarwanda</button>
          <span>|</span>
          <button className="hover:text-[#667eea]">Français</button>
        </div>
      </div>
    </div>
  );
}
