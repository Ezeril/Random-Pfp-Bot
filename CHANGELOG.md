# 📋 Changelog

Toutes les modifications notables de ce projet sont documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet suit le [Semantic Versioning](https://semver.org/lang/fr/).

---

## [1.0.0] — 2025-05-10

### 🎉 Version initiale

#### Ajouté
- 📸 Système de publication automatique d'avatars aléatoires de membres dans un salon configurable
- 🎨 Système de publication automatique de bannières aléatoires de membres dans un salon configurable
- 🔁 Historique anti-répétition (10 derniers membres) par salon pour les avatars et les bannières
- ⬇️ Boutons de téléchargement rapide : PNG, JPG, WEBP (et GIF si l'image est animée)
- 🔄 Système de statut rotatif toutes les 15 secondes (membres, type de contenu, crédit)
- ⚙️ Configuration centralisée via `config.json` (intervalles, couleur, footer, salons)
- 🔐 Gestion sécurisée du token via `.env` (dotenv)
- 🛡️ Gestion silencieuse des erreurs réseau (timeouts Discord ignorés proprement)
- 📡 Support multi-salons : plusieurs IDs peuvent être renseignés dans `pfp` et `banner`
