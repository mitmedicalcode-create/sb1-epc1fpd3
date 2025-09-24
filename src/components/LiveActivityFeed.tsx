import React from 'react';
import { Activity, Users, BookOpen, TrendingUp } from 'lucide-react';
import { useRealtime } from '../contexts/RealtimeContext';

export const LiveActivityFeed: React.FC = () => {
  const { state } = useRealtime();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-green-500" />
        <h3 className="font-semibold text-gray-900">Live Activity</h3>
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
      </div>

      <div className="space-y-4">
        {/* Active Users */}
        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Users className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-900">Active Users</span>
          </div>
          <span className="text-lg font-bold text-blue-600">{state.activeUsers}</span>
        </div>

        {/* Course Activity */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Course Activity</h4>
          {state.courseActivity.map((course) => (
            <div key={course.courseId} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                <BookOpen className="w-3 h-3 text-gray-400" />
                <span className="text-sm text-gray-900">{course.courseName}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span>{course.activeStudents} active</span>
                <span>{course.completionsToday} completed</span>
              </div>
            </div>
          ))}
        </div>

        {/* System Metrics */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">System Performance</h4>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 bg-gray-50 rounded text-center">
              <div className="text-xs text-gray-500">CPU</div>
              <div className="text-sm font-semibold text-gray-900">{state.systemMetrics.cpuUsage}%</div>
            </div>
            <div className="p-2 bg-gray-50 rounded text-center">
              <div className="text-xs text-gray-500">Memory</div>
              <div className="text-sm font-semibold text-gray-900">{state.systemMetrics.memoryUsage}%</div>
            </div>
          </div>
        </div>

        {/* Online Students */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Online Students</h4>
          <div className="max-h-32 overflow-y-auto space-y-1">
            {state.onlineStudents.slice(0, 5).map((student) => (
              <div key={student.id} className="flex items-center gap-2 p-1">
                <img
                  src={student.avatar}
                  alt={student.name}
                  className="w-6 h-6 rounded-full"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100`;
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-gray-900 truncate">{student.name}</div>
                  <div className="text-xs text-gray-500 truncate">{student.currentActivity}</div>
                </div>
                <div className="w-2 h-2 bg-green-400 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};