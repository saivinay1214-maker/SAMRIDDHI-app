import React from 'react';
import { Sun, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import ProfileDropdown from './ProfileDropdown';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { currentLanguage, t } = useLanguage();

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-orange-400 to-pink-500 p-2 rounded-lg">
            <Sun className="h-6 w-6 text-white" />
          </div>
          <h1 className="samriddhi-brand">Samriddhi</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {user && (
            <>
              <ProfileDropdown />
              <button
                onClick={logout}
                className="flex items-center space-x-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="text-sm">Logout</span>
              </button>
            </>
          )}
          {!user && (
            <span className="text-sm text-gray-600">{currentLanguage.flag} {currentLanguage.name}</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;