class ChessApp {
  constructor() {
    this.currentPage = 'home';
    this.pageData = {};
    this.init();
  }

  async init() {
    try {
      await this.loadPages();
      this.setupEventListeners();
      this.navigateTo('home');
      console.log('HiChess app initialized');
    } catch (error) {
      console.error('Failed to initialize app:', error);
    }
  }

  async loadPages() {
    const pages = ['home', 'play', 'account'];
    const container = document.getElementById('pages-container');

    for (const page of pages) {
      try {
        const response = await fetch(`/api/pages/${page}`);
        if (!response.ok) throw new Error(`Failed to load ${page}`);
        const data = await response.json();
        container.insertAdjacentHTML('beforeend', data.html);
      } catch (error) {
        console.error(`Error loading page ${page}:`, error);
      }
    }
  }

  setupEventListeners() {
    // Navigation items
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const page = e.currentTarget.dataset.page;
        this.navigateTo(page);
      });
    });

    // Play button on home page
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="navigate-play"]')) {
        this.navigateTo('play');
      }
    });
  }

  navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
      p.classList.remove('active');
    });

    // Show selected page
    const pageEl = document.getElementById(`${page}-page`);
    if (pageEl) {
      pageEl.classList.add('active');
    }

    // Update nav
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.page === page) {
        btn.classList.add('active');
      }
    });

    this.currentPage = page;

    // Update header status
    const statusEl = document.querySelector('.header-status');
    if (page === 'play') {
      statusEl.innerHTML = '<span style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--color-text-muted); background-color: var(--color-card); border: 1px solid var(--color-border); border-radius: 24px; padding: 4px 12px;"><span style="width: 6px; height: 6px; border-radius: 50%; background-color: #22c55e; animation: pulse 2s infinite;"></span>Game in progress</span>';
      // Initialize Chessground board when play page is shown
      setTimeout(() => {
        if (typeof ChessGame !== 'undefined') {
          ChessGame.initBoard();
        }
      }, 100);
    } else {
      statusEl.innerHTML = '';
    }
  }
}

// Global app instance
let app = null;

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
  app = new ChessApp();
});
