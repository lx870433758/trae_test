import React, { useEffect } from 'react';
import Board from '../components/Board';
import GameStatus from '../components/GameStatus';
import GameControls from '../components/GameControls';
import { useGameStore } from '../store/gameStore';
import { useParams, useNavigate } from 'react-router-dom';
import { Difficulty, GameMode } from '../types';

const GamePage: React.FC = () => {
  const { mode = 'ai', difficulty = 'medium' } = useParams<{
    mode: GameMode;
    difficulty: Difficulty;
  }>();
  
  const navigate = useNavigate();
  const { initGame } = useGameStore();

  // 初始化游戏
  useEffect(() => {
    // 验证参数
    const validModes: GameMode[] = ['ai', 'online'];
    const validDifficulties: Difficulty[] = ['easy', 'medium', 'hard'];

    if (!validModes.includes(mode) || !validDifficulties.includes(difficulty)) {
      navigate('/');
      return;
    }

    initGame(mode, difficulty);
  }, [mode, difficulty, initGame, navigate]);

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-[#1a365d] mb-6">
          五子棋游戏
        </h1>
        
        <GameStatus />
        
        <div className="relative">
          <Board />
        </div>
        
        <GameControls />
      </div>
    </div>
  );
};

export default GamePage;
