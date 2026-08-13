"""
=============================================================================
PROJET 5 : PEOPLE ANALYTICS & PRÉDICTION DE LA RÉTENTION RH
Script Python 01 : Analyse du Taux de Turnover & Ancienneté
=============================================================================
"""

import pandas as pd
import numpy as np

def analyze_hr_retention():
    print("🚀 Initialisation du Projet 5 : People Analytics & RH...")
    
    # Données simulées d'employés
    np.random.seed(88)
    n_emp = 400
    
    df_hr = pd.DataFrame({
        'emp_id': [f"EMP-{i}" for i in range(1, n_emp + 1)],
        'department': np.random.choice(['Ventes', 'IT', 'Marketing', 'RH', 'Support'], size=n_emp),
        'tenure_years': np.round(np.random.exponential(scale=3, size=n_emp) + 0.5, 1),
        'satisfaction_score': np.random.randint(1, 11, size=n_emp),
        'has_left': np.random.choice([0, 1], size=n_emp, p=[0.82, 0.18])
    })
    
    turnover_rate = df_hr['has_left'].mean() * 100
    print(f"📊 Taux de Turnover Global : {turnover_rate:.2f}%")
    
    dept_turnover = df_hr.groupby('department')['has_left'].mean() * 100
    print("📊 Turnover par Département :")
    print(dept_turnover)

if __name__ == "__main__":
    analyze_hr_retention()
