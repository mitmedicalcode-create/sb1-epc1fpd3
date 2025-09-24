import React, { useState } from 'react';
import { Save, X, Mail, User, MapPin, Calendar, Shield, CreditCard } from 'lucide-react';
import { PlatformUser } from '../types/admin';

interface UserEditorProps {
  user: PlatformUser;
  onSave: (user: PlatformUser) => void;
  onCancel: () => void;
}

export const UserEditor: React.FC<UserEditorProps> = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState<PlatformUser>({ ...user });
  const [activeTab, setActiveTab] = useState<'profile' | 'account' | 'activity'>('profile');

  const handleInputChange = (field: keyof PlatformUser, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  const handleStatusChange = (status: PlatformUser['status']) => {
    handleInputChange('status', status);
  };

  const handleSubscriptionChange = (subscription: PlatformUser['subscription']) => {
    handleInputChange('subscription', subscription);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Edit User</h2>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'profile'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Profile
        </button>
        <button
          onClick={() => setActiveTab('account')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'account'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Account
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'activity'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Activity
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="space-y-6">
          {/* Avatar and Basic Info */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={formData.avatar}
                alt={formData.name}
                className="w-24 h-24 rounded-full object-cover"
              />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <User className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile Picture</h3>
              <p className="text-sm text-gray-600 mb-3">Update user's profile image</p>
              <input
                type="url"
                value={formData.avatar}
                onChange={(e) => handleInputChange('avatar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Avatar URL"
              />
            </div>
          </div>

          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-1" />
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 inline mr-1" />
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Location
              </label>
              <input
                type="text"
                value={formData.location || ''}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="City, Country"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Join Date
              </label>
              <input
                type="date"
                value={formData.joinDate.toISOString().split('T')[0]}
                onChange={(e) => handleInputChange('joinDate', new Date(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'account' && (
        <div className="space-y-6">
          {/* Account Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Shield className="w-4 h-4 inline mr-1" />
              Account Status
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {(['active', 'inactive', 'suspended', 'banned'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`p-3 rounded-lg border-2 transition-colors ${
                    formData.status === status
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-sm font-medium capitalize">{status}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Subscription */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <CreditCard className="w-4 h-4 inline mr-1" />
              Subscription Plan
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(['free', 'premium', 'enterprise'] as const).map((subscription) => (
                <button
                  key={subscription}
                  onClick={() => handleSubscriptionChange(subscription)}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    formData.subscription === subscription
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-sm font-medium capitalize">{subscription}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {subscription === 'free' && 'Basic features'}
                    {subscription === 'premium' && 'Advanced features'}
                    {subscription === 'enterprise' && 'All features'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Account Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Level</div>
              <input
                type="number"
                value={formData.level}
                onChange={(e) => handleInputChange('level', parseInt(e.target.value) || 0)}
                className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-lg font-bold"
                min="0"
              />
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Achievements</div>
              <input
                type="number"
                value={formData.achievements}
                onChange={(e) => handleInputChange('achievements', parseInt(e.target.value) || 0)}
                className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-lg font-bold"
                min="0"
              />
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Courses Enrolled</div>
              <input
                type="number"
                value={formData.coursesEnrolled}
                onChange={(e) => handleInputChange('coursesEnrolled', parseInt(e.target.value) || 0)}
                className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-lg font-bold"
                min="0"
              />
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Courses Completed</div>
              <input
                type="number"
                value={formData.coursesCompleted}
                onChange={(e) => handleInputChange('coursesCompleted', parseInt(e.target.value) || 0)}
                className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-lg font-bold"
                min="0"
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Active</label>
              <input
                type="datetime-local"
                value={formData.lastActive.toISOString().slice(0, 16)}
                onChange={(e) => handleInputChange('lastActive', new Date(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Time Spent (minutes)</label>
              <input
                type="number"
                value={formData.totalTimeSpent}
                onChange={(e) => handleInputChange('totalTimeSpent', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
              />
            </div>
          </div>

          {/* Activity Summary */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4">Activity Summary</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{formData.coursesCompleted}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{formData.achievements}</div>
                <div className="text-sm text-gray-600">Achievements</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{formData.level}</div>
                <div className="text-sm text-gray-600">Level</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">{Math.floor(formData.totalTimeSpent / 60)}h</div>
                <div className="text-sm text-gray-600">Learning Time</div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-semibold text-gray-900 mb-4">Quick Actions</h4>
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                Send Message
              </button>
              <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                Reset Password
              </button>
              <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors">
                View Activity Log
              </button>
              <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                Suspend Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};