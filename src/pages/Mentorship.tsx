import React, { useState } from 'react';
import { Video, MessageCircle, Calendar, Star, Clock, Badge } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';

const Mentorship: React.FC = () => {
  const { t } = useLanguage();
  const [selectedExpertise, setSelectedExpertise] = useState('all');

  const expertiseAreas = [
    { id: 'all', name: 'All Mentors' },
    { id: 'career', name: 'Career Development' },
    { id: 'business', name: 'Business & Entrepreneurship' },
    { id: 'technology', name: 'Technology' },
    { id: 'wellness', name: 'Personal Wellness' },
    { id: 'finance', name: 'Financial Planning' }
  ];

  const mentors = [
    {
      id: 1,
      name: 'Dr. Sunita Kapoor',
      expertise: ['career', 'business'],
      specialization: 'Career Transition & Leadership',
      experience: '15 years',
      rating: 4.9,
      sessions: 250,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Former corporate executive turned entrepreneur, helping women transition careers and build leadership skills.',
      languages: ['English', 'Hindi'],
      availableSlots: ['10:00 AM - 11:00 AM', '3:00 PM - 4:00 PM', '7:00 PM - 8:00 PM'],
      badges: ['Top Mentor', 'Career Expert'],
      sessionFee: '₹500/hour'
    },
    {
      id: 2,
      name: 'Ms. Priya Jain',
      expertise: ['technology', 'career'],
      specialization: 'Tech Career & Skill Development',
      experience: '12 years',
      rating: 4.8,
      sessions: 180,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Software engineer and tech leader, specializing in helping women enter and advance in technology careers.',
      languages: ['English', 'Hindi', 'Tamil'],
      availableSlots: ['9:00 AM - 10:00 AM', '2:00 PM - 3:00 PM', '6:00 PM - 7:00 PM'],
      badges: ['Tech Expert', 'Mentor of the Month'],
      sessionFee: '₹400/hour'
    },
    {
      id: 3,
      name: 'CA Meera Gupta',
      expertise: ['finance', 'business'],
      specialization: 'Financial Planning & Investment',
      experience: '20 years',
      rating: 4.9,
      sessions: 320,
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Chartered Accountant with expertise in personal finance, investment strategies, and business planning.',
      languages: ['English', 'Hindi', 'Gujarati'],
      availableSlots: ['11:00 AM - 12:00 PM', '4:00 PM - 5:00 PM', '8:00 PM - 9:00 PM'],
      badges: ['Financial Expert', 'Top Rated'],
      sessionFee: '₹600/hour'
    },
    {
      id: 4,
      name: 'Dr. Kavitha Nair',
      expertise: ['wellness', 'career'],
      specialization: 'Work-Life Balance & Wellness',
      experience: '10 years',
      rating: 4.7,
      sessions: 150,
      avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Wellness coach and psychologist helping women achieve work-life balance and personal well-being.',
      languages: ['English', 'Malayalam', 'Tamil'],
      availableSlots: ['8:00 AM - 9:00 AM', '1:00 PM - 2:00 PM', '5:00 PM - 6:00 PM'],
      badges: ['Wellness Expert', 'Certified Coach'],
      sessionFee: '₹450/hour'
    },
    {
      id: 5,
      name: 'Mrs. Anjali Sharma',
      expertise: ['business'],
      specialization: 'Small Business & Home Entrepreneurship',
      experience: '18 years',
      rating: 4.8,
      sessions: 280,
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Successful home-based entrepreneur helping women start and scale their own businesses.',
      languages: ['English', 'Hindi', 'Punjabi'],
      availableSlots: ['10:30 AM - 11:30 AM', '3:30 PM - 4:30 PM', '7:30 PM - 8:30 PM'],
      badges: ['Entrepreneur', 'Business Mentor'],
      sessionFee: '₹550/hour'
    },
    {
      id: 6,
      name: 'Ms. Ritika Agrawal',
      expertise: ['career', 'technology'],
      specialization: 'Digital Skills & Remote Work',
      experience: '8 years',
      rating: 4.6,
      sessions: 95,
      avatar: 'https://images.pexels.com/photos/1036627/pexels-photo-1036627.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Digital marketing expert helping women develop online skills and find remote work opportunities.',
      languages: ['English', 'Hindi'],
      availableSlots: ['9:30 AM - 10:30 AM', '2:30 PM - 3:30 PM', '6:30 PM - 7:30 PM'],
      badges: ['Digital Expert', 'Rising Star'],
      sessionFee: '₹350/hour'
    }
  ];

  const filteredMentors = mentors.filter(mentor =>
    selectedExpertise === 'all' || mentor.expertise.includes(selectedExpertise)
  );

  const [selectedMentor, setSelectedMentor] = useState<typeof mentors[0] | null>(null);

  return (
    <div className="min-h-screen app-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 content-overlay mx-4 my-8">
        <div className="text-center mb-8 fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            {t('mentorship')} & Guidance
          </h1>
          <p className="text-gray-600 text-lg">
            Connect with experienced mentors for personalized career guidance and support
          </p>
        </div>

        {/* Expertise Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 fade-in">
          {expertiseAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => setSelectedExpertise(area.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedExpertise === area.id
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg transform scale-105'
                  : 'bg-white/80 text-gray-700 hover:bg-gray-100 hover-lift'
              }`}
            >
              {area.name}
            </button>
          ))}
        </div>

        {/* Mentors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMentors.map((mentor, index) => (
            <div
              key={mentor.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow hover-lift fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800">{mentor.name}</h3>
                  <p className="text-sm text-gray-600">{mentor.specialization}</p>
                  <div className="flex items-center mt-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium text-gray-700 ml-1">{mentor.rating}</span>
                    <span className="text-sm text-gray-500 ml-1">({mentor.sessions} sessions)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {mentor.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-orange-100 to-pink-100 text-orange-800 text-xs font-medium rounded-full"
                  >
                    <Badge className="h-3 w-3 mr-1" />
                    {badge}
                  </span>
                ))}
              </div>

              <p className="text-gray-700 text-sm mb-4 leading-relaxed">{mentor.bio}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{mentor.experience} experience</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-medium mr-2">Languages:</span>
                  <span>{mentor.languages.join(', ')}</span>
                </div>
                <div className="text-sm font-semibold text-green-600">
                  {mentor.sessionFee}
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setSelectedMentor(mentor)}
                  className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Session</span>
                </button>
                
                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors flex items-center justify-center space-x-1">
                    <Video className="h-4 w-4" />
                    <span>Video</span>
                  </button>
                  <button className="flex-1 bg-green-100 text-green-700 py-2 rounded-lg font-medium hover:bg-green-200 transition-colors flex items-center justify-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Modal */}
        {selectedMentor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Book Session with {selectedMentor.name}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Available Time Slots
                  </label>
                  <div className="space-y-2">
                    {selectedMentor.availableSlots.map((slot) => (
                      <button
                        key={slot}
                        className="w-full p-3 border border-gray-300 rounded-lg text-left hover:bg-orange-50 hover:border-orange-300 transition-colors"
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Session Type
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                    <option>Video Call</option>
                    <option>Phone Call</option>
                    <option>Chat Session</option>
                  </select>
                </div>
                
                <div className="flex space-x-4">
                  <button
                    onClick={() => setSelectedMentor(null)}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Community Forum Teaser */}
        <div className="mt-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-8 text-white text-center fade-in">
          <MessageCircle className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Join Our Mentorship Community</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-6">
            Connect with other women, share experiences, and get support from our growing community of mentors and mentees.
          </p>
          <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Join Community Forum
          </button>
        </div>
      </div>
    </div>
  );
};

export default Mentorship;