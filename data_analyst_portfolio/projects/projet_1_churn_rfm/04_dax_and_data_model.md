# 📐 Modèle de Données & Formules DAX (Power BI)

Ce document présente l'architecture de la modélisation de données en **Schéma en Étoile (Star Schema)** ainsi que le dictionnaire des mesures **DAX** développées pour le projet d'Analyse de Churn & Rétention E-Commerce.

---

## 1. Modèle de Données (Star Schema)

```text
       ┌──────────────────┐
       │   DimCategory    │
       ├──────────────────┤
       │ CategoryKey (PK) │
       │ CategoryName     │
       └────────┬─────────┘
                │ 1
                │
                │ *
       ┌────────┴─────────┐        ┌──────────────────┐
       │    FactOrders    │ *    1 │   DimCustomer    │
       ├──────────────────┼────────┤──────────────────┤
       │ OrderKey (PK)    │        │ CustomerKey (PK) │
       │ CustomerKey (FK) │        │ CustomerID       │
       │ CategoryKey (FK) │        │ RFM_Segment      │
       │ OrderDate (FK)   │        └──────────────────┘
       │ Quantity         │
       │ UnitPrice        │        ┌──────────────────┐
       │ TotalAmount      │ *    1 │     DimDate      │
       └──────────────────┼────────┤──────────────────┤
                                   │ DateKey (PK)     │
                                   │ Date             │
                                   │ Year / Month     │
                                   └──────────────────┘
```

---

## 2. Dictionnaire des Mesures DAX (Power BI)

### 💰 1. Chiffre d'Affaires Total & Panier Moyen
```dax
Total Revenue = 
SUM(FactOrders[TotalAmount])

Average Order Value (AOV) = 
AVERAGEX(
    VALUES(FactOrders[OrderKey]),
    CALCULATE(SUM(FactOrders[TotalAmount]))
)
```

### 👥 2. Clients Actifs & Valeur Vie Client (LTV)
```dax
Active Customers = 
DISTINCTCOUNT(FactOrders[CustomerKey])

Customer Lifetime Value (LTV) = 
DIVIDE(
    [Total Revenue],
    [Active Customers],
    0
)
```

### 📉 3. Taux d'Attrition Client (Churn Rate %)
```dax
Active Customers Previous Period = 
CALCULATE(
    [Active Customers],
    DATEADD('DimDate'[Date], -1, MONTH)
)

Churned Customers = 
COUNTROWS(
    FILTER(
        VALUES(DimCustomer[CustomerKey]),
        ISBLANK(CALCULATE(SUM(FactOrders[TotalAmount]))) 
        && NOT(ISBLANK(CALCULATE(SUM(FactOrders[TotalAmount]), DATEADD('DimDate'[Date], -1, MONTH))))
    )
)

Churn Rate % = 
DIVIDE(
    [Churned Customers],
    [Active Customers Previous Period],
    0
)
```

### 📅 4. Croissance du Chiffre d'Affaires YoY (Year-over-Year)
```dax
Revenue PY = 
CALCULATE(
    [Total Revenue],
    SAMEPERIODLASTYEAR('DimDate'[Date])
)

Revenue Growth YoY % = 
VAR CurrentRevenue = [Total Revenue]
VAR PreviousRevenue = [Revenue PY]
RETURN
IF(
    ISBLANK(PreviousRevenue),
    BLANK(),
    DIVIDE(CurrentRevenue - PreviousRevenue, PreviousRevenue, 0)
)
```
