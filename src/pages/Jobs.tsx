import React, { useState } from 'react';
import { Search, Filter, Clock, MapPin, DollarSign, Briefcase } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';

const Jobs: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    type: 'all',
    experience: 'all',
    salary: 'all'
  });

  const jobs = [
    {
      id: 1,
      title: 'Content Writer',
      company: 'TechCorp Solutions',
      location: 'Remote',
      type: 'Part Time',
      salary: '₹15,000 - ₹25,000',
      description: 'Create engaging content for web and social media platforms.',
      skills: ['Writing', 'SEO', 'Social Media'],
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Virtual Assistant',
      company: 'StartupHub',
      location: 'Work from Home',
      type: 'Full Time',
      salary: '₹20,000 - ₹35,000',
      description: 'Provide administrative support and manage schedules.',
      skills: ['Organization', 'Communication', 'MS Office'],
      posted: '1 week ago'
    },
    {
      id: 3,
      title: 'Online Tutor - English',
      company: 'EduTech Learning',
      location: 'Remote',
      type: 'Part Time',
      salary: '₹12,000 - ₹20,000',
      description: 'Teach English to students through online platforms.',
      skills: ['Teaching', 'English', 'Patience'],
      posted: '3 days ago'
    },
    {
      id: 4,
      title: 'Data Entry Specialist',
      company: 'DataPro Services',
      location: 'Remote',
      type: 'Part Time',
      salary: '₹10,000 - ₹18,000',
      description: 'Accurate data entry and database management tasks.',
      skills: ['Data Entry', 'Excel', 'Attention to Detail'],
      posted: '5 days ago'
    },
    {
      id: 5,
      title: 'Social Media Manager',
      company: 'BrandMax Digital',
      location: 'Work from Home',
      type: 'Full Time',
      salary: '₹25,000 - ₹40,000',
      description: 'Manage social media accounts and create marketing content.',
      skills: ['Social Media', 'Marketing', 'Creativity'],
      posted: '1 day ago'
    },
    {
      id: 6,
      title: 'Customer Support Representative',
      company: 'ServiceFirst',
      location: 'Remote',
      type: 'Part Time',
      salary: '₹15,000 - ₹22,000',
      description: 'Provide excellent customer service via phone and chat.',
      skills: ['Communication', 'Problem Solving', 'Empathy'],
      posted: '4 days ago'
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = selectedFilters.type === 'all' || job.type.toLowerCase().includes(selectedFilters.type);
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen app-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 content-overlay mx-4 my-8">
        <div className="text-center mb-8 fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            {t('jobs.title')}
          </h1>
          <p className="text-gray-600 text-lg">
            Discover verified work-from-home opportunities tailored for you
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 card-shadow fade-in">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
              />
            </div>
            
            <div className="flex gap-4">
              <select
                value={selectedFilters.type}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, type: e.target.value }))}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
              >
                <option value="all">All Types</option>
                <option value="part">Part Time</option>
                <option value="full">Full Time</option>
              </select>
              
              <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="h-5 w-5" />
                <span>More Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredJobs.map((job, index) => (
            <div
              key={job.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow hover-lift fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{job.title}</h3>
                  <p className="text-gray-600 font-medium">{job.company}</p>
                </div>
                <div className="bg-gradient-to-br from-orange-400 to-pink-500 p-2 rounded-lg">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <DollarSign className="h-4 w-4" />
                  <span>{job.salary}</span>
                </div>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">
                {job.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Posted {job.posted}</span>
                <button className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  {t('jobs.apply')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No jobs found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;