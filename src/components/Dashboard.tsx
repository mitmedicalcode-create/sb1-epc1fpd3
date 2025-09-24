import React from 'react';
import { TrendingUp, Clock, Award, Target, BookOpen, Code, Brain, Users } from 'lucide-react';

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
    icon: Award,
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

export const Dashboard: React.FC = () => {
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
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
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
          <h2 className="text-xl font-bold text-gray-900 mb-6">Continue Learning</h2>
          
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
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
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '25%' }}></div>
              </div>
              <p className="text-xs text-gray-500">25% complete</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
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
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '53%' }}></div>
              </div>
              <p className="text-xs text-gray-500">53% complete</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const IconComponent = activity.icon;
              return (
                <div key={index} className="flex items-start gap-3">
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
    </div>
  );
};