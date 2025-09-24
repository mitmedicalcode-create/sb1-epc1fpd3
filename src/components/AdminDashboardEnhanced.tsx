import React from 'react';
import { Users, BookOpen, TrendingUp, Server, Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { useRealtime } from '../contexts/RealtimeContext';
import { LiveActivityFeed } from './LiveActivityFeed';

export const AdminDashboardEnhanced: React.FC = () => {
  const { state, sendNotification } = useRealtime();

  const handleBroadcastNotification = () => {
    sendNotification('System maintenance scheduled for tonight at 2 AM UTC', 'warning');
  };

  const handleEmergencyAlert = () => {
    sendNotification('Emergency: High server load detected - scaling resources', 'error');
  };

  const handleSuccessMessage = () => {
    sendNotification('New course "Advanced AI Ethics" has been published successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Real-time Admin Dashboard</h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm text-gray-600">Live Updates</span>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">{state.activeUsers}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-2 text-sm text-green-600">
            +{Math.floor(Math.random() * 10) + 5}% from last hour
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">System Load</p>
              <p className="text-2xl font-bold text-gray-900">{state.systemMetrics.cpuUsage}%</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Server className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-2 text-sm text-blue-600">
            {state.systemMetrics.activeConnections} active connections
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Requests/Min</p>
              <p className="text-2xl font-bold text-gray-900">{state.systemMetrics.requestsPerMinute}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-2 text-sm text-green-600">
            Optimal performance
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Online Students</p>
              <p className="text-2xl font-bold text-gray-900">{state.onlineStudents.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-2 text-sm text-purple-600">
            Currently learning
          </div>
        </div>
      </div>

      {/* Admin Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Controls</h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleBroadcastNotification}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Clock className="w-4 h-4" />
            Send Maintenance Notice
          </button>
          <button
            onClick={handleEmergencyAlert}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            <AlertTriangle className="w-4 h-4" />
            Emergency Alert
          </button>
          <button
            onClick={handleSuccessMessage}
            className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <CheckCircle className="w-4 h-4" />
            Course Published
          </button>
        </div>
      </div>

      {/* Live Activity and Course Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LiveActivityFeed />
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Performance</h3>
          <div className="space-y-4">
            {state.courseActivity.map((course) => (
              <div key={course.courseId} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{course.courseName}</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm text-gray-600">{course.activeStudents} active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Completions today: {course.completionsToday}</span>
                  <span className="text-green-600">+{Math.floor(Math.random() * 20) + 10}% engagement</span>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(course.activeStudents / 30) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};