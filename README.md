# DietPi Browser

🌐 Un navigateur web en ligne de commande pour DietPi avec support JavaScript complet.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-green.svg)

<div align="center">

**Créé par [Abiye Gebresilassie Enzo Emmanuel](https://github.com/abiyeenzo)**

[![GitHub](https://img.shields.io/badge/GitHub-@abiyeenzo-181717?logo=github)](https://github.com/abiyeenzo)
[![Instagram](https://img.shields.io/badge/Instagram-@abiye_enzo-E4405F?logo=instagram)](https://instagram.com/abiye_enzo)

</div>

---

## ✨ Fonctionnalités

- 🚀 **Support JavaScript complet** - Rendu des pages modernes avec Playwright/Chromium
- 📝 **Affichage Markdown** - Conversion HTML vers Markdown pour lecture CLI
- 🎨 **Colorisation syntaxique** - Titres, liens, code avec couleurs
- 🔗 **Extraction de liens** - Liste tous les liens cliquables
- 📸 **Captures d'écran** - Sauvegarde des pages en PNG
- ⌨️ **Navigation interactive** - Commandes clavier intuitives
- 🔧 **Options configurables** - Viewport, user-agent, timeout, etc.

## 📦 Installation

### Depuis le fichier .deb (Recommandé)

```bash
sudo dpkg -i dietpi-browser_1.0.0_all.deb
sudo apt-get install -f  # Si dépendances manquantes
```

### Installation manuelle

```bash
# Cloner le repository
git clone https://github.com/abiyeenzo/dietpi-browser.git
cd dietpi-browser

# Installer les dépendances
npm install

# Installer Chromium pour Playwright
npx playwright install chromium

# Créer un lien symbolique
sudo ln -s $(pwd)/src/browser.js /usr/local/bin/dietpi-browser
```

### Script d'installation automatique

```bash
chmod +x install.sh
./install.sh
```

## 🚀 Utilisation

```bash
# Démarrer le navigateur (ouvre Google par défaut)
dietpi-browser

# Ouvrir une URL spécifique
dietpi-browser https://example.com

# Avec options personnalisées
dietpi-browser https://example.com --width 1920 --height 1080 --user-agent "Mozilla/5.0"

# Voir toutes les options
dietpi-browser --help
```

## ⌨️ Commandes interactives

| Commande | Description |
|----------|-------------|
| `n` | Page suivante |
| `p` | Page précédente |
| `g` | Aller à une nouvelle URL |
| `r` | Actualiser la page |
| `l` | Afficher tous les liens |
| `s` | Prendre une capture d'écran |
| `h` | Afficher l'aide |
| `q` | Quitter le navigateur |

## 🛠️ Options de ligne de commande

| Option | Description | Défaut |
|--------|-------------|--------|
| `-j, --javascript` | Activer JavaScript | `true` |
| `-b, --block-images` | Bloquer les images | `false` |
| `-w, --width` | Largeur du viewport | `1280` |
| `-h, --height` | Hauteur du viewport | `720` |
| `-a, --user-agent` | User agent personnalisé | `DietPiBrowser/1.0` |
| `-t, --timeout` | Timeout navigation (ms) | `30000` |
| `--headless` | Mode headless | `true` |
| `--debug` | Afficher infos debug | `false` |

## 📸 Exemple de sortie

```
══════════════════════════════════════════════════════════
Wikipedia - The Free Encyclopedia
https://en.wikipedia.org/wiki/Main_Page
══════════════════════════════════════════════════════════

[Page 1/5]
──────────────────────────────────────────────────────────

# Welcome to Wikipedia

## Featured Article

**Article title here** - Description of the article...

> Quote or highlighted text

[Read more](https://example.com) → Lien externe

──────────────────────────────────────────────────────────

Commands:
  n: Next page    p: Previous page    g: Go to URL
  r: Refresh      l: Show links       s: Screenshot
  h: Help         q: Quit

Command? _
```

## 📁 Structure du projet

```
dietpi-browser/
├── src/
│   └── browser.js       # Code principal du navigateur
├── scripts/
│   └── build-deb.sh     # Script de build .deb
├── debian/              # Fichiers pour package Debian
│   ├── control
│   ├── copyright
│   └── changelog
├── package.json         # Configuration NPM
├── install.sh           # Script d'installation
├── LICENSE              # Licence MIT
└── README.md            # Ce fichier
```

## 🔧 Développement

```bash
# Installation des dépendances
npm install

# Lancer en mode debug
node src/browser.js --debug https://example.com

# Build du package .deb
npm run build-deb
```

## 📝 Licence

Ce projet est distribué sous la licence [MIT](LICENSE).

## 👤 Auteur

**Abiye Gebresilassie Enzo Emmanuel**

- GitHub: [@abiyeenzo](https://github.com/abiyeenzo)
- Instagram: [@abiye_enzo](https://instagram.com/abiye_enzo)

## 🤝 Contribuer

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add some AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 🐛 Signaler un bug

Ouvrez une issue sur [GitHub Issues](https://github.com/abiyeenzo/dietpi-browser/issues).

---

<div align="center">

**Made with ❤️ by Abiye Gebresilassie Enzo Emmanuel**

[GitHub](https://github.com/abiyeenzo) • [Instagram](https://instagram.com/abiye_enzo)

</div>
