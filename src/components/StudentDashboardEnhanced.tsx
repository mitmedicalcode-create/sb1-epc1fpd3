import React, { useEffect } from 'react';
import { BookOpen, Code, Brain, Trophy, Clock, TrendingUp, Users, Target } from 'lucide-react';
import { useRealtime } from '../contexts/RealtimeContext';

export const StudentDashboardEnhanced: React.FC = () => {
  const { updateUserActivity } = useRealtime();

  useEffect(() => {
    updateUserActivity('Viewing Dashboard');
  }, [updateUserActivity]);

  const stats = [
    {
      label: 'Courses Completed',
      value: '12',
      change: '+3 this month',
      icon: BookOpen,
      color: 'bg-blue-500'
    },
    {
      label: 'Hours Learned',
      value: '156',
      change: '+24 this week',
      icon: Clock,
      color: 'bg-green-500'
    },
    {
      label: 'Skills Mastered',
      value: '28',
      change: '+5 new skills',
      icon: Brain,
      color: 'bg-purple-500'
    },
    {
      label: 'Projects Built',
      value: '8',
      change: '+2 this month',
      icon: Code,
      color: 'bg-orange-500'
    }
  ];

  const recentActivity = [
    {
      type: 'course',
      title: 'Completed "Neural Networks Basics"',
      time: '2 hours ago',
      icon: Trophy,
      color: 'text-green-600'
    },
    {
      type: 'project',
      title: 'Built AI Chat Application',
      time: '1 day ago',
      icon: Code,
      color: 'text-blue-600'
    },
    {
      type: 'skill',
      title: 'Mastered Rust Async Programming',
      time: '3 days ago',
      icon: Target,
      color: 'text-purple-600'
    },
    {
      type: 'community',
      title: 'Helped 5 students with React hooks',
      time: '1 week ago',
      icon: Users,
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Alex! 👋</h1>
            <p className="text-blue-100 text-lg">
              You're making great progress on your AI Engineer journey
            </p>
            <div className="mt-4 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Live session active</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>127 students online</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
              <Brain className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-xs text-green-600 font-medium">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Current Learning & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Current Learning */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>Live progress</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">AI Fundamentals</h3>
                  <p className="text-sm text-gray-600">Lesson 3 of 12</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div className="bg-blue-500 h-2 rounded-full transition-all duration-1000" style={{ width: '25%' }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>25% complete</span>
                <span>2 students in this lesson</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Rust Backend</h3>
                  <p className="text-sm text-gray-600">Lesson 8 of 15</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div className="bg-orange-500 h-2 rounded-full transition-all duration-1000" style={{ width: '53%' }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>53% complete</span>
                <span>5 students in this lesson</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <div className="text-sm text-gray-500">Live updates</div>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const IconComponent = activity.icon;
              return (
                <div key={index} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className={`w-4 h-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Learning Stats */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Live Learning Community</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">127</div>
            <div className="text-sm text-gray-600">Students Online</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">23</div>
            <div className="text-sm text-gray-600">Active Lessons</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">45</div>
            <div className="text-sm text-gray-600">Achievements Today</div>
          </div>
        </div>
      </div>
    </div>
  );
};