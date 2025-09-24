import React, { useState } from 'react';
import { Trophy, Star, Award, Target, Zap, Users, Calendar, TrendingUp } from 'lucide-react';
import { achievements } from '../data/practice';
import { Achievement } from '../types/practice';

const rarityColors = {
  common: 'from-gray-400 to-gray-600',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-yellow-400 to-orange-500'
};

const rarityBorders = {
  common: 'border-gray-300',
  rare: 'border-blue-300',
  epic: 'border-purple-300',
  legendary: 'border-yellow-300'
};

const categoryIcons = {
  learning: Trophy,
  coding: Zap,
  projects: Target,
  community: Users,
  streak: Calendar
};

export const Achievements: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showUnlockedOnly, setShowUnlockedOnly] = useState(false);

  const filteredAchievements = achievements.filter(achievement => {
    const categoryMatch = selectedCategory === 'all' || achievement.category === selectedCategory;
    const unlockedMatch = !showUnlockedOnly || achievement.unlocked;
    return categoryMatch && unlockedMatch;
  });

  const stats = {
    total: achievements.length,
    unlocked: achievements.filter(a => a.unlocked).length,
    points: achievements.filter(a => a.unlocked).reduce((sum, a) => {
      const points = { common: 10, rare: 25, epic: 50, legendary: 100 };
      return sum + points[a.rarity];
    }, 0),
    level: Math.floor(achievements.filter(a => a.unlocked).length / 2) + 1
  };

  const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => {
    const IconComponent = categoryIcons[achievement.category];
    const isUnlocked = achievement.unlocked;
    
    return (
      <div className={`relative bg-white rounded-lg border-2 p-6 transition-all hover:shadow-lg ${
        isUnlocked ? rarityBorders[achievement.rarity] : 'border-gray-200'
      } ${!isUnlocked ? 'opacity-60' : ''}`}>
        {/* Rarity Indicator */}
        <div className={`absolute top-2 right-2 w-3 h-3 rounded-full bg-gradient-to-r ${rarityColors[achievement.rarity]}`} />
        
        {/* Achievement Icon */}
        <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl ${
          isUnlocked 
            ? `bg-gradient-to-r ${rarityColors[achievement.rarity]} text-white` 
            : 'bg-gray-200 text-gray-400'
        }`}>
          {isUnlocked ? achievement.icon : '🔒'}
        </div>
        
        {/* Achievement Info */}
        <div className="text-center mb-4">
          <h3 className={`font-bold text-lg mb-2 ${isUnlocked ? 'text-gray-900' : 'text-gray-500'}`}>
            {achievement.title}
          </h3>
          <p className={`text-sm ${isUnlocked ? 'text-gray-600' : 'text-gray-400'}`}>
            {achievement.description}
          </p>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{achievement.progress}/{achievement.maxProgress}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                isUnlocked 
                  ? `bg-gradient-to-r ${rarityColors[achievement.rarity]}` 
                  : 'bg-gray-400'
              }`}
              style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
            />
          </div>
        </div>
        
        {/* Category & Rarity */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1">
            <IconComponent className="w-3 h-3" />
            <span className="capitalize">{achievement.category}</span>
          </div>
          <span className={`px-2 py-1 rounded-full font-medium ${
            isUnlocked 
              ? `text-${achievement.rarity === 'legendary' ? 'yellow' : achievement.rarity === 'epic' ? 'purple' : achievement.rarity === 'rare' ? 'blue' : 'gray'}-700 bg-${achievement.rarity === 'legendary' ? 'yellow' : achievement.rarity === 'epic' ? 'purple' : achievement.rarity === 'rare' ? 'blue' : 'gray'}-100`
              : 'text-gray-500 bg-gray-100'
          }`}>
            {achievement.rarity}
          </span>
        </div>
        
        {/* Unlock Date */}
        {isUnlocked && achievement.unlockedAt && (
          <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500 text-center">
            Unlocked {achievement.unlockedAt.toLocaleDateString()}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Achievements</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Track your learning progress and unlock achievements as you master new skills
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{stats.unlocked}/{stats.total}</div>
          <div className="text-sm text-gray-600">Achievements</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{stats.points}</div>
          <div className="text-sm text-gray-600">Points</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{stats.level}</div>
          <div className="text-sm text-gray-600">Level</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {achievements.filter(a => a.unlocked && a.rarity === 'legendary').length}
          </div>
          <div className="text-sm text-gray-600">Legendary</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Categories</option>
              <option value="learning">Learning</option>
              <option value="coding">Coding</option>
              <option value="projects">Projects</option>
              <option value="community">Community</option>
              <option value="streak">Streak</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="unlocked-only"
              checked={showUnlockedOnly}
              onChange={(e) => setShowUnlockedOnly(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="unlocked-only" className="text-sm font-medium text-gray-700">
              Show unlocked only
            </label>
          </div>
          
          <div className="ml-auto text-sm text-gray-600">
            Showing {filteredAchievements.length} achievements
          </div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAchievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>

      {/* Recent Achievements */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Achievements</h2>
        <div className="space-y-3">
          {achievements
            .filter(a => a.unlocked && a.unlockedAt)
            .sort((a, b) => (b.unlockedAt?.getTime() || 0) - (a.unlockedAt?.getTime() || 0))
            .slice(0, 5)
            .map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{achievement.title}</h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
                <div className="text-right">
                  <div className={`text-xs px-2 py-1 rounded-full font-medium ${
                    achievement.rarity === 'legendary' ? 'text-yellow-700 bg-yellow-100' :
                    achievement.rarity === 'epic' ? 'text-purple-700 bg-purple-100' :
                    achievement.rarity === 'rare' ? 'text-blue-700 bg-blue-100' :
                    'text-gray-700 bg-gray-100'
                  }`}>
                    {achievement.rarity}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {achievement.unlockedAt?.toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};