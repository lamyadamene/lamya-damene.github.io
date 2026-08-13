"""
=============================================================================
PROJET 3 : MARKET INTELLIGENCE & SCRAPING DES OFFRES DATA
Script Python 01 : Extraction NLP & Scraper des Offres Data Analyst
=============================================================================
"""

import re
import pandas as pd
import numpy as np

def extract_tech_keywords(job_description):
    """
    Extrait les compétences requises dans la description d'une offre d'emploi.
    """
    skills = {
        'SQL': bool(re.search(r'\bSQL\b', job_description, re.IGNORECASE)),
        'Python': bool(re.search(r'\bPython\b', job_description, re.IGNORECASE)),
        'Pandas': bool(re.search(r'\bPandas\b', job_description, re.IGNORECASE)),
        'PowerBI': bool(re.search(r'\bPower\s?BI\b', job_description, re.IGNORECASE)),
        'Superset': bool(re.search(r'\bSuperset\b', job_description, re.IGNORECASE)),
        'Excel': bool(re.search(r'\bExcel\b', job_description, re.IGNORECASE))
    }
    return skills

def main():
    print("🚀 Initialisation du Projet 3 : Market Intelligence Data...")
    
    # Échantillon d'offres scrapées
    sample_descriptions = [
        "Recherche Data Analyst confirmé avec excellente maîtrise de SQL, Python et Power BI. Expérience sur Superset un plus.",
        "Poste Data Analyst Junior. Maîtrise d'Excel avancé (TCD) et requêtes SQL complexes exigée.",
        "Lead Data Analyst - Strong Python, Pandas, SQL, and Power BI dashboards deployment.",
        "Data Analyst Business Intelligence : SQL, Excel, et modélisation Power BI obligatoire.",
        "Modern Data Stack Analyst : SQL, Apache Superset, Python et dbt."
    ]
    
    parsed_data = []
    for idx, desc in enumerate(sample_descriptions):
        techs = extract_tech_keywords(desc)
        techs['job_id'] = f"JOB-{100 + idx}"
        parsed_data.append(techs)
        
    df_market = pd.DataFrame(parsed_data)
    print("📊 Extraction des compétences terminée avec succès.")
    print(df_market.mean(numeric_only=True) * 100)

if __name__ == "__main__":
    main()
