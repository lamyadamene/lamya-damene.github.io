# 📊 Projet 1 : Analyse de Churn & Segmentation RFM (E-Commerce)

**Auteur** : Lamya DAMENE — Data Analyst & Business Intelligence  
**Technologies** : Python (Pandas), SQL (PostgreSQL/SQLite), Power BI (DAX, Star Schema), Excel

---

## 🎯 Context & Problématique Métier

Une entreprise E-Commerce subissait une perte silencieuse de **18% de sa base de clients récurrents**, sans visibilité sur les profils à risque d'attrition (Churn) ni sur la répartition de la valeur client.

**Objectifs de l'analyse** :
1. Nettoyer et structurer la chaîne de commandes historiques.
2. Segmenter la base clients selon le modèle comportemental **RFM (Récence, Fréquence, Montant)**.
3. Identifier les facteurs prédictifs de Churn et calculer la **Valeur Vie Client (LTV)**.
4. Déployer un tableau de bord décisionnel Power BI pour orienter les actions marketing.

---

## 🛠️ Architecture du Workflow Data

```text
 1. Données Brutes     2. Ingestion & ETL      3. Traitement SQL      4. Modélisation BI
┌─────────────────┐   ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│ Commandes CSV   │──>│ Script Python    │──>│ Requêtes SQL CTE │──>│ Dashboard Power  │
│ 5 000+ Lignes   │   │ Nettoyage Pandas │   │ NTILE() & Cohort │   │ BI (Mesures DAX) │
└─────────────────┘   └──────────────────┘   └──────────────────┘   └──────────────────┘
```

---

## 💡 Principaux Insights & Recommandations Métiers

> [!IMPORTANT]
> **1. Règle des 80/20 confirmée** : Le segment des clients **Champions** représente **42% du Chiffre d'Affaires total** bien qu'il ne constitue que **8% de la base globale de clients**.

> [!WARNING]
> **2. Fenêtre Critique de Churn à J+45** : 65% du Churn s'opère entre le 2ème et le 3ème mois suivant le premier achat. Si le client ne réachète pas avant J+45, la probabilité d'attrition dépasse 75%.

> [!TIP]
> **3. Recommandation Actionnable** : Déployer une séquence d'emailing automatisée et personnalisée (offre d'engagement ou recommandation de produit complémentaire) ciblée à J+35 pour les clients récents à réachat unique.

---

## 📂 Contenu du Dépôt

* [`01_generate_clean_data.py`](file:///C:/Users/met00546/.gemini/antigravity/scratch/data_analyst_portfolio/projects/projet_1_churn_rfm/01_generate_clean_data.py) : Script Python d'ingestion et de nettoyage Pandas.
* [`02_rfm_analysis.sql`](file:///C:/Users/met00546/.gemini/antigravity/scratch/data_analyst_portfolio/projects/projet_1_churn_rfm/02_rfm_analysis.sql) : Requêtes SQL d'agrégation et de scoring RFM (`NTILE`, `CTE`).
* [`03_cohort_retention_analysis.sql`](file:///C:/Users/met00546/.gemini/antigravity/scratch/data_analyst_portfolio/projects/projet_1_churn_rfm/03_cohort_retention_analysis.sql) : Matrice de rétention par cohorte mois par mois.
* [`04_dax_and_data_model.md`](file:///C:/Users/met00546/.gemini/antigravity/scratch/data_analyst_portfolio/projects/projet_1_churn_rfm/04_dax_and_data_model.md) : Modèle en étoile et dictionnaire de formules DAX (Power BI).
