// Chess piece representation
const PIECES = {
  'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
  'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
};

const SAMPLE_MOVES = [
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

// Initial board setup (FEN-like)
const INITIAL_BOARD = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

class ChessApp {
  constructor() {
    this.currentPage = 'play';
    this.selectedSquare = null;
    this.board = JSON.parse(JSON.stringify(INITIAL_BOARD));
    this.currentMove = 20; // 10 full moves
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderBoard();
    this.renderMovesList();
  }

  setupEventListeners() {
    // Navigation items
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const page = e.currentTarget.dataset.page;
        this.navigateTo(page);
      });
    });
  }

  navigateTo(page) {
    // Update nav
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.page === page) {
        btn.classList.add('active');
      }
    });

    // Update pages
    document.querySelectorAll('.page').forEach(p => {
      p.style.display = 'none';
    });
    document.getElementById(`${page}-page`).style.display = 'block';

    this.currentPage = page;

    // Update header status
    const statusEl = document.querySelector('.header-status');
    if (page === 'play') {
      statusEl.innerHTML = '<span style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--color-text-muted); background-color: var(--color-card); border: 1px solid var(--color-border); border-radius: 24px; padding: 4px 12px;"><span style="width: 6px; height: 6px; border-radius: 50%; background-color: #22c55e; animation: pulse 2s infinite;"></span>Game in progress</span>';
    } else {
      statusEl.innerHTML = '';
    }
  }

  renderBoard() {
    const boardEl = document.getElementById('chess-board');
    boardEl.innerHTML = '';

    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const square = document.createElement('div');
        square.className = 'chess-square';

        // Light/dark coloring
        const isLight = (r + f) % 2 === 0;
        square.classList.add(isLight ? 'light' : 'dark');

        // Highlight last move
        if ((r === 6 && f === 4) || (r === 4 && f === 4)) {
          square.classList.add('last-move');
        }

        // Selected square
        if (this.selectedSquare && this.selectedSquare[0] === r && this.selectedSquare[1] === f) {
          square.classList.add('selected');
        }

        // Add rank/file labels
        if (f === 0) {
          const label = document.createElement('span');
          label.className = 'rank-label';
          label.textContent = ranks[r];
          square.appendChild(label);
        }

        if (r === 7) {
          const label = document.createElement('span');
          label.className = 'file-label';
          label.textContent = files[f];
          square.appendChild(label);
        }

        // Add piece
        const piece = this.board[r][f];
        if (piece) {
          const pieceEl = document.createElement('span');
          pieceEl.className = `chess-piece ${piece === piece.toUpperCase() ? 'white' : 'black'}`;
          pieceEl.textContent = PIECES[piece];
          square.appendChild(pieceEl);
        }

        // Click handler
        square.addEventListener('click', () => this.selectSquare(r, f));

        boardEl.appendChild(square);
      }
    }
  }

  selectSquare(r, f) {
    if (this.selectedSquare && this.selectedSquare[0] === r && this.selectedSquare[1] === f) {
      this.selectedSquare = null;
    } else {
      this.selectedSquare = [r, f];
    }
    this.renderBoard();
  }

  renderMovesList() {
    const listEl = document.getElementById('moves-list');
    listEl.innerHTML = '';

    for (let i = 0; i < SAMPLE_MOVES.length; i++) {
      const move = SAMPLE_MOVES[i];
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

      // Check if moves are played or active
      const wMoveNum = moveNum * 2 - 1;
      const bMoveNum = moveNum * 2;

      if (this.currentMove >= wMoveNum) {
        wMove.classList.add('played');
      }
      if (this.currentMove === wMoveNum) {
        wMove.classList.add('active');
      }

      if (this.currentMove >= bMoveNum) {
        bMove.classList.add('played');
      }
      if (this.currentMove === bMoveNum) {
        bMove.classList.add('active');
      }

      row.appendChild(numSpan);
      row.appendChild(wMove);
      row.appendChild(bMove);
      listEl.appendChild(row);
    }

    // Update counter
    document.getElementById('current-move').textContent = Math.ceil(this.currentMove / 2);
  }
}

// Global app instance
let app = null;

function navigateTo(page) {
  if (app) {
    app.navigateTo(page);
  }
}

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
  app = new ChessApp();
});

// Add animation for pulse
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;
document.head.appendChild(style);
