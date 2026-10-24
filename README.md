# 🌌 PixelThings — Studio Web 3D Interactif & Vitrine Digitale

[![Deploy to GitHub Pages](https://github.com/je-tu-il/PixelThings/actions/workflows/deploy.yml/badge.svg)](https://github.com/je-tu-il/PixelThings/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Framework](https://img.shields.io/badge/React%2019-Vite%208-blue.svg)](package.json)
[![3D Engine](https://img.shields.io/badge/Three.js-WebGL-black.svg)](https://threejs.org/)

> **PixelThings** est une expérience web 3D interactive immersive combinant Three.js, React 19 et Tailwind CSS. Elle met en scène un univers cybernétique fluide avec effets sonores Web Audio, gestionnaire de contenu en direct (Admin CMS modal) et présentation d'écosystème.

---

## 🌟 Expérience & Fonctionnalités

- 🪐 **Scène 3D Interactive (Three.js)** : Rendu WebGL temps réel avec caméra orbitale fluide, maillages géométriques réactifs au curseur et effets visuels néon.
- 🔊 **Design Sonore Web Audio (`soundEffects.ts`)** : Retours haptiques audio synthétisés nativement dans le navigateur lors des interactions et survols.
- 🛠️ **CMS & Panneau d'Administration Intégré (`AdminModal.tsx`)** : Éditeur de contenu interactif avec sauvegarde locale pour modifier les textes, études de cas et métriques à la volée.
- 📱 **Sections Responsive Modernes** :
  - **HeroSection** : Immersion 3D et appel à l'action immédiat.
  - **PixelForge & Synergy** : Présentation technique de l'écosystème produit.
  - **Metrics & Case Studies** : Chiffres clés et réalisations.
  - **Contact & Legal** : Formulaire interactif et modales conformes RGPD / CookieBanner.

---

## 🛠️ Stack Technique

- **Frontend** : React 19, TypeScript, Tailwind CSS v4, Lucide React
- **3D Engine** : Three.js
- **Build Tool** : Vite 8
- **Linter & Performance** : Oxlint
- **CI/CD** : GitHub Actions (déploiement automatisé sur GitHub Pages)

---

## 💻 Développement Local

```bash
# Cloner le projet
git clone https://github.com/je-tu-il/PixelThings.git
cd PixelThings

# Installer les dépendances
npm install --legacy-peer-deps

# Lancer le serveur local
npm run dev

# Compiler pour la production
npm run build
```

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus d'informations.
