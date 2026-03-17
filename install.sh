#!/bin/bash

# Installation script for DietPi Browser
echo "🌐 Installation de DietPi Browser..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Installation..."
    apt update && apt install -y nodejs npm
fi

echo "✅ Node.js version: $(node --version)"

# Install dependencies
echo "📦 Installation des dépendances NPM..."
npm install

# Install Playwright Chromium
echo "🔧 Installation de Playwright Chromium..."
npx playwright install chromium

# Create alias
echo "🔗 Création de l'alias..."
echo "alias dietpi-browser='node /root/dietpi-browser/src/browser.js'" >> ~/.bashrc
source ~/.bashrc

echo ""
echo "✅ Installation terminée !"
echo ""
echo "Utilisation:"
echo "  dietpi-browser              # Démarrer avec Google"
echo "  dietpi-browser https://url  # Ouvrir une URL"
echo "  node src/browser.js --help  # Voir les options"
echo ""
