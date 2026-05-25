# HiChess - Structure du Projet

## Architecture

Le projet a été restructuré avec une séparation claire des pages et des ressources.

### Structure des fichiers

```
HiChessV3/
├── index.html              # Page principale (charge les pages dynamiquement)
├── pages/                  # Pages HTML séparées
│   ├── home.html           # Page d'accueil
│   ├── play.html           # Page de jeu avec Chessground
│   └── account.html        # Page compte utilisateur
├── css/                    # Feuilles de style
│   ├── main.css            # Styles généraux et navigation
│   └── pages.css           # Styles spécifiques aux pages
├── js/                     # Scripts JavaScript
│   ├── app.js              # Logique principale de l'app
│   ├── chess.js            # Intégration Chessground + Chess.js
│   └── pages/              # Scripts par page
│       ├── home.js
│       ├── play.js
│       └── account.js
└── Designs/                # Fichiers de design
```

## Technologies intégrées

### Chessground
- **CDN**: `https://cdn.jsdelivr.net/npm/chessground@9.7.2/dist/chessground.min.css`
- **JS**: `https://cdn.jsdelivr.net/npm/chessground@9.7.2/dist/chessground.min.js`
- Échiquier interactif avec drag-and-drop

### Chess.js
- **CDN**: `https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js`
- Moteur d'échecs pour valider les mouvements et gérer le jeu

## Fonctionnalités

### Page Home
- Bienvenue du joueur
- Statistiques du joueur (streak, Elo, etc.)
- Grille de statistiques (parties, taux de victoire, etc.)
- Historique des parties récentes

### Page Play
- Échiquier Chessground interactif
- Informations des joueurs (avatar, Elo, temps)
- Panneau de contrôle avec liste des coups
- Boutons de navigation (première/précédent/suivant/dernière moves)
- Boutons Flip et Resign

### Page Account
- Avatar du joueur
- Informations personnelles
- Statistiques utilisateur
- Bouton Edit Profile

## Navigation

- Navigation côté gauche avec icônes
- Changement de page dynamique
- Indicateur de page active
- Statut du jeu affiché dans l'en-tête

## Chessground Features

- Visualisation de l'échiquier avec les coordonnées
- Highlight des coups derniers
- Validation des mouvements avec Chess.js
- Navigation dans l'historique des coups
- Flip de l'échiquier (perspective noir/blanc)
