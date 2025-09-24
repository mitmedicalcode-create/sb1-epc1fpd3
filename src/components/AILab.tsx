import React, { useState } from 'react';
import { Brain, Play, Settings, Download, Upload, Zap, TrendingUp, Database } from 'lucide-react';
import { aiModels } from '../data/practice';
import { AIModel, ModelParameter } from '../types/practice';

export const AILab: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<AIModel | null>(null);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'models' | 'create' | 'deploy'>('models');

  const startTraining = () => {
    setIsTraining(true);
    setTrainingProgress(0);
    
    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsTraining(false);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 500);
  };

  const ModelCard: React.FC<{ model: AIModel }> = ({ model }) => {
    const statusColors = {
      training: 'bg-yellow-100 text-yellow-800',
      ready: 'bg-green-100 text-green-800',
      deployed: 'bg-blue-100 text-blue-800',
      failed: 'bg-red-100 text-red-800'
    };

    return (
      <div 
        className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer"
        onClick={() => setSelectedModel(model)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{model.name}</h3>
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[model.status]}`}>
                {model.status}
              </span>
            </div>
          </div>
          {model.accuracy && (
            <div className="text-right">
              <div className="text-sm text-gray-500">Accuracy</div>
              <div className="text-lg font-bold text-green-600">{(model.accuracy * 100).toFixed(1)}%</div>
            </div>
          )}
        </div>
        
        <p className="text-gray-600 mb-4">{model.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-gray-100 px-2 py-1 rounded text-xs">{model.framework}</span>
            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">{model.type}</span>
          </div>
          <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
            Configure →
          </button>
        </div>
      </div>
    );
  };

  const ParameterControl: React.FC<{ param: ModelParameter; onChange: (value: any) => void }> = ({ param, onChange }) => {
    switch (param.type) {
      case 'number':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">{param.name}</label>
            <input
              type="number"
              value={param.value}
              onChange={(e) => onChange(parseFloat(e.target.value))}
              min={param.min}
              max={param.max}
              step="0.001"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        );
      case 'select':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">{param.name}</label>
            <select
              value={param.value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {param.options?.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        );
      case 'boolean':
        return (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={param.value}
              onChange={(e) => onChange(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700">{param.name}</label>
          </div>
        );
      default:
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">{param.name}</label>
            <input
              type="text"
              value={param.value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">AI Experimentation Lab</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Build, train, and deploy custom AI models with our intuitive interface
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg max-w-md mx-auto">
        <button
          onClick={() => setActiveTab('models')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'models'
              ? 'bg-white text-purple-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          My Models
        </button>
        <button
          onClick={() => setActiveTab('create')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'create'
              ? 'bg-white text-purple-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Create Model
        </button>
        <button
          onClick={() => setActiveTab('deploy')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'deploy'
              ? 'bg-white text-purple-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Deploy
        </button>
      </div>

      {selectedModel ? (
        /* Model Configuration View */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">{selectedModel.name}</h2>
                <button
                  onClick={() => setSelectedModel(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {selectedModel.parameters.map((param, index) => (
                  <ParameterControl
                    key={index}
                    param={param}
                    onChange={(value) => {
                      // Update parameter value
                      console.log(`Updated ${param.name} to ${value}`);
                    }}
                  />
                ))}
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={startTraining}
                  disabled={isTraining}
                  className="flex items-center gap-2 bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 disabled:opacity-50 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  {isTraining ? 'Training...' : 'Start Training'}
                </button>
                <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="w-4 h-4" />
                  Export Model
                </button>
              </div>
            </div>
            
            {isTraining && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Training Progress</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{trainingProgress.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${trainingProgress}%` }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-gray-500">Epoch</div>
                      <div className="font-semibold">{Math.floor(trainingProgress / 10)}/10</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Loss</div>
                      <div className="font-semibold">{(0.5 - trainingProgress * 0.004).toFixed(4)}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Accuracy</div>
                      <div className="font-semibold">{(0.6 + trainingProgress * 0.003).toFixed(3)}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Model Info</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-500">Type</div>
                  <div className="font-medium">{selectedModel.type}</div>
                </div>
                <div>
                  <div className="text-gray-500">Framework</div>
                  <div className="font-medium">{selectedModel.framework}</div>
                </div>
                {selectedModel.trainingData && (
                  <div>
                    <div className="text-gray-500">Training Data</div>
                    <div className="font-medium">{selectedModel.trainingData}</div>
                  </div>
                )}
                {selectedModel.accuracy && (
                  <div>
                    <div className="text-gray-500">Current Accuracy</div>
                    <div className="font-medium text-green-600">{(selectedModel.accuracy * 100).toFixed(1)}%</div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-2 text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Upload className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Upload Dataset</span>
                </button>
                <button className="w-full flex items-center gap-2 text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <TrendingUp className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">View Metrics</span>
                </button>
                <button className="w-full flex items-center gap-2 text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Zap className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Test Model</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Model List/Create/Deploy Views */
        <div>
          {activeTab === 'models' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiModels.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          )}
          
          {activeTab === 'create' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Model</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Model Name</label>
                    <input
                      type="text"
                      placeholder="Enter model name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Model Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>Classification</option>
                      <option>Regression</option>
                      <option>NLP</option>
                      <option>Computer Vision</option>
                      <option>Generative</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Framework</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>TensorFlow</option>
                      <option>PyTorch</option>
                      <option>Hugging Face</option>
                      <option>Custom</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      placeholder="Describe your model..."
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  
                  <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition-colors">
                    Create Model
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'deploy' && (
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">REST API</h3>
                  </div>
                  <p className="text-gray-600 mb-4">Deploy your model as a REST API endpoint</p>
                  <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">
                    Deploy API
                  </button>
                </div>
                
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Database className="w-5 h-5 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Batch Processing</h3>
                  </div>
                  <p className="text-gray-600 mb-4">Process large datasets in batches</p>
                  <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors">
                    Setup Batch
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};