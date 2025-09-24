import React from 'react';
import { Brain, Code, Server, Cloud, Database, Zap } from 'lucide-react';

const skills = [
  {
    category: 'AI & Machine Learning',
    icon: Brain,
    skills: ['Neural Networks', 'Deep Learning', 'NLP', 'Computer Vision', 'MLOps'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    category: 'Frontend Development',
    icon: Code,
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'State Management'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    category: 'Backend Development',
    icon: Server,
    skills: ['Rust', 'Node.js', 'Python', 'API Design', 'Microservices'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    category: 'Database & Storage',
    icon: Database,
    skills: ['PostgreSQL', 'Redis', 'MongoDB', 'Vector Databases', 'Data Modeling'],
    color: 'from-orange-500 to-red-500'
  },
  {
    category: 'DevOps & Cloud',
    icon: Cloud,
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Monitoring'],
    color: 'from-indigo-500 to-purple-500'
  },
  {
    category: 'Performance & Optimization',
    icon: Zap,
    skills: ['Async Programming', 'Caching', 'Load Balancing', 'Profiling', 'Scaling'],
    color: 'from-yellow-500 to-orange-500'
  }
];

export const SkillsOverview: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Master In-Demand Skills
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Build expertise across the full technology stack with hands-on projects and real-world applications
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skillGroup) => {
          const IconComponent = skillGroup.icon;
          return (
            <div key={skillGroup.category} className="group">
              <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-r ${skillGroup.color} rounded-lg flex items-center justify-center`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{skillGroup.category}</h3>
                </div>
                
                <div className="space-y-2">
                  {skillGroup.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full" />
                      <span className="text-sm text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};