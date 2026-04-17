// 玩家类型
export type Player = 'black' | 'white';

// 棋盘单元格状态
export type CellState = Player | null;

// 棋盘类型
export type Board = CellState[][];

// 游戏模式
export type GameMode = 'ai' | 'online';

// 难度级别
export type Difficulty = 'easy' | 'medium' | 'hard';

// 游戏状态
export type GameStatus = 'idle' | 'playing' | 'paused' | 'ended';

// 移动记录
export type Move = {
  x: number;
  y: number;
  player: Player;
  timestamp: number;
};

// 游戏历史记录
export type GameHistory = {
  id: string;
  gameDate: string;
  gameMode: GameMode;
  opponentType: string;
  difficulty?: Difficulty;
  winner: Player | 'draw';
  moves: Move[];
};

// 游戏设置
export type GameSettings = {
  difficulty: Difficulty;
  pieceStyle: 'classic' | 'modern' | 'wooden';
  theme: 'light' | 'dark' | 'wood';
};

// 位置类型
export type Position = {
  x: number;
  y: number;
};

// 获胜信息
export type WinInfo = {
  winner: Player;
  positions: Position[];
};
