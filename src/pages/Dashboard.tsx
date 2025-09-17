import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, BookOpen, Users, Heart, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user } = useAuth();

  const dashboardCards = [
    {
      title: t('dashboard.jobs'),
      description: t('dashboard.jobsDesc'),
      icon: Briefcase,
      color: 'from-blue-500 to-cyan-500',
      path: '/jobs',
    },
    {
      title: t('dashboard.skills'),
      description: t('dashboard.skillsDesc'),
      icon: BookOpen,
      color: 'from-green-500 to-emerald-500',
      path: '/skills',
    },
    {
      title: t('dashboard.mentorship'),
      description: t('dashboard.mentorshipDesc'),
      icon: Users,
      color: 'from-purple-500 to-violet-500',
      path: '/mentorship',
    },
    {
      title: t('dashboard.community'),
      description: t('dashboard.communityDesc'),
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
      path: '/community',
    },
  ];

  return (
    <div className="min-h-screen app-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 content-overlay mx-4 my-8">
        <div className="text-center mb-12 fade-in">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              {t('dashboard.welcome')}, {user?.name}!
            </h2>
            <p className="text-gray-600">Ready to explore new opportunities today?</p>
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Your Dashboard
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore opportunities, develop skills, connect with mentors, and get guidance from experienced women in our community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {dashboardCards.map((card, index) => (
            <div
              key={card.title}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 card-shadow hover-lift cursor-pointer fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => navigate(card.path)}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${card.color} rounded-xl mb-6`}>
                <card.icon className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {card.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {card.description}
              </p>
              
              <div className="flex items-center text-orange-600 font-medium">
                <span>Explore</span>
                <ChevronRight className="h-5 w-5 ml-1" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl p-8 text-white text-center fade-in">
          <h2 className="text-2xl font-bold mb-4">Welcome to Your Journey</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Every step you take here brings you closer to financial independence and personal growth. 
            Our community is here to support you every step of the way.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;