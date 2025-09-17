import React, { useState } from 'react';
import { Users, FileText, MessageSquare, BarChart3, Settings, User, CheckCircle, XCircle, Eye } from 'lucide-react';
import Header from '../components/Header';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { title: 'Total Users', value: '2,547', icon: Users, color: 'from-blue-500 to-cyan-500' },
    { title: 'Pending Verifications', value: '23', icon: FileText, color: 'from-orange-500 to-red-500' },
    { title: 'Active Mentors', value: '156', icon: MessageSquare, color: 'from-green-500 to-emerald-500' },
    { title: 'Jobs Posted', value: '89', icon: BarChart3, color: 'from-purple-500 to-violet-500' }
  ];

  const pendingUsers = [
    {
      id: 1,
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 9876543210',
      age: 28,
      aadhaar: '1234-5678-9012',
      submittedAt: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      name: 'Kavitha Reddy',
      email: 'kavitha.reddy@email.com',
      phone: '+91 8765432109',
      age: 32,
      aadhaar: '2345-6789-0123',
      submittedAt: '5 hours ago',
      status: 'pending'
    },
    {
      id: 3,
      name: 'Meera Gupta',
      email: 'meera.gupta@email.com',
      phone: '+91 7654321098',
      age: 25,
      aadhaar: '3456-7890-1234',
      submittedAt: '1 day ago',
      status: 'pending'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'users', name: 'User Management', icon: Users },
    { id: 'verifications', name: 'Verifications', icon: FileText },
    { id: 'settings', name: 'Settings', icon: Settings }
  ];

  const handleApproveUser = (userId: number) => {
    console.log('Approving user:', userId);
    // Here you would typically make an API call to approve the user
  };

  const handleRejectUser = (userId: number) => {
    console.log('Rejecting user:', userId);
    // Here you would typically make an API call to reject the user
  };

  const renderOverview = () => (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-gray-800">New user verified</p>
                <p className="text-sm text-gray-600">Anjali Singh - 5 mins ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-800">New job posted</p>
                <p className="text-sm text-gray-600">Content Writer - TechCorp - 1 hour ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
              <User className="h-5 w-5 text-orange-600" />
              <div>
                <p className="font-medium text-gray-800">Registration pending</p>
                <p className="text-sm text-gray-600">Priya Sharma - 2 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Review Pending Verifications
            </button>
            <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Manage Job Listings
            </button>
            <button className="w-full bg-gradient-to-r from-purple-500 to-violet-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              View User Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderVerifications = () => (
    <div className="space-y-6">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Pending User Verifications</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Contact</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Age</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Aadhaar</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Submitted</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{user.phone}</td>
                  <td className="py-4 px-4 text-gray-700">{user.age}</td>
                  <td className="py-4 px-4 text-gray-700">{user.aadhaar}</td>
                  <td className="py-4 px-4 text-gray-600 text-sm">{user.submittedAt}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleApproveUser(user.id)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <CheckCircle className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleRejectUser(user.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'verifications':
        return renderVerifications();
      case 'users':
        return (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4">User Management</h3>
            <p className="text-gray-600">User management features will be implemented here.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 card-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4">System Settings</h3>
            <p className="text-gray-600">System settings and configuration options will be available here.</p>
          </div>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen app-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 content-overlay mx-4 my-8">
        <div className="text-center mb-8 fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Manage users, verifications, and platform content
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 fade-in">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg transform scale-105'
                  : 'bg-white/80 text-gray-700 hover:bg-white hover-lift'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="fade-in">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;