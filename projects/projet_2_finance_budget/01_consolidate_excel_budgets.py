"""
=============================================================================
PROJET 2 : DASHBOARD EXÉCUTIF PERFORMANCE FINANCIÈRE & BUDGET
Script Python 01 : Consolidation & Nettoyage des Rapports Budgétaires Excel
=============================================================================
"""

import pandas as pd
import numpy as np
import os

def main():
    print("🚀 Initialisation du Projet 2 : Finance & Budget Variance...")
    
    output_dir = r"C:\Users\met00546\.gemini\antigravity\scratch\data_analyst_portfolio\projects\projet_2_finance_budget"
    os.makedirs(output_dir, exist_ok=True)
    
    regions = ['Nord', 'Sud', 'Est', 'Ouest']
    categories = ['Marketing', 'R&D', 'Opérations', 'Ventes', 'RH']
    
    records = []
    np.random.seed(101)
    
    for month in range(1, 13):
        month_str = f"2025-{month:02d}"
        for region in regions:
            for cat in categories:
                budget = float(np.random.randint(15000, 50000))
                actual = float(budget * np.random.uniform(0.85, 1.20))
                variance = float(actual - budget)
                
                records.append({
                    'period': month_str,
                    'region': region,
                    'category': cat,
                    'budget_amount': np.round(budget, 2),
                    'actual_amount': np.round(actual, 2),
                    'variance_amount': np.round(variance, 2)
                })
                
    df_budget = pd.DataFrame(records)
    csv_path = os.path.join(output_dir, "consolidated_financial_budget.csv")
    df_budget.to_csv(csv_path, index=False)
    print(f"✅ Fichier financier consolidé exporté : {csv_path}")

if __name__ == "__main__":
    main()
