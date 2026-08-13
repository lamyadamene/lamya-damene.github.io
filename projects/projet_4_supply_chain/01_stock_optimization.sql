-- =============================================================================
-- PROJET 4 : OPTIMISATION SUPPLY CHAIN & GESTION DES STOCKS
-- Script SQL d'Analyse des Délais de Livraison et Rotation des Stocks
-- =============================================================================

WITH StockRotation AS (
    SELECT 
        product_id,
        product_name,
        current_stock,
        avg_daily_sales,
        -- Calcul du nombre de jours de stock restant (Run Out Rate)
        ROUND(current_stock * 1.0 / NULLIF(avg_daily_sales, 0), 1) AS days_of_supply
    FROM inventory
)
SELECT 
    product_name,
    current_stock,
    days_of_supply,
    CASE 
        WHEN days_of_supply < 7 THEN 'Rupture Imminente (Réapprovisionner)'
        WHEN days_of_supply > 60 THEN 'Surstockage (Immobilisation de Capital)'
        ELSE 'Niveau Optimal'
    END AS stock_status
FROM StockRotation
ORDER BY days_of_supply ASC;
