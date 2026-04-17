import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { Difficulty } from '../types';

const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings, setSettings } = useGameStore();

  const handleDifficultyChange = (difficulty: Difficulty) => {
    setSettings({ difficulty });
  };

  const handlePieceStyleChange = (pieceStyle: 'classic' | 'modern' | 'wooden') => {
    setSettings({ pieceStyle });
  };

  const handleThemeChange = (theme: 'light' | 'dark' | 'wood') => {
    setSettings({ theme });
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-8">
          <button
            onClick={handleBack}
            className="mr-4 text-[#1a365d] hover:text-[#2c5282] transition-colors"
          >
            <Home size={24} />
          </button>
          <h1 className="text-4xl font-bold text-[#1a365d]">游戏设置</h1>
        </div>

        {/* 难度设置 */}
        <div className="bg-white rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-bold text-[#1a365d] mb-4">难度设置</h2>
          <div className="flex space-x-4">
            <button
              onClick={() => handleDifficultyChange('easy')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.difficulty === 'easy' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              简单
            </button>
            <button
              onClick={() => handleDifficultyChange('medium')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.difficulty === 'medium' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              中等
            </button>
            <button
              onClick={() => handleDifficultyChange('hard')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.difficulty === 'hard' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              困难
            </button>
          </div>
        </div>

        {/* 棋子样式设置 */}
        <div className="bg-white rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-bold text-[#1a365d] mb-4">棋子样式</h2>
          <div className="flex space-x-4">
            <button
              onClick={() => handlePieceStyleChange('classic')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.pieceStyle === 'classic' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              经典
            </button>
            <button
              onClick={() => handlePieceStyleChange('modern')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.pieceStyle === 'modern' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              现代
            </button>
            <button
              onClick={() => handlePieceStyleChange('wooden')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.pieceStyle === 'wooden' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              木质
            </button>
          </div>
        </div>

        {/* 主题设置 */}
        <div className="bg-white rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-bold text-[#1a365d] mb-4">主题设置</h2>
          <div className="flex space-x-4">
            <button
              onClick={() => handleThemeChange('light')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.theme === 'light' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              浅色
            </button>
            <button
              onClick={() => handleThemeChange('dark')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.theme === 'dark' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              深色
            </button>
            <button
              onClick={() => handleThemeChange('wood')}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${settings.theme === 'wood' ? 'bg-[#1a365d] text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              木质
            </button>
          </div>
        </div>

        {/* 保存按钮 */}
        <div className="text-center">
          <button
            onClick={handleBack}
            className="px-6 py-3 bg-[#d4af37] text-white rounded-lg hover:bg-[#c49a27] transition-all duration-300 transform hover:scale-105"
          >
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
