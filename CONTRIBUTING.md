# 🤝 Guide de contribution

Merci de ton intérêt pour **Random PFP Bot** ! Toute contribution est la bienvenue, qu'il s'agisse d'une correction de bug, d'une nouvelle fonctionnalité ou d'une amélioration de la documentation.

---

## 📋 Sommaire

- [Code de conduite](#-code-de-conduite)
- [Comment contribuer](#-comment-contribuer)
- [Signaler un bug](#-signaler-un-bug)
- [Proposer une fonctionnalité](#-proposer-une-fonctionnalité)
- [Soumettre une Pull Request](#-soumettre-une-pull-request)
- [Style de code](#-style-de-code)

---

## 🧭 Code de conduite

Ce projet suit un principe simple : **sois respectueux et constructif**. Tout commentaire inutilement négatif ou irrespectueux envers les contributeurs sera ignoré ou supprimé.

---

## 🛠️ Comment contribuer

### 1. Fork le dépôt

Clique sur le bouton **Fork** en haut à droite de la page GitHub, puis clone ton fork :

```bash
git clone https://github.com/Ezeril/Random-Pfp-Bot.git
cd random-pfp
```

### 2. Crée une branche

Nomme ta branche de façon explicite selon ce que tu fais :

```bash
# Pour un correctif
git checkout -b fix/nom-du-bug

# Pour une nouvelle fonctionnalité
git checkout -b feat/nom-de-la-fonctionnalite

# Pour de la documentation
git checkout -b docs/ce-que-tu-changes
```

### 3. Effectue tes modifications

Installe les dépendances et teste tes changements localement :

```bash
npm install
npm start
```

### 4. Commit tes changements

Utilise des messages de commit clairs et en anglais ou en français :

```bash
git add .
git commit -m "feat: ajout de la commande slash /pfp"
git commit -m "fix: correction du timeout lors du fetch des membres"
git commit -m "docs: mise à jour du README"
```

### 5. Push et ouvre une Pull Request

```bash
git push origin feat/nom-de-la-fonctionnalite
```

Rends-toi ensuite sur GitHub et clique sur **New Pull Request**.

---

## 🐛 Signaler un bug

Avant d'ouvrir une issue, vérifie qu'elle n'existe pas déjà dans les [issues ouvertes](../../issues).

Pour signaler un bug, ouvre une issue en utilisant le **template Bug Report** et inclus :

- La version de Node.js utilisée (`node -v`)
- Le message d'erreur complet (console)
- Les étapes pour reproduire le problème
- Le comportement attendu vs. le comportement observé

---

## 💡 Proposer une fonctionnalité

Pour proposer une idée, ouvre une issue en utilisant le **template Feature Request**. Explique :

- Le problème que ça résout ou l'amélioration apportée
- Comment tu imagines que ça fonctionnerait
- Si possible, des exemples ou maquettes

---

## 🔀 Soumettre une Pull Request

Avant de soumettre ta PR, assure-toi que :

- [ ] Ton code fonctionne sans erreurs
- [ ] Tu n'as pas cassé les fonctionnalités existantes
- [ ] Le fichier `.env` et les tokens ne sont **jamais** inclus dans le commit
- [ ] Tu as mis à jour le `CHANGELOG.md` si nécessaire
- [ ] Ton code respecte le style existant (voir ci-dessous)

---

## ✍️ Style de code

- **Indentation** : 4 espaces
- **Langue des commentaires** : Français ou Anglais (cohérent avec le fichier)
- **`const` / `let`** : Toujours préférer `const`, `let` si réassignation nécessaire, jamais `var`
- **Gestion des erreurs** : Toujours entourer les appels Discord d'un `try/catch` ou d'un `.catch()`
- **Logs** : Utiliser `console.error()` pour les erreurs, `console.log()` pour les infos importantes

---

Merci de contribuer à ce projet ! 🚀
