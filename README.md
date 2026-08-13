# 📊 Data Analyst Portfolio

Ce dépôt contient le code source de votre **Site Web Portfolio Data Analyst** interactif, responsive et optimisé en mode sombre.

Le site met en valeur vos compétences avec **Python, Pandas, SQL, Excel, Power BI et Apache Superset**.

---

## 🚀 Fonctionnalités du Portfolio

* 🔍 **Filtrage dynamique par technologie** : Permet aux recruteurs d'isoler en un clic les projets utilisant `SQL`, `Python`, `Power BI`, `Apache Superset` ou `Excel`.
* 💡 **Modales d'Insights & Storytelling Métier** : Pour chaque projet, une fenêtre détaillée affiche la problématique métier, l'architecture de la pipeline, les recommandations chiffrées et l'extrait de code/requête SQL.
* ⚡ **Ultra-rapide et Responsive** : Développé en HTML5/CSS3/JavaScript pur (aucun framework lourd nécessaire, chargement instantané).
* 📈 **Statistiques & Micro-interactions** : Compteurs animés, badges stylisés et effets de survol modernes (Glassmorphic dark design).

---

## 📁 Structure du Projet

```text
data_analyst_portfolio/
├── index.html        # Structure HTML5 principale (Hero, Skills, Projets, Contact)
├── styles.css        # Design system sombre (Variables CSS, Flexbox/Grid, Responsive)
├── app.js            # Données JSON des projets, filtres et modales interactives
└── README.md         # Guide d'utilisation et de déploiement GitHub Pages
```

---

## 🌐 Comment déployer gratuitement sur GitHub Pages ?

1. **Créer un nouveau dépôt sur GitHub** :
   * Nommez-le par exemple `portfolio-data-analyst` ou `<votre-pseudo>.github.io`.

2. **Pousser le code sur GitHub** :
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio Data Analyst"
   git branch -M main
   git remote add origin https://github.com/VOTRE_USERNAME/portfolio-data-analyst.git
   git push -u origin main
   ```

3. **Activer GitHub Pages** :
   * Rendez-vous sur votre dépôt GitHub -> **Settings** -> **Pages**.
   * Sous **Build and deployment**, sélectionnez la branche `main` et le dossier `/ (root)`.
   * Cliquez sur **Save**. Votre site sera en ligne en 1 à 2 minutes à l'adresse : `https://VOTRE_USERNAME.github.io/portfolio-data-analyst/`.

---

## ➕ Comment ajouter un nouveau projet au portfolio ?

Il n'est pas nécessaire de modifier le code HTML ! Pour ajouter un nouveau projet une fois réalisé :

1. Ouvrez le fichier **`app.js`**.
2. Dans le tableau `PROJECTS_DATA`, ajoutez un nouvel objet selon ce modèle :

```javascript
{
  id: 'project-votre-projet',
  title: 'Titre de Votre Nouveau Projet',
  categories: ['sql', 'powerbi'], // Filtres : sql, python, powerbi, superset, excel
  summary: 'Résumé synthétique en 2 phrases de ce que fait le projet.',
  highlights: [
    'Résultat clé 1 (ex: Traité 100k lignes).',
    'Résultat clé 2 (ex: Réduit les coûts de 12%).'
  ],
  badges: [
    { label: 'PostgreSQL', class: 'badge-sql' },
    { label: 'Power BI', class: 'badge-powerbi' }
  ],
  githubUrl: 'https://github.com/votre-pseudo/votre-repo',
  demoUrl: 'https://novypro.com/votre-dashboard',
  details: {
    problem: "Description du problème métier résolu.",
    architecture: [
      "1. Étape 1 : Nettoyage des données...",
      "2. Étape 2 : Ingestion SQL...",
      "3. Étape 3 : Création du dashboard..."
    ],
    insights: [
      "💡 Insight 1...",
      "💡 Insight 2..."
    ],
    codeSnippet: `-- Extrait SQL ou Python
SELECT * FROM my_table;`
  }
}
```

3. Sauvegardez et effectuez un `git push`. Le nouveau projet apparaîtra automatiquement sur votre site avec son filtre et sa modale !
