import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, ArrowRight } from 'lucide-react';
import { useLanguage, languages } from '../contexts/LanguageContext';

const LanguageSelection: React.FC = () => {
  const navigate = useNavigate();
  const { currentLanguage, setCurrentLanguage, t } = useLanguage();

  const handleContinue = () => {
    navigate('/auth');
  };

  return (
    <div className="min-h-screen app-background flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8 fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 rounded-full mb-6 pulse-animation">
            <Sun className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-2">
            {t('language.title')}
          </h1>
          <p className="text-gray-600 text-lg">
            {t('language.subtitle')}
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 card-shadow">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">
            {t('language.select')}
          </h2>
          
          <div className="space-y-3 mb-8">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => setCurrentLanguage(language)}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                  currentLanguage.code === language.code
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg transform scale-105'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700 hover-lift'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{language.flag}</span>
                  <span className="font-medium text-lg">{language.name}</span>
                </div>
                {currentLanguage.code === language.code && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </button>
            ))}
          </div>

          <button
            onClick={handleContinue}
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <span>{t('language.continue')}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;