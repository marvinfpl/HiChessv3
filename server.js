const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'HiChess' });
});

app.get('/api/pages/:page', (req, res) => {
  const page = req.params.page;
  const validPages = ['home', 'play', 'account'];

  if (!validPages.includes(page)) {
    return res.status(404).json({ error: 'Page not found' });
  }

  const filePath = path.join(__dirname, 'pages', `${page}.html`);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(404).json({ error: 'Page not found' });
    }
    res.json({ html: data });
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { url: req.url });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { error: err });
});

app.listen(PORT, () => {
  console.log(`🎮 HiChess server running at http://localhost:${PORT}`);
  console.log(`📁 Public files: ${path.join(__dirname, 'public')}`);
  console.log(`📄 Views: ${path.join(__dirname, 'views')}`);
});
