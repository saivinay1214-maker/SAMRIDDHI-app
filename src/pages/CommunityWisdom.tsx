import React, { useState } from 'react';
import { 
  Heart, Users, MessageCircle, Send, Search, Filter, 
  Baby, Home, Dumbbell, Laptop, Sprout, Gift, DollarSign,
  ThumbsUp, Reply, Award, Star
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';

const CommunityWisdom: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAskQuestion, setShowAskQuestion] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<any>(null);
  const [newQuestion, setNewQuestion] = useState('');
  const [chatMessage, setChatMessage] = useState('');

  const categories = [
    { 
      id: 'all', 
      name: 'All Categories', 
      icon: Users, 
      color: 'from-gray-500 to-gray-600',
      description: 'Browse all wisdom categories'
    },
    { 
      id: 'parenting', 
      name: t('community.parenting'), 
      icon: Baby, 
      color: 'from-pink-500 to-rose-500',
      description: 'Guidance on raising children and childcare tips'
    },
    { 
      id: 'family', 
      name: t('community.family'), 
      icon: Home, 
      color: 'from-blue-500 to-indigo-500',
      description: 'Family relationships and household harmony'
    },
    { 
      id: 'health', 
      name: t('community.health'), 
      icon: Dumbbell, 
      color: 'from-green-500 to-emerald-500',
      description: 'Health, wellness, and self-care advice'
    },
    { 
      id: 'career', 
      name: t('community.career'), 
      icon: Laptop, 
      color: 'from-purple-500 to-violet-500',
      description: 'Balancing career aspirations with family life'
    },
    { 
      id: 'growth', 
      name: t('community.growth'), 
      icon: Sprout, 
      color: 'from-orange-500 to-amber-500',
      description: 'Personal development and life guidance'
    },
    { 
      id: 'culture', 
      name: t('community.culture'), 
      icon: Gift, 
      color: 'from-red-500 to-pink-500',
      description: 'Cultural traditions and celebrations'
    },
    { 
      id: 'finance', 
      name: t('community.finance'), 
      icon: DollarSign, 
      color: 'from-cyan-500 to-teal-500',
      description: 'Home budgeting and financial planning'
    }
  ];

  const elderlyMentors = [
    {
      id: 1,
      name: 'Mrs. Kamala Devi',
      age: 65,
      expertise: ['parenting', 'family', 'culture'],
      experience: '40+ years of life wisdom',
      location: 'Mumbai',
      answers: 156,
      rating: 4.9,
      avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Mother of 4, grandmother of 8. Expert in traditional parenting and family values.',
      badges: ['Wise Mentor', 'Cultural Expert', 'Family Guide'],
      languages: ['Hindi', 'English', 'Marathi']
    },
    {
      id: 2,
      name: 'Dr. Sushma Rao',
      age: 70,
      expertise: ['health', 'growth', 'career'],
      experience: 'Retired Doctor & Life Coach',
      location: 'Bangalore',
      answers: 203,
      rating: 4.8,
      avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Former pediatrician who balanced a successful career with raising 3 children.',
      badges: ['Health Expert', 'Life Guide', 'Career Mentor'],
      languages: ['English', 'Kannada', 'Tamil']
    },
    {
      id: 3,
      name: 'Mrs. Lakshmi Sharma',
      age: 68,
      expertise: ['finance', 'family', 'growth'],
      experience: 'Former Bank Manager',
      location: 'Delhi',
      answers: 124,
      rating: 4.7,
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      bio: 'Managed family finances and helped many women with financial literacy.',
      badges: ['Financial Advisor', 'Money Expert', 'Budget Guide'],
      languages: ['Hindi', 'English', 'Punjabi']
    }
  ];

  const questions = [
    {
      id: 1,
      category: 'parenting',
      question: 'How do I balance working from home while taking care of my toddler?',
      askedBy: 'Priya M.',
      timeAgo: '2 hours ago',
      answers: [
        {
          id: 1,
          mentorId: 1,
          mentor: 'Mrs. Kamala Devi',
          answer: 'Beta, create a routine that works for both of you. During my time, I used to wake up early to finish my tailoring work before children woke up. Set up a play area near your workspace so you can keep an eye while working.',
          timeAgo: '1 hour ago',
          likes: 15,
          helpful: true
        }
      ],
      anonymous: false
    },
    {
      id: 2,
      category: 'health',
      question: 'What are some traditional remedies for postpartum recovery?',
      askedBy: 'Anonymous',
      timeAgo: '5 hours ago',
      answers: [
        {
          id: 2,
          mentorId: 2,
          mentor: 'Dr. Sushma Rao',
          answer: 'Traditional practices like consuming ajwain water, turmeric milk, and dry fruits are excellent. Also, gentle oil massage and proper rest are crucial. Always consult with your doctor before trying any remedies.',
          timeAgo: '3 hours ago',
          likes: 22,
          helpful: true
        }
      ],
      anonymous: true
    },
    {
      id: 3,
      category: 'finance',
      question: 'How can I start saving money on a tight household budget?',
      askedBy: 'Meera K.',
      timeAgo: '1 day ago',
      answers: [
        {
          id: 3,
          mentorId: 3,
          mentor: 'Mrs. Lakshmi Sharma',
          answer: 'Start with the envelope method - allocate fixed amounts for different expenses. Cook at home more, buy seasonal vegetables, and always compare prices. Even ₹50 saved daily becomes ₹1,500 per month!',
          timeAgo: '18 hours ago',
          likes: 28,
          helpful: true
        }
      ],
      anonymous: false
    }
  ];

  const filteredQuestions = questions.filter(q =>
    selectedCategory === 'all' || q.category === selectedCategory
  );

  const handleAskQuestion = () => {
    if (newQuestion.trim()) {
      // Here you would typically send the question to your backend
      console.log('New question:', newQuestion);
      setNewQuestion('');
      setShowAskQuestion(false);
    }
  };

  const startChat = (mentor: any) => {
    setSelectedMentor(mentor);
    setShowChat(true);
  };

  const sendChatMessage = () => {
    if (chatMessage.trim()) {
      console.log('Chat message to', selectedMentor?.name, ':', chatMessage);
      setChatMessage('');
    }
  };

  return (
    <div className="min-h-screen app-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 content-overlay mx-4 my-8">
        <div className="text-center mb-12 fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 rounded-full mb-6">
            <Heart className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">
            {t('community.title')}
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            {t('community.subtitle')}. Connect with experienced women who have walked the path before you.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-6 rounded-2xl text-left transition-all duration-300 transform hover:scale-105 fade-in ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-br ' + category.color + ' text-white shadow-lg scale-105'
                  : 'bg-white/80 hover:bg-white text-gray-700 card-shadow hover-lift'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <category.icon className="h-8 w-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">{category.name}</h3>
              <p className={`text-sm ${selectedCategory === category.id ? 'text-white/90' : 'text-gray-600'}`}>
                {category.description}
              </p>
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 fade-in">
          <button
            onClick={() => setShowAskQuestion(true)}
            className="flex-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{t('community.askQuestion')}</span>
          </button>
          
          <div className="flex gap-4">
            <button className="px-6 py-4 bg-white/80 text-gray-700 rounded-xl font-medium hover:bg-white transition-colors flex items-center space-x-2">
              <Search className="h-5 w-5" />
              <span>Search</span>
            </button>
            <button className="px-6 py-4 bg-white/80 text-gray-700 rounded-xl font-medium hover:bg-white transition-colors flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Questions and Answers */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Recent Questions & Wisdom
            </h2>
            
            {filteredQuestions.map((q, index) => (
              <div
                key={q.id}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 mb-2">{q.question}</h3>
                    <div className="flex items-center text-sm text-gray-600">
                      <span>Asked by {q.anonymous ? 'Anonymous' : q.askedBy}</span>
                      <span className="mx-2">•</span>
                      <span>{q.timeAgo}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    categories.find(c => c.id === q.category)?.color ? 
                    'bg-gradient-to-r ' + categories.find(c => c.id === q.category)!.color + ' text-white' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {categories.find(c => c.id === q.category)?.name}
                  </span>
                </div>

                {q.answers.map((answer) => (
                  <div key={answer.id} className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4 mb-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
                        <Heart className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-gray-800">{answer.mentor}</span>
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm text-gray-600">{answer.timeAgo}</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-3">{answer.answer}</p>
                        <div className="flex items-center space-x-4">
                          <button className="flex items-center space-x-1 text-orange-600 hover:text-orange-700">
                            <ThumbsUp className="h-4 w-4" />
                            <span className="text-sm">{answer.likes}</span>
                          </button>
                          <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-700">
                            <Reply className="h-4 w-4" />
                            <span className="text-sm">Reply</span>
                          </button>
                          {answer.helpful && (
                            <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                              <Award className="h-3 w-3 mr-1" />
                              Helpful
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Elderly Mentors Sidebar */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Wise Mentors</h2>
            
            <div className="space-y-4">
              {elderlyMentors.map((mentor, index) => (
                <div
                  key={mentor.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 card-shadow fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <img
                      src={mentor.avatar}
                      alt={mentor.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{mentor.name}</h4>
                      <p className="text-sm text-gray-600">{mentor.age} years • {mentor.location}</p>
                      <div className="flex items-center mt-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm ml-1">{mentor.rating} • {mentor.answers} answers</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-3">{mentor.bio}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {mentor.badges.slice(0, 2).map((badge) => (
                      <span
                        key={badge}
                        className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => startChat(mentor)}
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t('community.startChat')}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ask Question Modal */}
        {showAskQuestion && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Ask Your Question</h3>
              
              <div className="space-y-4">
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                  <option>Select Category</option>
                  {categories.slice(1).map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                
                <textarea
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Write your question here... Feel free to ask about anything!"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 h-32 resize-none"
                />
                
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                  <span className="text-sm text-gray-700">Ask anonymously</span>
                </label>
                
                <div className="flex space-x-4">
                  <button
                    onClick={() => setShowAskQuestion(false)}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAskQuestion}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                  >
                    Ask Question
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chat Modal */}
        {showChat && selectedMentor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full h-96 flex flex-col">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={selectedMentor.avatar}
                      alt={selectedMentor.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-gray-800">{selectedMentor.name}</h4>
                      <p className="text-sm text-green-600">Online</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowChat(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-3">
                  <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                    <p className="text-sm text-gray-800">
                      Hello beta! I'm here to help you with any questions you have. 
                      Feel free to share what's on your mind.
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Just now</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  />
                  <button
                    onClick={sendChatMessage}
                    className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-2 rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityWisdom;