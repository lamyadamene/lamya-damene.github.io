-- =============================================================================
-- PROJET 2 : DASHBOARD EXÉCUTIF PERFORMANCE FINANCIÈRE & BUDGET
-- Script SQL d'Analyse des Écarts Budget vs Réel (PostgreSQL / Superset / SQLite)
-- =============================================================================

-- 1. Modélisation : Vue d'Agrégation Financière par Région & Période
WITH FinancialSummary AS (
    SELECT 
        region,
        period,
        SUM(budget_amount) AS total_budget,
        SUM(actual_amount) AS total_actual,
        SUM(actual_amount) - SUM(budget_amount) AS variance_amount,
        ROUND((SUM(actual_amount) - SUM(budget_amount)) * 100.0 / SUM(budget_amount), 2) AS variance_pct
    FROM financial_budget
    GROUP BY region, period
),

-- 2. Analyse YTD (Year-To-Date) et Repérage des Filiales en Surcoût
FinancialRisks AS (
    SELECT 
        region,
        ROUND(SUM(total_budget), 2) AS ytd_budget,
        ROUND(SUM(total_actual), 2) AS ytd_actual,
        ROUND(SUM(variance_amount), 2) AS ytd_variance,
        ROUND((SUM(total_actual) - SUM(total_budget)) * 100.0 / SUM(total_budget), 2) AS ytd_variance_pct,
        CASE 
            WHEN SUM(total_actual) > SUM(total_budget) THEN 'Dépassement Budgétaire (Alerte)'
            ELSE 'Sous Contrôle (Économie)'
        END AS status_budget
    FROM FinancialSummary
    GROUP BY region
)

SELECT 
    region,
    ytd_budget,
    ytd_actual,
    ytd_variance,
    ytd_variance_pct,
    status_budget
FROM FinancialRisks
ORDER BY ytd_variance DESC;
