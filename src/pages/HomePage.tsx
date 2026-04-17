import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, BookOpen, Settings } from 'lucide-react';
import { Difficulty } from '../types';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartGame = (difficulty: Difficulty) => {
    navigate(`/game/ai/${difficulty}`);
  };

  const handleOpenSettings = () => {
    navigate('/settings');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 游戏标题 */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-[#1a365d] mb-4">
            五子棋
          </h1>
          <p className="text-xl text-gray-600">
            经典策略游戏，挑战你的智慧
          </p>
        </div>

        {/* 开始游戏按钮 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[#1a365d] mb-4 text-center">
            开始游戏
          </h2>
          <div className="flex flex-col space-y-4 max-w-md mx-auto">
            <button
              onClick={() => handleStartGame('easy')}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#1a365d] to-[#2c5282] text-white rounded-lg hover:from-[#2c5282] hover:to-[#1a365d] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Play size={24} />
              <span className="text-lg font-medium">简单模式</span>
            </button>
            <button
              onClick={() => handleStartGame('medium')}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#1a365d] to-[#2c5282] text-white rounded-lg hover:from-[#2c5282] hover:to-[#1a365d] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Play size={24} />
              <span className="text-lg font-medium">中等模式</span>
            </button>
            <button
              onClick={() => handleStartGame('hard')}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#1a365d] to-[#2c5282] text-white rounded-lg hover:from-[#2c5282] hover:to-[#1a365d] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Play size={24} />
              <span className="text-lg font-medium">困难模式</span>
            </button>
          </div>
        </div>

        {/* 游戏规则 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[#1a365d] mb-4 text-center">
            游戏规则
          </h2>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-start space-x-4">
              <BookOpen size={24} className="text-[#d4af37] mt-1 flex-shrink-0" />
              <div>
                <p className="mb-2">
                  1. 游戏在15x15的棋盘上进行，黑白双方交替落子。
                </p>
                <p className="mb-2">
                  2. 率先在一条直线（横、竖、斜）上形成连续的五颗同色棋子者获胜。
                </p>
                <p className="mb-2">
                  3. 黑棋先行，白棋后行。
                </p>
                <p>
                  4. 点击棋盘空白处落子，不能在已有棋子的位置落子。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 设置按钮 */}
        <div className="text-center">
          <button
            onClick={handleOpenSettings}
            className="flex items-center justify-center space-x-2 mx-auto px-6 py-3 bg-[#1a365d] text-white rounded-lg hover:bg-[#2c5282] transition-all duration-300 transform hover:scale-105"
          >
            <Settings size={20} />
            <span>游戏设置</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
