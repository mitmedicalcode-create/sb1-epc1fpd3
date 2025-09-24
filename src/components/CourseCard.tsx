import React from 'react';
import { Clock, Users, Star, BookOpen, Code, Zap } from 'lucide-react';
import { Course } from '../types/learning';

interface CourseCardProps {
  course: Course;
  onEnroll: (courseId: string) => void;
  onViewDetails: (courseId: string) => void;
}

const categoryIcons = {
  'ai-ml': BookOpen,
  'frontend': Code,
  'backend': Zap,
  'fullstack': Star,
  'devops': Users
};

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800'
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, onEnroll, onViewDetails }) => {
  const CategoryIcon = categoryIcons[course.category];

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Course Thumbnail */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[course.difficulty]}`}>
            {course.difficulty.charAt(0).toUpperCase() + course.difficulty.slice(1)}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
            <CategoryIcon className="w-5 h-5 text-gray-700" />
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">{course.duration}</span>
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-600">{course.lessons.length} lessons</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {course.title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {course.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {course.technologies.slice(0, 3).map((tech) => (
            <span 
              key={tech}
              className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md font-medium"
            >
              {tech}
            </span>
          ))}
          {course.technologies.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
              +{course.technologies.length - 3} more
            </span>
          )}
        </div>

        {/* Progress Bar (if enrolled) */}
        {course.enrolled && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{course.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => onViewDetails(course.id)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            View Details
          </button>
          <button
            onClick={() => onEnroll(course.id)}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              course.enrolled
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {course.enrolled ? 'Continue' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </div>
  );
};