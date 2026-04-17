import { create } from 'zustand';
import { Board, Player, GameMode, Difficulty, GameStatus, Move, GameSettings, WinInfo, Position } from '../types';

interface GameStore {
  // 游戏状态
  board: Board;
  currentPlayer: Player;
  gameStatus: GameStatus;
  gameMode: GameMode;
  difficulty: Difficulty;
  settings: GameSettings;
  moves: Move[];
  winInfo: WinInfo | null;
  aiThinking: boolean;
  
  // 游戏操作
  initGame: (mode: GameMode, difficulty: Difficulty) => void;
  makeMove: (x: number, y: number) => boolean;
  undoMove: () => void;
  resetGame: () => void;
  setSettings: (settings: Partial<GameSettings>) => void;
  setGameStatus: (status: GameStatus) => void;
  
  // AI 操作
  makeAIMove: () => void;
}

// 初始化15x15棋盘
const initBoard = (): Board => {
  return Array(15).fill(null).map(() => Array(15).fill(null));
};

// 检查胜负
const checkWin = (board: Board, x: number, y: number, player: Player): WinInfo | null => {
  const directions = [
    [1, 0],  // 水平
    [0, 1],  // 垂直
    [1, 1],  // 对角线
    [1, -1]  // 反对角线
  ];
  
  for (const [dx, dy] of directions) {
    let count = 1;
    const positions: Position[] = [{ x, y }];
    
    // 向正方向检查
    for (let i = 1; i < 5; i++) {
      const nx = x + dx * i;
      const ny = y + dy * i;
      if (nx >= 0 && nx < 15 && ny >= 0 && ny < 15 && board[ny][nx] === player) {
        count++;
        positions.push({ x: nx, y: ny });
      } else {
        break;
      }
    }
    
    // 向反方向检查
    for (let i = 1; i < 5; i++) {
      const nx = x - dx * i;
      const ny = y - dy * i;
      if (nx >= 0 && nx < 15 && ny >= 0 && ny < 15 && board[ny][nx] === player) {
        count++;
        positions.unshift({ x: nx, y: ny });
      } else {
        break;
      }
    }
    
    if (count >= 5) {
      return {
        winner: player,
        positions
      };
    }
  }
  
  return null;
};

// 检查平局
const checkDraw = (board: Board): boolean => {
  return board.every(row => row.every(cell => cell !== null));
};

// AI 评估函数
const evaluateBoard = (board: Board, player: Player): number => {
  const opponent = player === 'black' ? 'white' : 'black';
  let score = 0;
  
  // 简单的评估逻辑
  for (let y = 0; y < 15; y++) {
    for (let x = 0; x < 15; x++) {
      if (board[y][x] === player) {
        score += 1;
      } else if (board[y][x] === opponent) {
        score -= 1;
      }
    }
  }
  
  return score;
};

// Minimax 算法
const minimax = (board: Board, depth: number, maximizingPlayer: boolean, player: Player): number => {
  const opponent = player === 'black' ? 'white' : 'black';
  
  // 检查终止条件
  const winInfo = checkWin(board, 0, 0, maximizingPlayer ? player : opponent);
  if (winInfo) {
    return maximizingPlayer ? 1000 : -1000;
  }
  
  if (checkDraw(board)) {
    return 0;
  }
  
  if (depth === 0) {
    return evaluateBoard(board, player);
  }
  
  if (maximizingPlayer) {
    let maxScore = -Infinity;
    for (let y = 0; y < 15; y++) {
      for (let x = 0; x < 15; x++) {
        if (board[y][x] === null) {
          const newBoard = board.map(row => [...row]);
          newBoard[y][x] = player;
          const score = minimax(newBoard, depth - 1, false, player);
          maxScore = Math.max(maxScore, score);
        }
      }
    }
    return maxScore;
  } else {
    let minScore = Infinity;
    for (let y = 0; y < 15; y++) {
      for (let x = 0; x < 15; x++) {
        if (board[y][x] === null) {
          const newBoard = board.map(row => [...row]);
          newBoard[y][x] = opponent;
          const score = minimax(newBoard, depth - 1, true, player);
          minScore = Math.min(minScore, score);
        }
      }
    }
    return minScore;
  }
};

// AI 落子
const getAIMove = (board: Board, difficulty: Difficulty): { x: number; y: number } => {
  let bestScore = -Infinity;
  let bestMove = { x: 7, y: 7 }; // 默认落子在中心
  
  // 根据难度调整搜索深度
  const depth = difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 3;
  
  for (let y = 0; y < 15; y++) {
    for (let x = 0; x < 15; x++) {
      if (board[y][x] === null) {
        const newBoard = board.map(row => [...row]);
        newBoard[y][x] = 'white';
        const score = minimax(newBoard, depth, false, 'white');
        
        if (score > bestScore) {
          bestScore = score;
          bestMove = { x, y };
        }
      }
    }
  }
  
  return bestMove;
};

export const useGameStore = create<GameStore>((set, get) => ({
  // 初始状态
  board: initBoard(),
  currentPlayer: 'black',
  gameStatus: 'idle',
  gameMode: 'ai',
  difficulty: 'medium',
  settings: {
    difficulty: 'medium',
    pieceStyle: 'classic',
    theme: 'light'
  },
  moves: [],
  winInfo: null,
  aiThinking: false,
  
  // 初始化游戏
  initGame: (mode: GameMode, difficulty: Difficulty) => {
    set({
      board: initBoard(),
      currentPlayer: 'black',
      gameStatus: 'playing',
      gameMode: mode,
      difficulty: difficulty,
      moves: [],
      winInfo: null
    });
  },
  
  // 落子
  makeMove: (x: number, y: number) => {
    const { board, currentPlayer, gameStatus, moves } = get();
    
    if (gameStatus !== 'playing' || board[y][x] !== null) {
      return false;
    }
    
    const newBoard = board.map(row => [...row]);
    newBoard[y][x] = currentPlayer;
    
    const newMoves = [...moves, {
      x,
      y,
      player: currentPlayer,
      timestamp: Date.now()
    }];
    
    const winInfo = checkWin(newBoard, x, y, currentPlayer);
    const isDraw = checkDraw(newBoard);
    
    if (winInfo) {
      set({
        board: newBoard,
        winInfo,
        gameStatus: 'ended',
        moves: newMoves
      });
    } else if (isDraw) {
      set({
        board: newBoard,
        gameStatus: 'ended',
        moves: newMoves
      });
    } else {
      set({
        board: newBoard,
        currentPlayer: currentPlayer === 'black' ? 'white' : 'black',
        moves: newMoves
      });
      
      // 如果是AI模式且轮到AI落子
      if (get().gameMode === 'ai' && get().currentPlayer === 'white') {
        get().makeAIMove();
      }
    }
    
    return true;
  },
  
  // 悔棋
  undoMove: () => {
    const { moves, gameStatus } = get();
    
    if (gameStatus !== 'playing' || moves.length === 0) {
      return;
    }
    
    const newMoves = moves.slice(0, -1);
    const newBoard = initBoard();
    
    newMoves.forEach(move => {
      newBoard[move.y][move.x] = move.player;
    });
    
    set({
      board: newBoard,
      currentPlayer: newMoves.length % 2 === 0 ? 'black' : 'white',
      moves: newMoves,
      winInfo: null,
      gameStatus: 'playing'
    });
  },
  
  // 重置游戏
  resetGame: () => {
    const { gameMode, difficulty } = get();
    get().initGame(gameMode, difficulty);
  },
  
  // 设置游戏设置
  setSettings: (settings: Partial<GameSettings>) => {
    set(state => ({
      settings: {
        ...state.settings,
        ...settings
      },
      difficulty: settings.difficulty || state.difficulty
    }));
  },
  
  // 设置游戏状态
  setGameStatus: (status: GameStatus) => {
    set({ gameStatus: status });
  },
  
  // AI 落子
  makeAIMove: () => {
    const { board, difficulty, gameStatus } = get();
    
    if (gameStatus !== 'playing') {
      return;
    }
    
    set({ aiThinking: true });
    
    // 模拟AI思考时间
    setTimeout(() => {
      const move = getAIMove(board, difficulty);
      get().makeMove(move.x, move.y);
      set({ aiThinking: false });
    }, 500);
  }
}));
