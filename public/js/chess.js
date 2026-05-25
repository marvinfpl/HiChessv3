class ChessGame {
  static game = null;
  static board = null;
  static moveHistory = [];
  static currentMoveIndex = 0;
  static isInitialized = false;

  static SAMPLE_MOVES = [
    { w: 'e4', b: 'e5' },
    { w: 'Nf3', b: 'Nc6' },
    { w: 'Bb5', b: 'a6' },
    { w: 'Ba4', b: 'Nf6' },
    { w: 'O-O', b: 'Be7' },
    { w: 'Re1', b: 'b5' },
    { w: 'Bb3', b: 'd6' },
    { w: 'c3', b: 'O-O' },
    { w: 'h3', b: 'Nb8' },
    { w: 'd4', b: 'Nbd7' }
  ];

  static initBoard() {
    // Prevent multiple initializations
    if (this.isInitialized) return;

    const container = document.getElementById('cg-board');
    if (!container) {
      console.error('Chessground container not found');
      return;
    }

    console.log('Initializing Chessground board...');

    try {
      // Check if libraries are loaded
      if (typeof Chess === 'undefined') {
        console.error('Chess.js not loaded');
        return;
      }
      if (typeof Chessground === 'undefined') {
        console.error('Chessground not loaded');
        return;
      }

      // Initialize Chess.js
      this.game = new Chess();
      this.playMoveHistory();

      // Initialize Chessground with proper config
      this.board = Chessground(container, {
        fen: this.game.fen(),
        orientation: 'white',
        turnColor: this.game.turn() === 'w' ? 'white' : 'black',
        movable: {
          color: this.game.turn() === 'w' ? 'white' : 'black',
          free: false,
          dests: this.getDests()
        },
        lastMove: null,
        coordinates: true,
        autoCastle: true,
        viewOnly: false,
        disableContextMenu: false,
        events: {
          move: (from, to) => this.handleMove(from, to)
        }
      });

      this.renderMovesList();
      this.setupBoardControls();
      this.isInitialized = true;

      console.log('Chessground board initialized successfully');
    } catch (error) {
      console.error('Error initializing Chessground:', error);
    }
  }

  static playMoveHistory() {
    this.moveHistory = [];
    for (let i = 0; i < this.SAMPLE_MOVES.length; i++) {
      const move = this.SAMPLE_MOVES[i];
      this.game.move(move.w);
      this.moveHistory.push(move.w);

      this.game.move(move.b);
      this.moveHistory.push(move.b);
    }
    this.currentMoveIndex = this.moveHistory.length;
  }

  static getDests() {
    const dests = {};
    const moves = this.game.moves({ verbose: true });

    for (const move of moves) {
      if (dests[move.from]) {
        dests[move.from].push(move.to);
      } else {
        dests[move.from] = [move.to];
      }
    }
    return dests;
  }

  static handleMove(from, to) {
    const move = this.game.move({ from, to, promotion: 'q' });

    if (move === null) return;

    this.moveHistory.push(move.san);
    this.currentMoveIndex = this.moveHistory.length;

    this.board.set({
      fen: this.game.fen(),
      turnColor: this.game.turn() === 'w' ? 'white' : 'black',
      lastMove: [from, to],
      movable: {
        color: this.game.turn() === 'w' ? 'white' : 'black',
        dests: this.getDests()
      }
    });

    this.renderMovesList();
  }

  static renderMovesList() {
    const listEl = document.getElementById('moves-list');
    if (!listEl) return;

    listEl.innerHTML = '';

    for (let i = 0; i < this.SAMPLE_MOVES.length; i++) {
      const move = this.SAMPLE_MOVES[i];
      const moveNum = i + 1;
      const row = document.createElement('div');
      row.className = 'move-row';

      const numSpan = document.createElement('span');
      numSpan.className = 'move-number';
      numSpan.textContent = `${moveNum}.`;

      const wMove = document.createElement('span');
      wMove.className = 'move-notation';
      wMove.textContent = move.w;

      const bMove = document.createElement('span');
      bMove.className = 'move-notation';
      bMove.textContent = move.b;

      const wMoveNum = moveNum * 2 - 1;
      const bMoveNum = moveNum * 2;

      if (this.currentMoveIndex >= wMoveNum) {
        wMove.classList.add('played');
      }
      if (this.currentMoveIndex === wMoveNum) {
        wMove.classList.add('active');
      }

      if (this.currentMoveIndex >= bMoveNum) {
        bMove.classList.add('played');
      }
      if (this.currentMoveIndex === bMoveNum) {
        bMove.classList.add('active');
      }

      row.appendChild(numSpan);
      row.appendChild(wMove);
      row.appendChild(bMove);
      listEl.appendChild(row);
    }

    document.getElementById('current-move').textContent = Math.ceil(this.currentMoveIndex / 2);
  }

  static setupBoardControls() {
    document.addEventListener('click', (e) => {
      const action = e.target.closest('[data-action]')?.dataset.action;

      if (action === 'flip-board') {
        const newOrientation = this.board.state.orientation === 'white' ? 'black' : 'white';
        this.board.set({ orientation: newOrientation });
      } else if (action === 'first-move') {
        this.goToMove(0);
      } else if (action === 'prev-move') {
        this.goToMove(Math.max(0, this.currentMoveIndex - 1));
      } else if (action === 'next-move') {
        this.goToMove(Math.min(this.moveHistory.length, this.currentMoveIndex + 1));
      } else if (action === 'last-move') {
        this.goToMove(this.moveHistory.length);
      } else if (action === 'resign') {
        alert('Game resigned');
      }
    });
  }

  static goToMove(moveIndex) {
    this.game = new Chess();
    this.currentMoveIndex = moveIndex;

    for (let i = 0; i < moveIndex; i++) {
      this.game.move(this.moveHistory[i]);
    }

    this.board.set({
      fen: this.game.fen(),
      turnColor: this.game.turn() === 'w' ? 'white' : 'black',
      lastMove: moveIndex > 0 ? this.getLastMovePair(moveIndex - 1) : null,
      movable: {
        color: 'white',
        dests: this.getDests()
      }
    });

    this.renderMovesList();
  }

  static getLastMovePair(moveIndex) {
    if (moveIndex < 0) return null;

    const gameTemp = new Chess();
    for (let i = 0; i <= moveIndex; i++) {
      gameTemp.move(this.moveHistory[i]);
    }

    const lastMove = gameTemp.history({ verbose: true }).pop();
    return lastMove ? [lastMove.from, lastMove.to] : null;
  }
}

// Wait for libraries to load and DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cg-board')) {
    ChessGame.initBoard();
  }
});


  static getDests() {
    const dests = {};
    const moves = this.game.moves({ verbose: true });

    for (const move of moves) {
      if (dests[move.from]) {
        dests[move.from].push(move.to);
      } else {
        dests[move.from] = [move.to];
      }
    }
    return dests;
  }

  static handleMove(from, to) {
    const move = this.game.move({ from, to, promotion: 'q' });

    if (move === null) return;

    this.moveHistory.push(move.san);
    this.currentMoveIndex = this.moveHistory.length;

    this.board.set({
      fen: this.game.fen(),
      turnColor: this.game.turn() === 'w' ? 'white' : 'black',
      lastMove: [from, to],
      movable: {
        color: this.game.turn() === 'w' ? 'white' : 'black',
        dests: this.getDests()
      }
    });

    this.renderMovesList();
  }

  static renderMovesList() {
    const listEl = document.getElementById('moves-list');
    if (!listEl) return;

    listEl.innerHTML = '';

    for (let i = 0; i < this.SAMPLE_MOVES.length; i++) {
      const move = this.SAMPLE_MOVES[i];
      const moveNum = i + 1;
      const row = document.createElement('div');
      row.className = 'move-row';

      const numSpan = document.createElement('span');
      numSpan.className = 'move-number';
      numSpan.textContent = `${moveNum}.`;

      const wMove = document.createElement('span');
      wMove.className = 'move-notation';
      wMove.textContent = move.w;

      const bMove = document.createElement('span');
      bMove.className = 'move-notation';
      bMove.textContent = move.b;

      const wMoveNum = moveNum * 2 - 1;
      const bMoveNum = moveNum * 2;

      if (this.currentMoveIndex >= wMoveNum) {
        wMove.classList.add('played');
      }
      if (this.currentMoveIndex === wMoveNum) {
        wMove.classList.add('active');
      }

      if (this.currentMoveIndex >= bMoveNum) {
        bMove.classList.add('played');
      }
      if (this.currentMoveIndex === bMoveNum) {
        bMove.classList.add('active');
      }

      row.appendChild(numSpan);
      row.appendChild(wMove);
      row.appendChild(bMove);
      listEl.appendChild(row);
    }

    document.getElementById('current-move').textContent = Math.ceil(this.currentMoveIndex / 2);
  }

  static setupBoardControls() {
    document.addEventListener('click', (e) => {
      const action = e.target.closest('[data-action]')?.dataset.action;

      if (action === 'flip-board') {
        this.board.set({ orientation: this.board.state.orientation === 'white' ? 'black' : 'white' });
      } else if (action === 'first-move') {
        this.goToMove(0);
      } else if (action === 'prev-move') {
        this.goToMove(Math.max(0, this.currentMoveIndex - 1));
      } else if (action === 'next-move') {
        this.goToMove(Math.min(this.moveHistory.length, this.currentMoveIndex + 1));
      } else if (action === 'last-move') {
        this.goToMove(this.moveHistory.length);
      } else if (action === 'resign') {
        alert('Game resigned');
      }
    });
  }

  static goToMove(moveIndex) {
    this.game = new Chess();
    this.currentMoveIndex = moveIndex;

    for (let i = 0; i < moveIndex; i++) {
      this.game.move(this.moveHistory[i]);
    }

    this.board.set({
      fen: this.game.fen(),
      turnColor: this.game.turn() === 'w' ? 'white' : 'black',
      lastMove: moveIndex > 0 ? this.getLastMovePair(moveIndex - 1) : null,
      movable: {
        color: 'white',
        dests: this.getDests()
      }
    });

    this.renderMovesList();
  }

  static getLastMovePair(moveIndex) {
    if (moveIndex < 0) return null;

    const gameTemp = new Chess();
    for (let i = 0; i <= moveIndex; i++) {
      gameTemp.move(this.moveHistory[i]);
    }

    const moves = gameTemp.moves({ verbose: true });
    const lastMove = moves[moves.length - 1];
    return lastMove ? [lastMove.from, lastMove.to] : null;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Will be called when navigating to play page
  if (document.getElementById('cg-board')) {
    ChessGame.initBoard();
  }
});
