# 🔒 Politique de sécurité

## ⚠️ Ne jamais exposer ton token Discord

Le fichier `.env` contenant ton token Discord ne doit **jamais** être versionné sur GitHub.

Le fichier `.gitignore` est configuré pour l'exclure automatiquement. Vérifie toujours que `.env` est bien ignoré avant de push.

En cas d'exposition accidentelle de ton token :
1. Rends-toi immédiatement sur le [Discord Developer Portal](https://discord.com/developers/applications)
2. Sélectionne ton application → **Bot** → **Reset Token**
3. Mets à jour ton fichier `.env` avec le nouveau token

---

## 🐛 Signaler une faille de sécurité

Si tu découvres une vulnérabilité dans ce projet, **n'ouvre pas d'issue publique**.

Contacte directement le créateur via Discord ou par message privé sur GitHub afin que la faille puisse être corrigée discrètement avant toute divulgation publique.

---

## ✅ Versions supportées

| Version | Supportée |
|---------|-----------|
| 1.0.x   | ✅ Oui     |

---

## 📦 Dépendances

Ce projet utilise les dépendances suivantes. Il est recommandé de les maintenir à jour :

| Package | Rôle |
|---------|------|
| `discord.js` | Bibliothèque principale pour l'API Discord |
| `dotenv` | Chargement sécurisé des variables d'environnement |

Pour vérifier les mises à jour disponibles :
```bash
npm outdated
```
