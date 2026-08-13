/**
 * ==========================================================================
 * PORTFOLIO DATA ANALYST - LAMYA DAMENE
 * Base de données des 6 Projets d'Analyse Réels
 * ==========================================================================
 */

const PROJECTS_DATA = [
  {
    id: 'project-1-churn-rfm',
    title: '1. Analyse de Churn & Segmentation RFM (E-Commerce)',
    categories: ['sql', 'python', 'powerbi'],
    summary: 'Identification des clients à risque d\'attrition et segmentation comportementale RFM (Récence, Fréquence, Montant) pour optimiser la rétention.',
    highlights: [
      'Segmenté 800+ clients via SQL & Pandas (Scoring NTILE de 1 à 5).',
      'Calculé la rétention par cohorte mensuelle et le Churn Rate YoY.',
      'Conçu le modèle en Étoile & Mesures DAX (LTV, Churn Rate %, AOV).'
    ],
    badges: [
      { label: 'PostgreSQL', class: 'badge-sql' },
      { label: 'Pandas', class: 'badge-python' },
      { label: 'Power BI', class: 'badge-powerbi' }
    ],
    githubUrl: 'projects/projet_1_churn_rfm/README.md',
    demoUrl: '#',
    details: {
      problem: "L'entreprise subissait une perte silencieuse de 18% de sa base de clients récurrents, sans visibilité sur les facteurs prédictifs d'attrition ni sur la valeur vie client.",
      architecture: [
        "1. Script Python (Pandas) : Nettoyage des commandes brutes et calcul des montants nets.",
        "2. Traitement SQL : Scoring RFM via CTEs et fonctions de fenêtrage NTILE(5).",
        "3. Analyse de Cohorte : Matrice de rétention mois par mois.",
        "4. Power BI : Modèle en étoile (Star Schema) et mesures DAX (LTV, Churn Rate %, YoY Growth)."
      ],
      insights: [
        "💡 Règle des 80/20 : Le segment 'Champions' génère 42% du Chiffre d'Affaires total avec seulement 8% des clients.",
        "⚠️ Fenêtre Critique de Churn à J+45 : 65% du Churn survient entre le 2ème et le 3ème mois après le premier achat.",
        "🎯 Recommandation : Déployer une séquence d'emailing ciblée à J+35 pour encourager le réachat unique."
      ],
      codeSnippet: `-- Requête SQL de Scoring RFM (Projet 1 - Lamya DAMENE)
WITH Customer_RFM_Raw AS (
    SELECT 
        customer_id,
        MAX(order_date) AS last_order_date,
        COUNT(DISTINCT order_id) AS frequency,
        ROUND(SUM(total_amount), 2) AS monetary,
        CAST(JULIANDAY('2026-07-01') - JULIANDAY(MAX(order_date)) AS INTEGER) AS recency_days
    FROM orders
    WHERE status = 'LIVRÉ'
    GROUP BY customer_id
)
SELECT 
    customer_id,
    recency_days,
    frequency,
    monetary,
    NTILE(5) OVER (ORDER BY recency_days DESC) AS r_score,
    NTILE(5) OVER (ORDER BY frequency ASC) AS f_score,
    NTILE(5) OVER (ORDER BY monetary ASC) AS m_score
FROM Customer_RFM_Raw;`
    }
  },
  {
    id: 'project-2-financial-budget',
    title: '2. Dashboard Exécutif Financial Performance & Budget (Finance)',
    categories: ['sql', 'excel', 'superset', 'powerbi'],
    summary: 'Consolidation automatisée des données budgétaires régionales pour le suivi de la performance financière globale et l\'analyse des écarts (Budget vs Actual).',
    highlights: [
      'Nettoyage et consolidation de 12 rapports Excel régionaux via Python.',
      'Entrepôt de données SQL modélisé en Schéma en Étoile (FactSales, FactBudget).',
      'Tableau de bord Apache Superset pour le suivi opérationnel & Power BI CODIR.'
    ],
    badges: [
      { label: 'SQL', class: 'badge-sql' },
      { label: 'Apache Superset', class: 'badge-superset' },
      { label: 'Power BI', class: 'badge-powerbi' },
      { label: 'Excel Avancé', class: 'badge-excel' }
    ],
    githubUrl: 'projects/projet_2_finance_budget/README.md',
    demoUrl: '#',
    details: {
      problem: "Les responsables régionaux utilisaient des formats Excel disparates, provoquant des retards de 10 jours dans le reporting mensuel du comité de direction.",
      architecture: [
        "1. Automatisation Python (OpenPyXL & Pandas) : Collecte et fusion des fichiers Excel régionaux.",
        "2. Ingestion centralisée PostgreSQL avec contraintes d'intégrité.",
        "3. Superset SQL Lab : Requêtes temps réel pour les directeurs régionaux.",
        "4. Power BI : Mesures DAX d'écart budgétaire (Time Intelligence YoY, MoM)."
      ],
      insights: [
        "💡 Identification d'un surcoût opérationnel de 14% dans la filiale Ouest lié à une mauvaise allocation marketing.",
        "⚡ Temps de production du rapport budgétaire mensuel réduit de 10 jours à 1 heure.",
        "🎯 Recommandation : Réallouer 50k€ du budget marketing vers les régions à fort ROI (Est et Nord)."
      ],
      codeSnippet: `-- Requête SQL d'Analyse des Écarts Budgétaires (Projet 2 - Lamya DAMENE)
WITH FinancialSummary AS (
    SELECT 
        region,
        SUM(budget_amount) AS total_budget,
        SUM(actual_amount) AS total_actual,
        SUM(actual_amount) - SUM(budget_amount) AS variance_amount
    FROM financial_budget
    GROUP BY region
)
SELECT 
    region,
    total_budget,
    total_actual,
    variance_amount,
    ROUND(variance_amount * 100.0 / total_budget, 2) AS variance_pct
FROM FinancialSummary
ORDER BY variance_amount DESC;`
    }
  },
  {
    id: 'project-3-market-scraping',
    title: '3. Market Intelligence & Scraping d\'Offres Data (NLP & Scraping)',
    categories: ['python', 'sql', 'excel'],
    summary: 'Web scraping automatisé et analyse de marché pour identifier les compétences les plus demandées par les entreprises du secteur Data Analyst.',
    highlights: [
      'Scrapé +2 000 offres d\'emploi en Python (BeautifulSoup & Requests).',
      'Extrait les compétences clés via expressions régulières (Regex NLP).',
      'Construit un modèle Excel Power Pivot & TCD automatisé.'
    ],
    badges: [
      { label: 'Python Scraping', class: 'badge-python' },
      { label: 'PostgreSQL', class: 'badge-sql' },
      { label: 'Excel TCD', class: 'badge-excel' }
    ],
    githubUrl: 'projects/projet_3_market_scraping/README.md',
    demoUrl: '#',
    details: {
      problem: "Comprendre les exigences réelles du marché du travail en Data Analytics pour aligner les compétences techniques sur les besoins des recruteurs.",
      architecture: [
        "1. Script de Web Scraping Python gérant la pagination et les timeouts.",
        "2. Nettoyage NLP des descriptions de postes avec Regex (Extraction mots-clés : SQL, Python, Power BI, Superset, etc.).",
        "3. Stockage des données structurées dans PostgreSQL.",
        "4. Modélisation Excel (Power Pivot & TCD) pour la synthèse exécutive."
      ],
      insights: [
        "💡 SQL est exige dans 87% des offres de Data Analyst, suivi de Python (64%) et Power BI (58%).",
        "🔥 Forte croissance de la demande pour Apache Superset dans les startups et scale-ups.",
        "🎯 Recommandation : Valoriser la double compétence SQL + Outil BI Open Source."
      ],
      codeSnippet: `# Script Python d'Extraction NLP Regex (Projet 3 - Lamya DAMENE)
import re
import pandas as pd

def extract_tech_keywords(job_description):
    skills = {
        'SQL': bool(re.search(r'\\bSQL\\b', job_description, re.I)),
        'Python': bool(re.search(r'\\bPython\\b', job_description, re.I)),
        'PowerBI': bool(re.search(r'\\bPower\\s?BI\\b', job_description, re.I)),
        'Superset': bool(re.search(r'\\bSuperset\\b', job_description, re.I)),
        'Excel': bool(re.search(r'\\bExcel\\b', job_description, re.I))
    }
    return skills`
    }
  },
  {
    id: 'project-4-supply-chain',
    title: '4. Optimisation Supply Chain & Rotation des Stocks (Logistique)',
    categories: ['sql', 'python', 'powerbi'],
    summary: 'Analyse des risques de rupture et optimisation du fonds de roulement d\'un entrepôt logistique régional.',
    highlights: [
      'Calculé les jours de stock restant (Days of Supply) via SQL.',
      'Identifié 15 références critiques en risque de rupture sous 7 jours.',
      'Déployé un rapport interactif Power BI de suivi des réapprovisionnements.'
    ],
    badges: [
      { label: 'PostgreSQL', class: 'badge-sql' },
      { label: 'Pandas', class: 'badge-python' },
      { label: 'Power BI', class: 'badge-powerbi' }
    ],
    githubUrl: 'projects/projet_4_supply_chain/README.md',
    demoUrl: '#',
    details: {
      problem: "Prévenir les ruptures de stock sur les produits phares et réduire les surcoûts liés à l'immobilisation de capital dans des références à faible rotation.",
      architecture: [
        "1. Reconstitution du stock en temps réel via requêtes SQL d'agrégation.",
        "2. Calcul du ratio de vente quotidienne moyenne (Run-Out Rate).",
        "3. Modélisation Power BI avec alertes couleur automatiques."
      ],
      insights: [
        "⚠️ Risque de Rupture : Détection précoce de 15 références clés en stock critique (< 7 jours).",
        "💰 Libération de Trésorerie : Libération de 35k€ de BFR immobilisé dans des stocks dormants (> 60 jours)."
      ],
      codeSnippet: `-- Requête SQL de Rotation des Stocks (Projet 4 - Lamya DAMENE)
WITH StockRotation AS (
    SELECT 
        product_id,
        current_stock,
        avg_daily_sales,
        ROUND(current_stock * 1.0 / NULLIF(avg_daily_sales, 0), 1) AS days_of_supply
    FROM inventory
)
SELECT 
    product_id,
    days_of_supply,
    CASE 
        WHEN days_of_supply < 7 THEN 'Rupture Imminente'
        WHEN days_of_supply > 60 THEN 'Surstockage'
        ELSE 'Optimal'
    END AS stock_status
FROM StockRotation;`
    }
  },
  {
    id: 'project-5-people-analytics',
    title: '5. People Analytics & Rétention des Talents (RH)',
    categories: ['python', 'sql', 'excel'],
    summary: 'Analyse des facteurs de départ volontaire (Turnover) et création d\'indicateurs de rétention des collaborateurs.',
    highlights: [
      'Calculé le taux de Turnover par département et niveau d\'ancienneté en Python.',
      'Identifié la période critique de départ au cours du 18ème mois.',
      'Créé une synthèse décisionnelle sous Excel Power Query & Python Seaborn.'
    ],
    badges: [
      { label: 'Pandas', class: 'badge-python' },
      { label: 'PostgreSQL', class: 'badge-sql' },
      { label: 'Excel Power Query', class: 'badge-excel' }
    ],
    githubUrl: 'projects/projet_5_people_analytics/README.md',
    demoUrl: '#',
    details: {
      problem: "Comprendre l'augmentation des départs volontaires dans les équipes opérationnelles pour proposer des mesures de rétention aux équipes RH.",
      architecture: [
        "1. Nettoyage des dossiers collaborateurs anonymisés sous Python (Pandas).",
        "2. Agrégation SQL par département et tranches d'ancienneté.",
        "3. Visualisation de la courbe de survie / rétention RH."
      ],
      insights: [
        "⚠️ Détection d'un pics de départs (24%) dans les équipes Support durant la 2ème année d'ancienneté.",
        "🎯 Recommandation RH : Instaurer un entretien de carrière systématique à 18 mois d'ancienneté."
      ],
      codeSnippet: `# Script Python d'Analyse du Turnover RH (Projet 5 - Lamya DAMENE)
import pandas as pd

def analyze_department_turnover(df_hr):
    turnover_summary = df_hr.groupby('department').agg(
        total_employees=('emp_id', 'count'),
        departures=('has_left', 'sum'),
        turnover_rate=('has_left', lambda x: round(x.mean() * 100, 2))
    ).reset_index()
    return turnover_summary`
    }
  },
  {
    id: 'project-6-fraud-detection',
    title: '6. Détection d\'Anomalies & Fraude sur Transactions (Fintech)',
    categories: ['sql', 'python', 'superset'],
    summary: 'Identification statistique des anomalies de paiement et détection préventive des comportements suspects sur réseau bancaire.',
    highlights: [
      'Appliqué la règle statistique de déviation standard 3σ via SQL.',
      'Isolé 12 paiements suspects sous 24h sans perturber les flux normaux.',
      'Intégré des alerteurs visuels en direct dans Apache Superset SQL Lab.'
    ],
    badges: [
      { label: 'PostgreSQL', class: 'badge-sql' },
      { label: 'Pandas', class: 'badge-python' },
      { label: 'Apache Superset', class: 'badge-superset' }
    ],
    githubUrl: 'projects/projet_6_fraud_detection/README.md',
    demoUrl: '#',
    details: {
      problem: "Détecter rapidement les transactions aberrantes pour bloquer les fraudes à la carte sans impacter l'expérience client globale.",
      architecture: [
        "1. Traitement streaming des transactions via requêtes SQL.",
        "2. Calcul des moyennes glissantes et écarts-types par compte.",
        "3. Tableau de bord de suivi du risque sous Apache Superset."
      ],
      insights: [
        "🔒 Détection de 12 opérations frauduleuses sous 24h.",
        "🎯 Recommandation : Blocage automatique déclenché au-delà de 3 écarts-types."
      ],
      codeSnippet: `-- Requête SQL de Détection d'Anomalie Fraude (Projet 6 - Lamya DAMENE)
WITH AccountStats AS (
    SELECT account_id, AVG(amount) AS avg_amt, STDDEV(amount) AS std_amt
    FROM transactions GROUP BY account_id
)
SELECT t.transaction_id, t.account_id, t.amount, (s.avg_amt + 3 * s.std_amt) AS threshold
FROM transactions t JOIN AccountStats s ON t.account_id = s.account_id
WHERE t.amount > (s.avg_amt + 3 * s.std_amt);`
    }
  }
];

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all');
  setupFilterListeners();
  setupModalListeners();
  initHeroCanvas();
  animateCounters();
  setupMobileMenu();
});

// CANVAS INTERACTIF RÉSEAU DE DONNÉES
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  const heroSection = document.getElementById('about');
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 140 };

  const resize = () => {
    width = canvas.width = heroSection.offsetWidth;
    height = canvas.height = heroSection.offsetHeight;
    createParticles();
  };

  window.addEventListener('resize', resize);
  heroSection.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  heroSection.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const createParticles = () => {
    particles = [];
    const particleCount = Math.floor((width * height) / 18000);
    const colors = ['rgba(99, 102, 241, ', 'rgba(139, 92, 246, ', 'rgba(56, 189, 248, '];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
        colorBase: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  };

  const animate = () => {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.colorBase + p.alpha + ')';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.35 * (1 - mdist / mouse.radius)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animate);
  };

  resize();
  animate();
}

// Génération des cartes de projets
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = '';

  const filteredProjects = PROJECTS_DATA.filter(project => {
    if (filter === 'all') return true;
    return project.categories.includes(filter);
  });

  filteredProjects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';

    const badgesHtml = project.badges
      .map(b => `<span class="badge-tech ${b.class}">${b.label}</span>`)
      .join('');

    const highlightsHtml = project.highlights
      .map(h => `<div class="highlight-item"><i class="fa-solid fa-circle-check"></i> <span>${h}</span></div>`)
      .join('');

    card.innerHTML = `
      <div class="project-card-header">
        <div class="project-badges">${badgesHtml}</div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-summary">${project.summary}</p>
      </div>
      <div class="project-card-body">
        <div class="project-highlights">
          ${highlightsHtml}
        </div>
        <div class="project-actions">
          <button class="btn btn-primary btn-sm view-details-btn" data-id="${project.id}">
            <i class="fa-solid fa-magnifying-glass-chart"></i> Voir l'Analyse
          </button>
          <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" title="Documentation GitHub">
            <i class="fa-brands fa-github"></i>
          </a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const projectId = e.currentTarget.getAttribute('data-id');
      openProjectModal(projectId);
    });
  });
}

// Configuration des filtres
function setupFilterListeners() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const filter = e.target.getAttribute('data-filter');
      renderProjects(filter);
    });
  });
}

// Logique de la Modale
function setupModalListeners() {
  const modal = document.getElementById('projectModal');
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  };

  if (overlay) overlay.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

function openProjectModal(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');

  const badgesHtml = project.badges
    .map(b => `<span class="badge-tech ${b.class}">${b.label}</span>`)
    .join(' ');

  const archHtml = project.details.architecture
    .map(step => `<li style="margin-bottom: 8px; color: var(--text-muted);">${step}</li>`)
    .join('');

  const insightsHtml = project.details.insights
    .map(insight => `<div style="background: rgba(255,255,255,0.03); border-left: 3px solid var(--accent-indigo); padding: 12px; margin-bottom: 8px; border-radius: 4px; font-size: 0.95rem;">${insight}</div>`)
    .join('');

  content.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="margin-bottom: 12px;">${badgesHtml}</div>
      <h2 class="modal-title">${project.title}</h2>
      <p style="color: var(--text-muted); font-size: 1.05rem;">${project.summary}</p>
    </div>

    <h3 class="modal-section-title"><i class="fa-solid fa-bullseye"></i> Problématique Métier</h3>
    <p style="color: var(--text-muted); font-size: 0.95rem;">${project.details.problem}</p>

    <h3 class="modal-section-title"><i class="fa-solid fa-gears"></i> Architecture & Workflow Data</h3>
    <ul style="list-style: none; padding-left: 0;">${archHtml}</ul>

    <h3 class="modal-section-title"><i class="fa-solid fa-lightbulb"></i> Insights & Recommandations Métiers</h3>
    <div>${insightsHtml}</div>

    <h3 class="modal-section-title"><i class="fa-solid fa-code"></i> Extrait de Code / Requête SQL</h3>
    <div class="modal-code-box">
      <pre><code>${escapeHtml(project.details.codeSnippet)}</code></pre>
    </div>

    <div style="display: flex; gap: 16px; margin-top: 32px;">
      <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
        <i class="fa-brands fa-github"></i> Dépôt GitHub & Documentation
      </a>
      ${project.demoUrl && project.demoUrl !== '#' ? `
        <a href="${project.demoUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Dashboard Interactif
        </a>
      ` : ''}
    </div>
  `;

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function animateCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    let count = 0;

    const updateCount = () => {
      count += Math.ceil(target / 50);
      if (count > target) count = target;
      stat.innerText = count + (stat.innerText.includes('%') ? '%' : '');

      if (count < target) {
        setTimeout(updateCount, 30);
      }
    };

    updateCount();
  });
}

function setupMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const links = document.querySelector('.nav-links');

  if (btn && links) {
    btn.addEventListener('click', () => {
      links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
      links.style.flexDirection = 'column';
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.right = '0';
      links.style.background = 'var(--bg-secondary)';
      links.style.padding = '20px';
    });
  }
}
