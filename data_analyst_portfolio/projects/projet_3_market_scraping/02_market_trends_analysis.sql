-- =============================================================================
-- PROJET 3 : MARKET INTELLIGENCE & SCRAPING DES OFFRES DATA
-- Script SQL d'Agrégation des Compétences du Marché de l'Emploi Data
-- =============================================================================

SELECT 
    COUNT(job_id) AS total_offres_analysees,
    ROUND(SUM(CASE WHEN sql_required = 1 THEN 1 ELSE 0 END) * 100.0 / COUNT(job_id), 2) AS pct_offres_sql,
    ROUND(SUM(CASE WHEN python_required = 1 THEN 1 ELSE 0 END) * 100.0 / COUNT(job_id), 2) AS pct_offres_python,
    ROUND(SUM(CASE WHEN powerbi_required = 1 THEN 1 ELSE 0 END) * 100.0 / COUNT(job_id), 2) AS pct_offres_powerbi,
    ROUND(SUM(CASE WHEN superset_required = 1 THEN 1 ELSE 0 END) * 100.0 / COUNT(job_id), 2) AS pct_offres_superset,
    ROUND(SUM(CASE WHEN excel_required = 1 THEN 1 ELSE 0 END) * 100.0 / COUNT(job_id), 2) AS pct_offres_excel
FROM job_market_offers;
