const projects = [
  {
    name: 'Climetrics – Climate Risk & Business Analytics',
    type: 'Machine Learning · Insurance · Risk Analytics',
    es: 'Análisis del riesgo climático, la siniestralidad y el deterioro empresarial en España mediante modelos predictivos, segmentación territorial y una aplicación interactiva.',
    en: 'Analysis of climate risk, insurance claims and business deterioration in Spain through predictive modelling, territorial segmentation and an interactive application.',
    metric: '96%',
    metricEs: 'detección de territorios de alto riesgo (recall)',
    metricEn: 'high-risk territory detection (recall)',
    image: '',
    url: 'https://github.com/isabelpardomorales/climetrics',
    skills: ['Python', 'Machine Learning', 'Streamlit', 'Plotly']
  },
  {
    name: 'Hotel Predictive Analytics',
    type: 'Machine Learning · Hospitality',
    es: 'Desarrollo de tres modelos predictivos para anticipar cancelaciones, estimar el gasto adicional y detectar huéspedes insatisfechos.',
    en: 'Development of three predictive models to anticipate cancellations, estimate additional spending and identify dissatisfied guests.',
    metric: '3',
    metricEs: 'modelos predictivos de negocio',
    metricEn: 'predictive business models',
    image: '',
    url: 'https://github.com/isabelpardomorales/hotel-predictive-analytics',
    skills: ['Python', 'Scikit-learn', 'XGBoost', 'EDA']
  },
  {
    name: 'Airline Commercial & Operational Analytics',
    type: 'Business Intelligence · Aviation',
    es: 'Análisis del rendimiento comercial y operativo de una aerolínea mediante indicadores de ingresos, ocupación, cancelaciones y retrasos.',
    en: 'Commercial and operational performance analysis of an airline through revenue, occupancy, cancellation and delay indicators.',
    metric: '29.81%',
    metricEs: 'tasa de ocupación',
    metricEn: 'occupancy rate',
    image: 'https://raw.githubusercontent.com/isabelpardomorales/airline-commercial-analytics/HEAD/airline_dashboard.webp',
    url: 'https://github.com/isabelpardomorales/airline-commercial-analytics',
    skills: ['SQL Server', 'Excel', 'Power BI', 'KPIs']
  },
  {
    name: 'Financial Performance Dashboard',
    type: 'Business Intelligence · Finance',
    es: 'Dashboard interactivo de ingresos, gastos, beneficios y márgenes por país, segmento y marca.',
    en: 'Interactive dashboard monitoring revenue, expenses, profit and margins by country, segment and brand.',
    metric: '15.79%',
    metricEs: 'margen mostrado',
    metricEn: 'reported margin',
    image: 'financial_dashboard.png',
    url: 'https://github.com/isabelpardomorales/financial-performance-dashboard',
    skills: ['Power BI', 'KPIs', 'Financial Analytics']
  },
  {
    name: 'Walmart – Predictive Marketing Analytics',
    type: 'Machine Learning · Power BI',
    es: 'Predicción de compra y estimación del gasto para seleccionar el público objetivo de una campaña comercial.',
    en: 'Purchase probability and spending predictions to identify a targeted audience for a marketing campaign.',
    metric: '70,000',
    metricEs: 'clientes analizados',
    metricEn: 'customers analysed',
    image: 'walmart_dashboard.png',
    url: 'https://github.com/isabelpardomorales/walmart-predictive-marketing',
    skills: ['Python', 'Scikit-learn', 'Power BI']
  },
  {
    name: 'Patient Health & Insurance Risk Analytics',
    type: 'Insurance · Risk Analytics',
    es: 'Análisis exploratorio de hábitos de vida y perfiles de riesgo en un caso académico de salud preventiva.',
    en: 'Exploratory analysis of lifestyle patterns and risk profiles in an academic preventive healthcare case study.',
    metric: '50',
    metricEs: 'pacientes en la muestra',
    metricEn: 'patients in the sample',
    image: '',
    url: 'https://github.com/isabelpardomorales/patient-health-risk-analytics',
    skills: ['Python', 'Pandas', 'Statistics']
  }
];

// Retirar el aviso anterior de Climetrics en desarrollo
document.querySelector('[data-t="climate"]')?.remove();
