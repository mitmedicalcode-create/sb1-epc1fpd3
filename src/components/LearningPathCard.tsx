import React from 'react';
import { ArrowRight, Clock, Target, BookOpen } from 'lucide-react';
import { LearningPath } from '../types/learning';

interface LearningPathCardProps {
  path: LearningPath;
  onStart: (pathId: string) => void;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800 border-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  advanced: 'bg-red-100 text-red-800 border-red-200'
};

export const LearningPathCard: React.FC<LearningPathCardProps> = ({ path, onStart }) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{path.title}</h3>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${difficultyColors[path.difficulty]}`}>
              {path.difficulty.charAt(0).toUpperCase() + path.difficulty.slice(1)}
            </span>
          </div>
        </div>
      </div>

      <p className="text-gray-700 mb-4 leading-relaxed">
        {path.description}
      </p>

      <div className="flex items-center gap-4 mb-6 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{path.estimatedTime}</span>
        </div>
        <div className="flex items-center gap-1">
          <BookOpen className="w-4 h-4" />
          <span>{path.courses.length} courses</span>
        </div>
      </div>

      <button
        onClick={() => onStart(path.id)}
        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center gap-2 font-medium"
      >
        Start Learning Path
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};