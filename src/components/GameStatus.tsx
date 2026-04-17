import React from 'react';
import { useGameStore } from '../store/gameStore';

const GameStatus: React.FC = () => {
  const { currentPlayer, gameStatus, winInfo } = useGameStore();

  const getStatusText = () => {
    switch (gameStatus) {
      case 'idle':
        return '游戏未开始';
      case 'playing':
        return `当前回合: ${currentPlayer === 'black' ? '黑棋' : '白棋'}`;
      case 'paused':
        return '游戏暂停';
      case 'ended':
        if (winInfo) {
          return `游戏结束，${winInfo.winner === 'black' ? '黑棋' : '白棋'}获胜！`;
        } else {
          return '游戏结束，平局！';
        }
      default:
        return '';
    }
  };

  const getStatusColor = () => {
    switch (gameStatus) {
      case 'playing':
        return 'text-[#1a365d]';
      case 'ended':
        return 'text-[#d4af37]';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="text-center mb-4">
      <h2 className={`text-2xl font-bold ${getStatusColor()}`}>
        {getStatusText()}
      </h2>
      {winInfo && gameStatus === 'ended' && (
        <div className="mt-2 text-lg text-[#1a365d]">
          恭喜 {winInfo.winner === 'black' ? '黑棋' : '白棋'} 连成五子！
        </div>
      )}
    </div>
  );
};

export default GameStatus;
