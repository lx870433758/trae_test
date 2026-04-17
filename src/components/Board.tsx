import React, { useRef, useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { Player, Position } from '../types';

const Board: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { board, currentPlayer, gameStatus, winInfo, makeMove, aiThinking } = useGameStore();
  const [cellSize, setCellSize] = useState(30);
  const [boardSize, setBoardSize] = useState(450);

  // 计算棋盘大小和单元格大小
  useEffect(() => {
    const calculateBoardSize = () => {
      const containerWidth = window.innerWidth;
      const containerHeight = window.innerHeight;
      const maxSize = Math.min(containerWidth * 0.8, containerHeight * 0.8);
      const newCellSize = Math.floor(maxSize / 15);
      const newBoardSize = newCellSize * 15;
      setCellSize(newCellSize);
      setBoardSize(newBoardSize);
    };

    calculateBoardSize();
    window.addEventListener('resize', calculateBoardSize);
    return () => window.removeEventListener('resize', calculateBoardSize);
  }, []);

  // 绘制棋盘
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 绘制棋盘背景
    ctx.fillStyle = '#f0e6d2';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制网格线
    ctx.strokeStyle = '#8b7355';
    ctx.lineWidth = 1;

    for (let i = 0; i < 15; i++) {
      // 垂直线
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, boardSize);
      ctx.stroke();

      // 水平线
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(boardSize, i * cellSize);
      ctx.stroke();
    }

    // 绘制星位点
    const starPoints = [
      { x: 3, y: 3 },
      { x: 11, y: 3 },
      { x: 7, y: 7 },
      { x: 3, y: 11 },
      { x: 11, y: 11 }
    ];

    ctx.fillStyle = '#8b7355';
    starPoints.forEach(point => {
      ctx.beginPath();
      ctx.arc((point.x + 0.5) * cellSize, (point.y + 0.5) * cellSize, cellSize / 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // 绘制棋子
    board.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell) {
          drawPiece(ctx, x, y, cell);
        }
      });
    });

    // 绘制获胜连线
    if (winInfo) {
      drawWinLine(ctx, winInfo.positions);
    }

  }, [board, winInfo, cellSize, boardSize]);

  // 绘制棋子
  const drawPiece = (ctx: CanvasRenderingContext2D, x: number, y: number, player: Player) => {
    const centerX = (x + 0.5) * cellSize;
    const centerY = (y + 0.5) * cellSize;
    const radius = cellSize * 0.4;

    // 绘制棋子主体
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    
    if (player === 'black') {
      ctx.fillStyle = '#000000';
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 1;
    }
    
    ctx.fill();
    if (player === 'white') {
      ctx.stroke();
    }

    // 绘制棋子高光
    if (player === 'black') {
      ctx.beginPath();
      ctx.arc(centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.fill();
    }
  };

  // 绘制获胜连线
  const drawWinLine = (ctx: CanvasRenderingContext2D, positions: Position[]) => {
    if (positions.length < 2) return;

    ctx.beginPath();
    ctx.moveTo((positions[0].x + 0.5) * cellSize, (positions[0].y + 0.5) * cellSize);
    
    for (let i = 1; i < positions.length; i++) {
      ctx.lineTo((positions[i].x + 0.5) * cellSize, (positions[i].y + 0.5) * cellSize);
    }
    
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  // 处理鼠标点击事件
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameStatus !== 'playing' || aiThinking) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / cellSize);
    const y = Math.floor((e.clientY - rect.top) / cellSize);

    if (x >= 0 && x < 15 && y >= 0 && y < 15) {
      makeMove(x, y);
    }
  };

  return (
    <div className="flex justify-center items-center">
      <canvas
        ref={canvasRef}
        width={boardSize}
        height={boardSize}
        onClick={handleCanvasClick}
        className="cursor-pointer shadow-lg border-4 border-[#8b7355] rounded-md"
        style={{
          backgroundColor: '#f0e6d2',
          touchAction: 'none' // 优化触摸设备体验
        }}
      />
      {aiThinking && (
        <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-50 rounded-md">
          <div className="text-white text-2xl font-bold">AI 思考中...</div>
        </div>
      )}
    </div>
  );
};

export default Board;
