import React from 'react';
import { useGameStore } from '../store/gameStore';
import { ArrowLeft, RotateCcw, Undo, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GameControls: React.FC = () => {
  const { undoMove, resetGame, gameStatus } = useGameStore();
  const navigate = useNavigate();

  const handleUndo = () => {
    undoMove();
  };

  const handleReset = () => {
    if (window.confirm('确定要重新开始游戏吗？')) {
      resetGame();
    }
  };

  const handleBack = () => {
    if (gameStatus === 'playing' && window.confirm('游戏正在进行中，确定要返回主页吗？')) {
      navigate('/');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="flex justify-center space-x-4 mt-6">
      <button
        onClick={handleUndo}
        disabled={gameStatus !== 'playing'}
        className="flex items-center space-x-2 px-4 py-2 bg-[#1a365d] text-white rounded-lg hover:bg-[#2c5282] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        <Undo size={20} />
        <span>悔棋</span>
      </button>
      <button
        onClick={handleReset}
        className="flex items-center space-x-2 px-4 py-2 bg-[#1a365d] text-white rounded-lg hover:bg-[#2c5282] transition-all duration-300 transform hover:scale-105"
      >
        <RotateCcw size={20} />
        <span>重新开始</span>
      </button>
      <button
        onClick={handleBack}
        className="flex items-center space-x-2 px-4 py-2 bg-[#1a365d] text-white rounded-lg hover:bg-[#2c5282] transition-all duration-300 transform hover:scale-105"
      >
        <Home size={20} />
        <span>返回主页</span>
      </button>
    </div>
  );
};

export default GameControls;
