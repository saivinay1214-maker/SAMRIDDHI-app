import React, { useState } from 'react';
import { 
  User, ChevronDown, Settings, CreditCard, Award, 
  Briefcase, BookOpen, MessageCircle, Heart, 
  Eye, EyeOff, Globe, Lock, Wallet, Phone, Mail,
  MapPin, Calendar, TrendingUp, X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage, languages } from '../contexts/LanguageContext';

const ProfileDropdown: React.FC = () => {
  const { user } = useAuth();
  const { currentLanguage, setCurrentLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showFullProfile, setShowFullProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (!user) return null;

  const userStats = {
    jobsApplied: 12,
    coursesCompleted: 3,
    mentorshipSessions: 8,
    communityContributions: 15,
    walletBalance: 2450
  };

  const maskAadhaar = (aadhaar: string) => {
    if (!aadhaar) return 'Not provided';
    return `XXXX-XXXX-${aadhaar.slice(-4)}`;
  };

  const ProfileModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">My Profile</h2>
            <button
              onClick={() => setShowFullProfile(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Header */}
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
              <p className="text-gray-600">Member since 2024</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm text-gray-600">{currentLanguage.flag} {currentLanguage.name}</span>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-3">Personal Information</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <User className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Full Name</p>
                  <p className="font-medium">{user.name}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Age</p>
                  <p className="font-medium">{user.age || 'Not provided'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{user.phone || 'Not provided'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Aadhaar</p>
                  <p className="font-medium">{maskAadhaar(user.aadhaar || '')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          {user.skills && user.skills.length > 0 && (
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="font-semibold text-gray-800 mb-3">Skills & Interests</h4>
              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-4">Activity Statistics</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mx-auto mb-2">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{userStats.jobsApplied}</p>
                <p className="text-sm text-gray-600">Jobs Applied</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full mx-auto mb-2">
                  <BookOpen className="h-5 w-5 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{userStats.coursesCompleted}</p>
                <p className="text-sm text-gray-600">Courses Done</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-full mx-auto mb-2">
                  <MessageCircle className="h-5 w-5 text-purple-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{userStats.mentorshipSessions}</p>
                <p className="text-sm text-gray-600">Mentorship</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-10 h-10 bg-pink-100 rounded-full mx-auto mb-2">
                  <Heart className="h-5 w-5 text-pink-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{userStats.communityContributions}</p>
                <p className="text-sm text-gray-600">Community</p>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="bg-green-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-4">Payment & Wallet</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <Wallet className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-800">Wallet Balance</p>
                    <p className="text-sm text-gray-600">Available for withdrawals</p>
                  </div>
                </div>
                <p className="text-xl font-bold text-green-600">₹{userStats.walletBalance}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <button className="flex items-center justify-center space-x-2 p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                  <CreditCard className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">Add UPI</span>
                </button>
                <button className="flex items-center justify-center space-x-2 p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                  <TrendingUp className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium">Bank Account</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">Account Settings</h2>
            <button
              onClick={() => setShowSettings(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Language Settings */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span>Language Preference</span>
            </h4>
            <div className="space-y-2">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => setCurrentLanguage(language)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    currentLanguage.code === language.code
                      ? 'bg-orange-100 text-orange-800 border border-orange-200'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{language.flag}</span>
                    <span className="font-medium">{language.name}</span>
                  </div>
                  {currentLanguage.code === language.code && (
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Password Settings */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
              <Lock className="h-4 w-4" />
              <span>Change Password</span>
            </h4>
            <div className="space-y-3">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Current Password"
                  className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <input
                type="password"
                placeholder="New Password"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
              <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                Update Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/50 transition-colors"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-white" />
          </div>
          <div className="hidden md:block text-left">
            <p className="font-medium text-gray-800">{user.name}</p>
            <p className="text-sm text-gray-600">{currentLanguage.flag} {currentLanguage.name}</p>
          </div>
          <ChevronDown className={`h-4 w-4 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-lg border border-gray-200 z-50">
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                  <p className="text-xs text-gray-500">{currentLanguage.flag} {currentLanguage.name}</p>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <button
                onClick={() => {
                  setShowFullProfile(true);
                  setIsOpen(false);
                }}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <User className="h-5 w-5 text-gray-600" />
                <span className="font-medium text-gray-800">View Full Profile</span>
              </button>

              <button
                onClick={() => {
                  setShowSettings(true);
                  setIsOpen(false);
                }}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <Settings className="h-5 w-5 text-gray-600" />
                <span className="font-medium text-gray-800">Account Settings</span>
              </button>

              <div className="border-t border-gray-100 pt-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Wallet className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-gray-800">Wallet Balance</span>
                  </div>
                  <span className="font-bold text-green-600">₹{userStats.walletBalance}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="text-center p-2">
                  <p className="text-lg font-bold text-gray-800">{userStats.jobsApplied}</p>
                  <p className="text-xs text-gray-600">Jobs Applied</p>
                </div>
                <div className="text-center p-2">
                  <p className="text-lg font-bold text-gray-800">{userStats.coursesCompleted}</p>
                  <p className="text-xs text-gray-600">Courses Done</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {showFullProfile && <ProfileModal />}
      {showSettings && <SettingsModal />}
    </>
  );
};

export default ProfileDropdown;