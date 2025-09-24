import React, { useState } from 'react';
import { Play, CheckCircle, Clock, Trophy, Code, Brain, Server, Zap } from 'lucide-react';
import { challenges, projects } from '../data/practice';
import { Challenge, Project } from '../types/practice';

const categoryIcons = {
  'algorithms': Code,
  'data-structures': Zap,
  'ai-ml': Brain,
  'web-dev': Code,
  'backend': Server
};

const difficultyColors = {
  easy: 'bg-green-100 text-green-800 border-green-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  hard: 'bg-red-100 text-red-800 border-red-200',
  beginner: 'bg-green-100 text-green-800 border-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  advanced: 'bg-red-100 text-red-800 border-red-200'
};

export const CodePracticeLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'challenges' | 'projects'>('challenges');
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const runCode = async () => {
    setIsRunning(true);
    setOutput('Running code...\n');
    
    // Simulate code execution
    setTimeout(() => {
      setOutput(prev => prev + 'Test Case 1: ✅ Passed\nTest Case 2: ✅ Passed\nAll tests passed! 🎉');
      setIsRunning(false);
    }, 2000);
  };

  const ChallengeCard: React.FC<{ challenge: Challenge }> = ({ challenge }) => {
    const IconComponent = categoryIcons[challenge.category];
    
    return (
      <div 
        className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer"
        onClick={() => {
          setSelectedChallenge(challenge);
          setCode(challenge.starterCode);
          setOutput('');
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <IconComponent className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${difficultyColors[challenge.difficulty]}`}>
                {challenge.difficulty}
              </span>
            </div>
          </div>
          {challenge.completed && <CheckCircle className="w-5 h-5 text-green-500" />}
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{challenge.description}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {Math.floor(challenge.timeSpent / 60)}m
          </span>
          <span className="flex items-center gap-1">
            <Trophy className="w-4 h-4" />
            {challenge.attempts} attempts
          </span>
          <span className="bg-gray-100 px-2 py-1 rounded text-xs">{challenge.language}</span>
        </div>
      </div>
    );
  };

  const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">{project.title}</h3>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${difficultyColors[project.difficulty]}`}>
              {project.difficulty}
            </span>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500 mb-1">{project.progress}% complete</div>
            <div className="w-20 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        </div>
        
        <p className="text-gray-600 mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span key={tech} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{project.estimatedTime}</span>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
            {project.progress > 0 ? 'Continue' : 'Start Project'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Code Practice Lab</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Sharpen your coding skills with interactive challenges and build real-world projects
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg max-w-md mx-auto">
        <button
          onClick={() => setActiveTab('challenges')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'challenges'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Coding Challenges
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'projects'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Projects
        </button>
      </div>

      {selectedChallenge ? (
        /* Code Editor View */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">{selectedChallenge.title}</h2>
                <button
                  onClick={() => setSelectedChallenge(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <p className="text-gray-600 mb-4">{selectedChallenge.description}</p>
              
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">Test Cases:</h3>
                {selectedChallenge.testCases.map((testCase, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded">
                    <div className="text-sm">
                      <div><strong>Input:</strong> {testCase.input}</div>
                      <div><strong>Expected:</strong> {testCase.expectedOutput}</div>
                      <div className="text-gray-600">{testCase.description}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {selectedChallenge.hints.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Hints:</h3>
                  <ul className="space-y-1">
                    {selectedChallenge.hints.map((hint, index) => (
                      <li key={index} className="text-sm text-gray-600">💡 {hint}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Code Editor</h3>
                <button
                  onClick={runCode}
                  disabled={isRunning}
                  className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  {isRunning ? 'Running...' : 'Run Code'}
                </button>
              </div>
              
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-64 p-4 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write your code here..."
              />
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Output</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm min-h-[100px] whitespace-pre-wrap">
                {output || 'Run your code to see the output...'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Challenge/Project List View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'challenges' 
            ? challenges.map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} />
              ))
            : projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
          }
        </div>
      )}
    </div>
  );
};