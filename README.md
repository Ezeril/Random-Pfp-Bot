<div align="center">

# 🖼️ Random PFP Bot

**Un bot Discord qui poste automatiquement des avatars et bannières aléatoires de membres dans vos salons.**

[![Discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.js.org)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)](CHANGELOG.md)

</div>

---

## 📋 Sommaire

- [Fonctionnalités](#-fonctionnalités)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Lancement](#-lancement)
- [Structure du projet](#-structure-du-projet)
- [Contribuer](#-contribuer)
- [Changelog](#-changelog)
- [Licence](#-licence)

---

## ✨ Fonctionnalités

| Fonctionnalité | Description |
|---|---|
| 📸 **Avatars aléatoires** | Poste automatiquement l'avatar d'un membre aléatoire dans le salon configuré |
| 🎨 **Bannières aléatoires** | Poste automatiquement la bannière d'un membre aléatoire dans le salon configuré |
| 🔁 **Anti-répétition** | Historique des 10 derniers membres postés pour éviter les doublons |
| ⬇️ **Formats de téléchargement** | Boutons PNG / JPG / WEBP (+ GIF si animé) directement dans l'embed |
| 🔄 **Statut rotatif** | Activité du bot qui alterne toutes les 15 secondes |
| ⚙️ **Hautement configurable** | Intervalles, couleurs, footer et salons entièrement personnalisables |

---

## 🛠️ Prérequis

- [Node.js](https://nodejs.org) **v18 ou supérieur**
- Un **token de bot Discord** (via le [Discord Developer Portal](https://discord.com/developers/applications))
- Le bot doit avoir les **intents** suivants activés dans le Developer Portal :
  - `SERVER MEMBERS INTENT`
  - `PRESENCE INTENT` *(optionnel mais recommandé)*

---

## 📦 Installation

**1. Clone le dépôt**
```bash
git clone https://github.com/Ezeril/Random-Pfp-Bot.git
cd random-pfp
```

**2. Installe les dépendances**
```bash
npm install
```

**3. Configure le fichier d'environnement**

Crée un fichier `.env` à la racine du projet :
```env
TOKEN=ton_token_discord_ici
```

**4. Configure le bot**

Édite `config.json` selon tes besoins (voir [Configuration](#-configuration)).

---

## ⚙️ Configuration

Le fichier `config.json` contrôle le comportement du bot :

```json
{
    "time": 30000,
    "time2": 30000,
    "footer": "Par Ezeril",
    "color": "#000000",
    "banner": ["ID_DU_SALON_BANNIÈRE"],
    "pfp": ["ID_DU_SALON_AVATAR"]
}
```

| Clé | Type | Description |
|---|---|---|
| `time` | `number` | Intervalle en **ms** entre chaque post d'avatar |
| `time2` | `number` | Intervalle en **ms** entre chaque post de bannière |
| `footer` | `string` | Texte affiché dans le footer des embeds |
| `color` | `string` | Couleur des embeds en hexadécimal (ex: `#5865F2`) |
| `pfp` | `string[]` | Liste des IDs de salons pour les avatars |
| `banner` | `string[]` | Liste des IDs de salons pour les bannières |

> 💡 **Astuce :** Tu peux ajouter plusieurs salons dans `pfp` et `banner`. Le bot postera dans chacun d'eux indépendamment.

### Comment obtenir un ID de salon ?

Dans Discord, active le **Mode développeur** (`Paramètres → Avancé → Mode développeur`), puis fais **clic droit** sur le salon → **Copier l'identifiant**.

---

## 🚀 Lancement

```bash
npm start
```

Le bot affichera dans la console :
```
✅ Bot Random PFP opérationnel : NomDuBot#0000
```

---

## 📁 Structure du projet

```
random-pfp/
├── .env                  # Variables d'environnement (token) — non versionné
├── config.json           # Configuration principale du bot
├── index.js              # Point d'entrée — logique principale
├── package.json          # Dépendances Node.js
├── CHANGELOG.md          # Historique des versions
├── CONTRIBUTING.md       # Guide de contribution
└── LICENSE               # Licence MIT
```

---

## 🤝 Contribuer

Les contributions sont les bienvenues ! Consulte le fichier [CONTRIBUTING.md](CONTRIBUTING.md) pour savoir comment participer.

---

## 📜 Changelog

Consulte le fichier [CHANGELOG.md](CHANGELOG.md) pour l'historique complet des versions.

---

## 📄 Licence

Ce projet est sous licence **MIT** — voir le fichier [LICENSE](LICENSE) pour les détails.

---

<div align="center">

Créé avec ❤️ par **Ezeril**

</div>
