import React, { useState } from 'react';
import { BookOpen, Clock, Award, Play, CheckCircle, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';

const Skills: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'digital', name: 'Digital Skills' },
    { id: 'business', name: 'Business' },
    { id: 'creative', name: 'Creative' },
    { id: 'technical', name: 'Technical' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Content Writing Mastery',
      category: 'digital',
      instructor: 'Dr. Priya Sharma',
      duration: '6 weeks',
      level: 'Beginner',
      rating: 4.8,
      students: 1250,
      progress: 0,
      thumbnail: 'https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Learn to create compelling content for websites, blogs, and social media.',
      skills: ['Writing', 'SEO', 'Content Strategy'],
      certificate: true
    },
    {
      id: 2,
      title: 'Digital Marketing Fundamentals',
      category: 'digital',
      instructor: 'Ms. Kavitha Reddy',
      duration: '8 weeks',
      level: 'Intermediate',
      rating: 4.9,
      students: 987,
      progress: 25,
      thumbnail: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Master social media marketing, email campaigns, and online advertising.',
      skills: ['Social Media', 'Email Marketing', 'Analytics'],
      certificate: true
    },
    {
      id: 3,
      title: 'Virtual Assistant Training',
      category: 'business',
      instructor: 'Mrs. Anitha Kumar',
      duration: '4 weeks',
      level: 'Beginner',
      rating: 4.7,
      students: 1567,
      progress: 0,
      thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Become a skilled virtual assistant with practical training.',
      skills: ['Organization', 'Communication', 'Time Management'],
      certificate: true
    },
    {
      id: 4,
      title: 'Graphic Design Basics',
      category: 'creative',
      instructor: 'Ms. Sneha Patel',
      duration: '10 weeks',
      level: 'Beginner',
      rating: 4.6,
      students: 892,
      progress: 0,
      thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Create stunning visuals using modern design tools and principles.',
      skills: ['Design', 'Creativity', 'Software Skills'],
      certificate: true
    },
    {
      id: 5,
      title: 'Excel for Data Analysis',
      category: 'technical',
      instructor: 'Dr. Meera Joshi',
      duration: '5 weeks',
      level: 'Intermediate',
      rating: 4.8,
      students: 1123,
      progress: 60,
      thumbnail: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Master Excel for data analysis and reporting tasks.',
      skills: ['Excel', 'Data Analysis', 'Reporting'],
      certificate: true
    },
    {
      id: 6,
      title: 'Online Teaching Methods',
      category: 'digital',
      instructor: 'Prof. Lakshmi Devi',
      duration: '7 weeks',
      level: 'Intermediate',
      rating: 4.9,
      students: 756,
      progress: 0,
      thumbnail: 'https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Learn effective online teaching strategies and tools.',
      skills: ['Teaching', 'Technology', 'Communication'],
      certificate: true
    }
  ];

  const filteredCourses = courses.filter(course => 
    selectedCategory === 'all' || course.category === selectedCategory
  );

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'text-green-600 bg-green-100';
      case 'Intermediate': return 'text-orange-600 bg-orange-100';
      case 'Advanced': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen app-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 content-overlay mx-4 my-8">
        <div className="text-center mb-8 fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Skill Development Courses
          </h1>
          <p className="text-gray-600 text-lg">
            Build valuable skills with government-recognized certifications
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 fade-in">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg transform scale-105'
                  : 'bg-white/80 text-gray-700 hover:bg-gray-100 hover-lift'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => (
            <div
              key={course.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden card-shadow hover-lift fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                {course.progress > 0 && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                      <CheckCircle className="h-3 w-3" />
                      <span>In Progress</span>
                    </div>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                    {course.level}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{course.rating}</span>
                    <span className="text-sm text-gray-500">({course.students})</span>
                  </div>
                  {course.certificate && (
                    <div className="flex items-center space-x-1 text-orange-600">
                      <Award className="h-4 w-4" />
                      <span className="text-xs font-medium">Certificate</span>
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-2">{course.title}</h3>
                <p className="text-sm text-gray-600 mb-3">by {course.instructor}</p>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">{course.description}</p>

                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{course.duration}</span>
                </div>

                {course.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-green-600">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {course.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Play className="h-5 w-5" />
                  <span>{course.progress > 0 ? 'Continue Learning' : 'Start Course'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Section */}
        <div className="mt-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-8 text-white text-center fade-in">
          <Award className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Earn Government-Recognized Certificates</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Complete courses to earn certificates that are recognized by government institutions and employers across India.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;