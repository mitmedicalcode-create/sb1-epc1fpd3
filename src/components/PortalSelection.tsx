import React from 'react';
import { Shield, GraduationCap, Users, BookOpen, Brain, Code } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const PortalSelection: React.FC = () => {
  const { selectPortal } = useAuth();

  const portals = [
    {
      id: 'admin' as const,
      title: 'Admin Portal',
      description: 'Manage users, courses, analytics, and system settings',
      icon: Shield,
      color: 'from-red-500 to-pink-600',
      features: [
        'User Management',
        'Course Administration',
        'Analytics & Reports',
        'System Configuration',
        'Content Moderation'
      ]
    },
    {
      id: 'student' as const,
      title: 'Student Portal',
      description: 'Access courses, practice coding, and join the community',
      icon: GraduationCap,
      color: 'from-blue-500 to-purple-600',
      features: [
        'Interactive Courses',
        'Code Practice Lab',
        'AI Experimentation',
        'Community Forums',
        'Achievement System'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Dev Academy
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your portal to access the comprehensive AI and Full-Stack Development platform
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {portals.map((portal) => {
            const IconComponent = portal.icon;
            return (
              <div
                key={portal.id}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2"
                onClick={() => selectPortal(portal.id)}
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${portal.color} p-8 text-white`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{portal.title}</h2>
                      <p className="text-white/90">{portal.description}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h3>
                  <ul className="space-y-3 mb-8">
                    {portal.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <button
                    onClick={() => selectPortal(portal.id)}
                    className={`w-full bg-gradient-to-r ${portal.color} text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-200 group-hover:scale-105`}
                  >
                    Access {portal.title}
                  </button>
                </div>

                {/* Stats */}
                <div className="bg-gray-50 px-8 py-6 border-t border-gray-100">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {portal.id === 'admin' ? '15K+' : '50+'}
                      </div>
                      <div className="text-sm text-gray-600">
                        {portal.id === 'admin' ? 'Users' : 'Courses'}
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {portal.id === 'admin' ? '127' : '1000+'}
                      </div>
                      <div className="text-sm text-gray-600">
                        {portal.id === 'admin' ? 'Courses' : 'Challenges'}
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {portal.id === 'admin' ? '99.8%' : '24/7'}
                      </div>
                      <div className="text-sm text-gray-600">
                        {portal.id === 'admin' ? 'Uptime' : 'Support'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>15,000+ Active Users</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>127 Courses Available</span>
            </div>
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              <span>1000+ Coding Challenges</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};