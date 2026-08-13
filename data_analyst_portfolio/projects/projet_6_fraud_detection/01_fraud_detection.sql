-- =============================================================================
-- PROJET 6 : DÉTECTION D'ANOMALIES & FRAUDE SUR TRANSACTIONS (FINTECH)
-- Script SQL de Détection d'Anomalies Financières
-- =============================================================================

WITH TransactionStats AS (
    SELECT 
        account_id,
        AVG(amount) AS avg_transaction_amount,
        AVG(amount) + 3 * STDEV(amount) AS threshold_upper
    FROM transactions
    GROUP BY account_id
)
SELECT 
    t.transaction_id,
    t.account_id,
    t.transaction_date,
    t.amount,
    s.threshold_upper,
    CASE 
        WHEN t.amount > s.threshold_upper THEN 'Suspicion de Fraude (Ecart-Type > 3)'
        ELSE 'Normal'
    END AS fraud_flag
FROM transactions t
JOIN TransactionStats s ON t.account_id = s.account_id
WHERE t.amount > s.threshold_upper
ORDER BY t.amount DESC;
