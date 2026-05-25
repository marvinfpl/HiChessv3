# 🎮 HiChess - Minimalist Chess App

Application d'échecs minimaliste construite avec **Express** + **Chessground** + **Chess.js**

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 14+ ([installer](https://nodejs.org))

### Installation & Lancement

```bash
# Installer les dépendances
npm install

# Démarrer le serveur
npm start

# Ou utiliser le script
./start.sh
```

Accédez à: **http://localhost:3000**

## 🎮 Fonctionnalités

### 🏠 Home
- Statistiques du joueur
- Historique des parties
- Streak et Elo

### ♟️ Play
- Échiquier interactif **Chessground**
- Drag & drop des pièces
- Navigation dans l'historique des coups
- Flip du plateau
- Liste des mouvements

### 👤 Account
- Profil utilisateur
- Informations personnelles

## 📁 Structure

```
HiChessV3/
├── server.js              # Serveur Express
├── package.json           # Dépendances npm
├── public/                # Fichiers statiques
│   ├── css/               # Feuilles de style
│   └── js/                # JavaScript frontend
├── views/                 # Templates EJS
├── pages/                 # HTML des pages
└── README.md              # Cette documentation
```

## 🛠️ Commandes

```bash
npm start          # Démarrer le serveur
npm run dev        # Mode développement (rechargement auto)
./start.sh         # Script de démarrage rapide
./manage-server.sh # Gestionnaire de serveur (status/start/stop/restart)
```

## 🔌 API Endpoints

| Route | Description |
|-------|-------------|
| `GET /` | App principale |
| `GET /api/pages/home` | JSON page home |
| `GET /api/pages/play` | JSON page play |
| `GET /api/pages/account` | JSON page account |

## 📝 Configuration

### Changer le Port

```bash
PORT=8080 npm start
```

## 🐛 Debugging

```bash
# Voir les logs en temps réel
npm start

# Voir les logs sauvegardés
tail -f /tmp/hichess.log
```

## 🛑 Arrêter le Serveur

```bash
# Ctrl + C dans le terminal
# Ou
pkill node
```

## 📦 Dépendances

- **Express** 4.18.2 - Framework web
- **EJS** 3.1.9 - Template engine
- **Chessground** 9.7.2 - Échiquier interactif (CDN)
- **Chess.js** 1.0.0-beta.8 - Moteur d'échecs (CDN)

## 📚 Technologies

- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Backend**: Node.js, Express
- **Rendering**: EJS templates
- **Chess Engine**: Chess.js
- **UI Board**: Chessground

## ✨ Features Implémentés

✅ Rendu serveur avec EJS
✅ API JSON pour les pages
✅ Échiquier interactif Chessground
✅ Validation des coups avec Chess.js
✅ Navigation dynamique sans rechargement
✅ Design responsive minimaliste
✅ Gestion des erreurs 404/500

## 🎯 Version

1.0.0

## 📄 Licence

ISC

---

**Développé avec ♥️ pour les amateurs d'échecs**
