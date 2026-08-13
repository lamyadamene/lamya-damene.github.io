"""
=============================================================================
PROJET 1 : ANALYSE DE CHURN & SEGMENTATION RFM E-COMMERCE
Étape 1 : Script Python (Pandas & SQLite) - Génération, Nettoyage & Ingestion
=============================================================================
"""

import pandas as pd
import numpy as np
import sqlite3
import os
from datetime import datetime, timedelta

def main():
    print("🚀 Initialisation du Projet 1 : Analyse E-Commerce & RFM...")
    
    # Définir le dossier de sortie
    output_dir = r"C:\Users\met00546\.gemini\antigravity\scratch\data_analyst_portfolio\projects\projet_1_churn_rfm"
    os.makedirs(output_dir, exist_ok=True)
    
    # 1. Génération de données E-commerce réalistes
    np.random.seed(42)
    n_orders = 5000
    n_customers = 800
    
    start_date = datetime(2025, 1, 1)
    end_date = datetime(2026, 6, 30)
    time_between_dates = end_date - start_date
    
    customer_ids = [f"CUST-{1000 + i}" for i in np.random.randint(1, n_customers + 1, size=n_orders)]
    order_ids = [f"ORD-{50000 + i}" for i in range(n_orders)]
    order_dates = [start_date + timedelta(days=int(np.random.randint(0, time_between_dates.days))) for _ in range(n_orders)]
    
    categories = ['Electronique', 'Vêtements', 'Maison & Déco', 'Livres & Médias', 'Beauté & Santé']
    category_weights = [0.3, 0.25, 0.2, 0.15, 0.1]
    order_categories = np.random.choice(categories, size=n_orders, p=category_weights)
    
    quantities = np.random.randint(1, 6, size=n_orders)
    unit_prices = np.round(np.random.exponential(scale=45, size=n_orders) + 10, 2)
    statuses = np.random.choice(['LIVRÉ', 'LIVRÉ', 'LIVRÉ', 'LIVRÉ', 'ANNULÉ', 'RETOUR'], size=n_orders)
    
    df_raw = pd.DataFrame({
        'order_id': order_ids,
        'customer_id': customer_ids,
        'order_date': order_dates,
        'category': order_categories,
        'quantity': quantities,
        'unit_price': unit_prices,
        'status': statuses
    })
    
    print(f"📊 Dataset brut généré : {len(df_raw)} commandes brutes.")
    
    # 2. Nettoyage de Données avec Pandas
    df_cleaned = df_raw.copy()
    
    # Filtrer les commandes annulées/retournées pour l'analyse de chiffre d'affaires
    df_valid = df_cleaned[df_cleaned['status'] == 'LIVRÉ'].copy()
    
    # Calcul des montants
    df_valid['total_amount'] = np.round(df_valid['quantity'] * df_valid['unit_price'], 2)
    df_valid['order_date'] = pd.to_datetime(df_valid['order_date'])
    df_valid['order_month'] = df_valid['order_date'].dt.to_period('M').astype(str)
    
    # 3. Export CSV propre
    csv_path = os.path.join(output_dir, "cleaned_ecommerce_orders.csv")
    df_valid.to_csv(csv_path, index=False)
    print(f"✅ Fichier CSV exporté : {csv_path}")
    
    # 4. Ingestion dans la base de données SQLite pour l'analyse SQL
    db_path = os.path.join(output_dir, "ecommerce_db.sqlite")
    conn = sqlite3.connect(db_path)
    df_valid.to_sql("orders", conn, if_exists="replace", index=False)
    conn.close()
    print(f"🗄️ Base de données SQLite créée : {db_path}")

if __name__ == "__main__":
    main()
