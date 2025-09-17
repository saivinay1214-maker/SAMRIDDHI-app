import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Shield, Upload, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';

const LoginRegister: React.FC = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const { t } = useLanguage();
  
  const [isLogin, setIsLogin] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    aadhaar: '',
    password: '',
    confirmPassword: '',
    skills: [] as string[]
  });

  const skillOptions = [
    'Data Entry', 'Content Writing', 'Teaching', 'Customer Service',
    'Translation', 'Graphic Design', 'Social Media Management',
    'Virtual Assistant', 'Accounting', 'Web Development'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      // Simulate login
      const userData = {
        id: '1',
        name: isAdmin ? 'Admin' : formData.name || 'User',
        email: formData.email,
        type: isAdmin ? 'admin' as const : 'user' as const
      };
      login(userData);
      navigate(isAdmin ? '/admin' : '/dashboard');
    } else {
      // Register
      register({
        name: formData.name,
        email: formData.email,
        type: 'user',
        age: parseInt(formData.age),
        phone: formData.phone,
        aadhaar: formData.aadhaar,
        skills: formData.skills
      });
      navigate('/dashboard');
    }
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  return (
    <div className="min-h-screen app-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 content-overlay mx-4 my-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 card-shadow fade-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full mb-4">
                {isAdmin ? <Shield className="h-8 w-8 text-white" /> : <User className="h-8 w-8 text-white" />}
              </div>
              <h2 className="text-2xl font-bold gradient-text">
                {isLogin ? t('auth.login') : t('auth.register')}
              </h2>
            </div>

            <div className="flex mb-6">
              <button
                onClick={() => setIsAdmin(false)}
                className={`flex-1 py-2 px-4 rounded-l-lg font-medium transition-colors ${
                  !isAdmin ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                {t('auth.userLogin')}
              </button>
              <button
                onClick={() => setIsAdmin(true)}
                className={`flex-1 py-2 px-4 rounded-r-lg font-medium transition-colors ${
                  isAdmin ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                {t('auth.adminLogin')}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && !isAdmin && (
                <>
                  <input
                    type="text"
                    placeholder={t('auth.name')}
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    required
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="number"
                      placeholder={t('auth.age')}
                      value={formData.age}
                      onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                      required
                    />
                    <input
                      type="tel"
                      placeholder={t('auth.phone')}
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                      required
                    />
                  </div>

                  <input
                    type="text"
                    placeholder={t('auth.aadhaar')}
                    value={formData.aadhaar}
                    onChange={(e) => setFormData(prev => ({ ...prev, aadhaar: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    required
                  />

                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-300 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">{t('auth.uploadAadhaar')}</p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">{t('auth.skills')}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {skillOptions.map((skill) => (
                        <label key={skill} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.skills.includes(skill)}
                            onChange={() => handleSkillToggle(skill)}
                            className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                          />
                          <span className="text-sm text-gray-700">{skill}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <input
                type="email"
                placeholder={t('auth.email')}
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                required
              />

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder={t('auth.password')}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full p-3 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              {!isLogin && (
                <input
                  type="password"
                  placeholder={t('auth.confirmPassword')}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                  required
                />
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                {isLogin ? t('auth.signIn') : t('auth.createAccount')}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
              </button>
              
              {isLogin && (
                <p className="mt-2">
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
                    {t('auth.forgotPassword')}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRegister;