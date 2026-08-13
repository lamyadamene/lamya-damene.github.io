-- =============================================================================
-- PROJET 1 : ANALYSE DE CHURN & SEGMENTATION RFM E-COMMERCE
-- Script SQL d'Analyse Avancée (PostgreSQL / SQLite Compatible)
-- =============================================================================

-- 1. Agrégation par Client : Calcul de la Récence, Fréquence et Montant (RFM)
WITH Customer_RFM_Raw AS (
    SELECT 
        customer_id,
        MAX(order_date) AS last_order_date,
        COUNT(DISTINCT order_id) AS frequency,
        ROUND(SUM(total_amount), 2) AS monetary,
        -- Calcul du nombre de jours depuis la dernière commande (Récence)
        CAST(JULIANDAY('2026-07-01') - JULIANDAY(MAX(order_date)) AS INTEGER) AS recency_days
    FROM orders
    WHERE status = 'LIVRÉ'
    GROUP BY customer_id
),

-- 2. Attributs de Scoring RFM de 1 à 5 via Fonctions de Fenêtrage (NTILE)
RFM_Scores AS (
    SELECT 
        customer_id,
        recency_days,
        frequency,
        monetary,
        NTILE(5) OVER (ORDER BY recency_days DESC) AS r_score, -- Plus récent = Meilleur score
        NTILE(5) OVER (ORDER BY frequency ASC) AS f_score,     -- Plus fréquent = Meilleur score
        NTILE(5) OVER (ORDER BY monetary ASC) AS m_score       -- Plus dépensier = Meilleur score
    FROM Customer_RFM_Raw
),

-- 3. Classification par Segments Comportementaux (Segmentation RFM)
RFM_Segments AS (
    SELECT 
        customer_id,
        recency_days,
        frequency,
        monetary,
        r_score,
        f_score,
        m_score,
        CASE 
            WHEN r_score >= 4 AND f_score >= 4 AND m_score >= 4 THEN 'Champions (Fidèles & Fort Chiffre)'
            WHEN r_score >= 3 AND f_score >= 3 THEN 'Clients Fidèles (Acheteurs Réguliers)'
            WHEN r_score >= 4 AND f_score <= 2 THEN 'Nouveaux Clients (Aide au Premier Réachat)'
            WHEN r_score <= 2 AND f_score >= 3 AND m_score >= 3 THEN 'À Risque de Churn (Anciens Champions)'
            WHEN r_score <= 2 AND f_score <= 2 THEN 'Clients Inactifs / Perdus'
            ELSE 'Clients Moyens (Potentiel)'
        END AS rfm_segment
    FROM RFM_Scores
)

-- 4. Synthèse Décisionnelle : Répartition du Chiffre d'Affaires et Risque de Churn par Segment
SELECT 
    rfm_segment,
    COUNT(customer_id) AS nombre_clients,
    ROUND(COUNT(customer_id) * 100.0 / (SELECT COUNT(*) FROM RFM_Segments), 2) AS pct_base_clients,
    ROUND(AVG(recency_days), 1) AS recence_moyenne_jours,
    ROUND(AVG(frequency), 1) AS frequence_moyenne_achats,
    ROUND(SUM(monetary), 2) AS chiffre_affaires_total,
    ROUND(AVG(monetary), 2) AS panier_moyen_par_client
FROM RFM_Segments
GROUP BY rfm_segment
ORDER BY chiffre_affaires_total DESC;
