-- =============================================================================
-- PROJET 1 : ANALYSE DE CHURN & SEGMENTATION RFM E-COMMERCE
-- Script SQL d'Analyse de Cohorte et Rétention Client (Cohorts Analysis)
-- =============================================================================

-- 1. Date du premier achat par client (Date de Cohorte)
WITH FirstOrderDate AS (
    SELECT 
        customer_id,
        MIN(order_date) AS first_order_date,
        STRFTIME('%Y-%m', MIN(order_date)) AS cohort_month
    FROM orders
    WHERE status = 'LIVRÉ'
    GROUP BY customer_id
),

-- 2. Association des commandes de chaque client à sa cohorte
OrderCohorts AS (
    SELECT 
        o.customer_id,
        f.cohort_month,
        STRFTIME('%Y-%m', o.order_date) AS order_month,
        -- Calcul de l'index de cohorte (0 = Mois d'acquisition, 1 = M+1, 2 = M+2...)
        (CAST(STRFTIME('%Y', o.order_date) AS INTEGER) - CAST(STRFTIME('%Y', f.first_order_date) AS INTEGER)) * 12 +
        (CAST(STRFTIME('%m', o.order_date) AS INTEGER) - CAST(STRFTIME('%m', f.first_order_date) AS INTEGER)) AS cohort_index
    FROM orders o
    JOIN FirstOrderDate f ON o.customer_id = f.customer_id
    WHERE o.status = 'LIVRÉ'
),

-- 3. Taille initiale de chaque cohorte (Mois 0)
CohortSizes AS (
    SELECT 
        cohort_month,
        COUNT(DISTINCT customer_id) AS total_cohort_customers
    FROM FirstOrderDate
    GROUP BY cohort_month
)

-- 4. Matrice de Rétention Client Mois par Mois
SELECT 
    c.cohort_month,
    cs.total_cohort_customers AS taille_initiale_cohorte,
    c.cohort_index AS mois_apres_acquisition,
    COUNT(DISTINCT c.customer_id) AS clients_actifs,
    ROUND(COUNT(DISTINCT c.customer_id) * 100.0 / cs.total_cohort_customers, 2) AS taux_retention_pct
FROM OrderCohorts c
JOIN CohortSizes cs ON c.cohort_month = cs.cohort_month
GROUP BY c.cohort_month, cs.total_cohort_customers, c.cohort_index
ORDER BY c.cohort_month ASC, c.cohort_index ASC;
