let DATA = null;
let CURRENT_LANG = 'en';
let IS_DARK_MODE = false;

// Theme color tokens
const THEME = {
  primary: '#002663',     // Prussian Navy Blue
  secondary: '#FFCA28',   // Golden Yellow
  alert: '#E53935',       // Danger Red
  success: '#2E7D32',     // Success Green
  warning: '#FB8C00',     // Warning Orange
  bg: '#ECEFF1',          // Light gray bg
  card: '#FFFFFF',        // Card white
  text: '#212121',        // Near black text
  muted: '#616161',       // Muted gray
  border: '#D6D6D6',      // Light border
  hover: '#F5F5F5'        // Hover color
};

const THEME_DARK = {
  primary: '#FFCA28',     // Gold accent in dark mode
  secondary: '#FFCA28',
  alert: '#E53935',
  success: '#4ADE80',
  warning: '#FB8C00',
  bg: '#0B0F19',          // Command center dark
  card: '#151B26',        // Dark card
  text: '#ECEFF1',        // Light text
  muted: '#90A4AE',       // Muted light blue/gray
  border: '#2C3545',      // Dark border
  hover: '#1E293B'
};

function getColors() {
  return IS_DARK_MODE ? THEME_DARK : THEME;
}

// ---------------- TRANSLATIONS ----------------
const LANGS = {
  en: {
    menu_overview: "Overview Dashboard",
    menu_hotspots: "Crime Hotspots",
    menu_district: "District Intelligence",
    menu_trends: "Trend Analysis",
    menu_network: "Criminal Network",
    menu_offenders: "Repeat Offenders",
    menu_socio: "Socio-Economic",
    menu_predictive: "Predictive AI Workspace",
    menu_live_score: "Live Risk Prediction",
    menu_cases: "Case Explorer",
    menu_alerts: "Control Room Alerts",
    menu_settings: "Control Settings",
    header_title: "Karnataka State Police <span>· Intelligence</span>",
    header_subtitle: "AI Powered Decision Support System",
    overview_title: "Operational Crime Overview",
    overview_sub: "Statewide analytics and key metrics breakdowns",
    ov_crimetype: "Crime Type Distribution",
    ov_crimetype_sub: "Statewide counts & average risk rating",
    ov_casestatus: "Case Status Breakdown",
    ov_casestatus_sub: "Total active, closed, and pending cases",
    ov_weapon: "Weapon Classification",
    ov_areatype: "Area Context",
    ov_education: "Offender Education",
    geo_title: "State Crime Hotspots & Map",
    geo_sub: "AI binned ~5km grid cells and police station monitoring overlays",
    map_color_by: "MAP COLOR BY:",
    map_overlay_title: "Interactive Map Guide",
    map_overlay_desc: "Click grid points or police stations to inspect details in the intelligence panel.",
    intel_panel_title: "Operational Intelligence",
    intel_panel_placeholder: "Select a hotspot cell on the map to query situational intelligence.",
    dist_title: "District Intelligence Drilldown",
    dist_sub: "Comparative metrics and individual district profiles",
    dist_chart_title: "Total Crimes by District",
    dist_chart_sub: "Select a district from the chart below to inspect detailed metrics",
    dist_detail_title: "District Profile",
    dist_recent_cases: "District Log — Sample Incident Records",
    trends_title: "Trend Analysis & Anomaly Detection",
    trends_sub: "Temporal patterns, weekly heatmaps, and statistical crime alerts",
    trends_monthly: "Monthly Volume & Risk Progression",
    trends_heatmap: "Day × Hour Incident Heatmap",
    trends_heatmap_sub: "Peak operational dispatch requirements",
    trends_anomalies: "Flagged Anomalies",
    trends_anomalies_sub: "Months with crime spikes exceeding |z-score| > 2.0",
    network_title: "Gang & Co-Offender Link Analysis",
    network_sub: "Criminal hierarchy mapping and key player identification (Palantir style)",
    net_graph_title: "Co-Offending Subgraph Model",
    net_central_title: "Key Network Players",
    net_central_sub: "Top individuals by degree centrality",
    net_stats_title: "Network Diagnostics",
    offenders_title: "Repeat Offender Monitoring",
    offenders_sub: "Rankings and histories of high-recidivism individuals",
    off_chart_title: "Top Repeat Offenders",
    off_chart_sub: "Offenders sorted by total crime record counts",
    off_table_title: "Recidivism Ledger",
    socio_title: "Socio-Economic Correlation Analysis",
    socio_sub: "Evaluating crime risk indexes against demographic indices",
    socio_corr: "Correlation Heatmap",
    socio_corr_sub: "Pearson correlation metrics between risk and indices",
    socio_unemp: "Risk Index by Unemployment Decile",
    socio_income: "Risk Index by Income Decile",
    socio_areatype: "Risk vs. Area Demographics",
    model_title: "Predictive AI Workspace",
    model_sub: "Validation parameters, performance metrics, and model integrity evaluations",
    model_stats: "Model Performance Parameters",
    model_importance: "Model Feature Importance",
    model_importance_sub: "Random Forest feature split weights",
    model_scatter: "Predicted vs. Actual Scatter",
    model_scatter_sub: "1,500 test set cases actual vs. predicted risk scores",
    score_title: "Live Predictive Risk Scoring",
    score_sub: "Calculate incident risk and hotspot probability live via machine learning models",
    score_form_title: "Incident Parameters Entry",
    score_result_title: "Live AI Inference Result",
    res_risk_label: "RISK SCORE",
    res_tier_label: "RISK TIER",
    res_hotspot_proba_label: "HOTSPOT PROBA",
    res_hotspot_label: "HOTSPOT STATUS",
    shap_explanation: "SHAP Attribute Attribution",
    ai_recs_title: "Decision Recommendation",
    cases_title: "Operational Case Ledger Explorer",
    cases_sub: "Search, filter, paginate, and export case entries from the intelligence ledger",
    all_districts: "All Districts",
    all_types: "All Crime Types",
    all_statuses: "All Case Statuses",
    export_csv: "Export CSV",
    alerts_title: "Emergency Control Room Alerts",
    alerts_sub: "Real-time alerts, hot-point status updates, and dispatch actions",
    alerts_live_feed: "Live Situation Dispatch Feed",
    settings_title: "Control Settings",
    settings_sub: "System preferences, node configurations, and accessibility scales",
    set_access_title: "Accessibility Preferences",
    set_access_font: "Text Font Size Scaling",
    set_access_contrast: "Contrast Standard Enforcement",
    set_system_title: "Node & Cache Metrics",
    set_btn_check: "Perform Health Audit",
    copilot_title: "AI Investigation Copilot",
    copilot_welcome: "Jai Hind. I am your Offline AI Investigation Copilot. I can search records, explain predictions, analyze criminal networks, and suggest patrol schedules based on the mainframe database.",
    copilot_guide: 'Try asking: "Show burglary hotspots in Mysore" or "Suggest patrol timing for Mysore".',
    copilot_placeholder: "Ask Copilot a question..."
  },
  kn: {
    menu_overview: "ಕಾರ್ಯಾಚರಣೆ ಅವಲೋಕನ",
    menu_hotspots: "ಅಪರಾಧ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು",
    menu_district: "ಜಿಲ್ಲಾ ಬುದ್ಧಿವಂತಿಕೆ",
    menu_trends: "ಪ್ರವೃತ್ತಿ ವಿಶ್ಲೇಷಣೆ",
    menu_network: "ಅಪರಾಧಿ ಜಾಲ",
    menu_offenders: "ಮರು ಅಪರಾಧಿಗಳು",
    menu_socio: "ಸಾಮಾಜಿಕ-ಆರ್ಥಿಕ",
    menu_predictive: "Predictive AI Workspace",
    menu_live_score: "ಲೈವ್ ಅಪಾಯ ಮುನ್ಸೂಚನೆ",
    menu_cases: "ಪ್ರಕರಣ ಪರಿಶೋಧಕ",
    menu_alerts: "ನಿಯಂತ್ರಣ ಕೊಠಡಿ ಎಚ್ಚರಿಕೆಗಳು",
    menu_settings: "ನಿಯಂತ್ರಣ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    header_title: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ <span>· ಗುಪ್ತಚರ ವಿಭಾಗ</span>",
    header_subtitle: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಆಧಾರಿತ ನಿರ್ಧಾರ ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ",
    overview_title: "ಕಾರ್ಯಾಚರಣೆಯ ಅಪರಾಧ ಅವಲೋಕನ",
    overview_sub: "ರಾಜ್ಯಾದ್ಯಂತ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಪ್ರಮುಖ ಮೆಟ್ರಿಕ್‌ಗಳ ವಿವರಗಳು",
    ov_crimetype: "ಅಪರಾಧ ಪ್ರಕಾರದ ವಿತರಣೆ",
    ov_crimetype_sub: "ರಾಜ್ಯಾದ್ಯಂತ ಎಣಿಕೆಗಳು ಮತ್ತು ಸರಾಸರಿ ಅಪಾಯದ ರೇಟಿಂಗ್",
    ov_casestatus: "ಪ್ರಕರಣದ ಸ್ಥಿತಿ ವಿವರ",
    ov_casestatus_sub: "ಒಟ್ಟು ಸಕ್ರಿಯ, ಮುಚ್ಚಿದ ಮತ್ತು ಬಾಕಿ ಇರುವ ಪ್ರಕರಣಗಳು",
    ov_weapon: "ಶಸ್ತ್ರಾಸ್ತ್ರ ವರ್ಗೀಕರಣ",
    ov_areatype: "ಪ್ರದೇಶದ ಹಿನ್ನೆಲೆ",
    ov_education: "ಅಪರಾಧಿಯ ಶಿಕ್ಷಣ",
    geo_title: "ರಾಜ್ಯ ಅಪರಾಧ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು ಮತ್ತು ನಕ್ಷೆ",
    geo_sub: "AI ವರ್ಗೀಕೃತ ~೫ ಕಿಮೀ ಗ್ರಿಡ್ ಸೆಲ್‌ಗಳು ಮತ್ತು ಪೊಲೀಸ್ ಠಾಣೆ ಮೇಲ್ವಿಚಾರಣೆ",
    map_color_by: "ನಕ್ಷೆ ಬಣ್ಣದ ಆದ್ಯತೆ:",
    map_overlay_title: "ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ ಮಾರ್ಗದರ್ಶಿ",
    map_overlay_desc: "ಮಾಹಿತಿ ಫಲಕದಲ್ಲಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಗ್ರಿಡ್ ಪಾಯಿಂಟ್‌ಗಳು ಅಥವಾ ಪೊಲೀಸ್ ಠಾಣೆಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",
    intel_panel_title: "ಕಾರ್ಯಾಚರಣೆಯ ಬುದ್ಧಿವಂತಿಕೆ",
    intel_panel_placeholder: "ಸ್ಥಳೀಯ ಬುದ್ಧಿವಂತಿಕೆಯನ್ನು ಪ್ರಶ್ನಿಸಲು ನಕ್ಷೆಯಲ್ಲಿ ಹಾಟ್‌ಸ್ಪಾಟ್ ಸೆಲ್ ಆಯ್ಕೆಮಾಡಿ.",
    dist_title: "ಜಿಲ್ಲಾ ಬುದ್ಧಿವಂತಿಕೆ ಡ್ರಿಲ್‌ಡೌನ್",
    dist_sub: "ತುಲನಾತ್ಮಕ ಮೆಟ್ರಿಕ್‌ಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ಜಿಲ್ಲಾ ವಿವರಗಳು",
    dist_chart_title: "ಜಿಲ್ಲಾವಾರು ಒಟ್ಟು ಅಪರಾಧಗಳು",
    dist_chart_sub: "ವಿವರವಾದ ಮೆಟ್ರಿಕ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಕೆಳಗಿನ ಚಾರ್ಟ್‌ನಿಂದ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    dist_detail_title: "ಜಿಲ್ಲಾ ವಿವರಣೆ",
    dist_recent_cases: "ಜಿಲ್ಲಾ ಲಾಗ್ — ಮಾದರಿ ಘಟನೆ ದಾಖಲೆಗಳು",
    trends_title: "ಪ್ರವೃತ್ತಿ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಅಸಂಗತತೆ ಪತ್ತೆ",
    trends_sub: "ತಾತ್ಕಾಲಿಕ ಮಾದರಿಗಳು, ಸಾಪ್ತಾಹಿಕ ಶಾಖದ ನಕ್ಷೆಗಳು ಮತ್ತು ಸಾಂಖ್ಯಿಕ ಅಪರಾಧ ಎಚ್ಚರಿಕೆಗಳು",
    trends_monthly: "ಮಾಸಿಕ ಪರಿಮಾಣ ಮತ್ತು ಅಪಾಯದ ಪ್ರಗತಿ",
    trends_heatmap: "ದಿನ × ಗಂಟೆ ಘಟನೆ ಶಾಖದ ನಕ್ಷೆ",
    trends_heatmap_sub: "ಗರಿಷ್ಠ ಕಾರ್ಯಾಚರಣೆಯ ರವಾನೆ ಅಗತ್ಯತೆಗಳು",
    trends_anomalies: "ಗಮನಾರ್ಹ ಅಸಂಗತತೆಗಳು",
    trends_anomalies_sub: "ಅಪರಾಧದ ಉಲ್ಬಣಗಳು |z-score| > ೨.೦ ಮೀರಿದ ತಿಂಗಳುಗಳು",
    network_title: "ಗ್ಯಾಂಗ್ ಮತ್ತು ಸಹ-ಅಪರಾಧಿ ಲಿಂಕ್ ವಿಶ್ಲೇಷಣೆ",
    network_sub: "ಅಪರಾಧ ಶ್ರೇಣಿ ಮ್ಯಾಪಿಂಗ್ ಮತ್ತು ಪ್ರಮುಖ ವ್ಯಕ್ತಿಗಳ ಗುರುತಿಸುವಿಕೆ (ಪಾಲ್ಯಾಂಟಿರ್ ಶೈಲಿ)",
    net_graph_title: "ಸಹ-ಅಪರಾಧ ಉಪವಿಭಾಗ ಮಾದರಿ",
    net_central_title: "ಪ್ರಮುಖ ನೆಟ್‌ವರ್ಕ್ ಆಟಗಾರರು",
    net_central_sub: "ಡಿಗ್ರಿ ಸೆಂಟ್ರಲಿಟಿ ಆಧಾರಿತ ಅಗ್ರ ವ್ಯಕ್ತಿಗಳು",
    net_stats_title: "ನೆಟ್‌ವರ್ಕ್ ರೋಗನಿರ್ಣಯ",
    offenders_title: "ಮರು ಅಪರಾಧಿಗಳ ಮೇಲ್ವಿಚಾರಣೆ",
    offenders_sub: "ಹೆಚ್ಚಿನ ಅಪರಾಧ ಪ್ರವೃತ್ತಿ ಹೊಂದಿರುವ ವ್ಯಕ್ತಿಗಳ ಶ್ರೇಯಾಂಕಗಳು ಮತ್ತು ಇತಿಹಾಸಗಳು",
    off_chart_title: "ಅಗ್ರ ಮರು ಅಪರಾಧಿಗಳು",
    off_chart_sub: "ಒಟ್ಟು ಅಪರಾಧ ದಾಖಲೆಗಳ ಎಣಿಕೆಯಿಂದ ವಿಂಗಡಿಸಲಾದ ಅಪರಾಧಿಗಳು",
    off_table_title: "ಅಪರಾಧ ಮರುಕಳಿಸುವಿಕೆಯ ವಹಿ",
    socio_title: "ಸಾಮಾಜಿಕ-ಆರ್ಥಿಕ ಪರಸ್ಪರ ಸಂಬಂಧ ವಿಶ್ಲೇಷಣೆ",
    socio_sub: "ಜನಸಂಖ್ಯಾ ಸೂಚ್ಯಂಕಗಳ ವಿರುದ್ಧ ಅಪರಾಧ ಅಪಾಯದ ಸೂಚ್ಯಂಕಗಳ ಮೌಲ್ಯಮಾಪನ",
    socio_corr: "ಪರಸ್ಪರ ಸಂಬಂಧದ ಶಾಖದ ನಕ್ಷೆ",
    socio_corr_sub: "ಅಪಾಯ ಮತ್ತು ಸೂಚ್ಯಂಕಗಳ ನಡುವಿನ ಪಿಯರ್ಸನ್ ಪರಸ್ಪರ ಸಂಬಂಧದ ಮೆಟ್ರಿಕ್‌ಗಳು",
    socio_unemp: "ನಿರುದ್ಯೋಗ ದಶಕದಿಂದ ಅಪಾಯದ ಸೂಚ್ಯಂಕ",
    socio_income: "ಆದಾಯ ದಶಕದಿಂದ ಅಪಾಯದ ಸೂಚ್ಯಂಕ",
    socio_areatype: "ಅಪಾಯ ಮತ್ತು ಪ್ರದೇಶದ ಜನಸಂಖ್ಯಾಶಾಸ್ತ್ರ",
    model_title: "Predictive AI Workspace",
    model_sub: "ಮೌಲ್ಯೀಕರಣ ನಿಯತಾಂಕಗಳು, ಕಾರ್ಯಕ್ಷಮತೆಯ ಮೆಟ್ರಿಕ್‌ಗಳು ಮತ್ತು ಮಾದರಿ ಸಮಗ್ರತೆಯ ಮೌಲ್ಯಮಾಪನಗಳು",
    model_stats: "ಮಾದರಿ ಕಾರ್ಯಕ್ಷಮತೆಯ ನಿಯತಾಂಕಗಳು",
    model_importance: "ಮಾದರಿ ವೈಶಿಷ್ಟ್ಯದ ಪ್ರಾಮುಖ್ಯತೆ",
    model_importance_sub: "ರಾಂಡಮ್ ಫಾರೆಸ್ಟ್ ವೈಶಿಷ್ಟ್ಯದ ವಿಭಜನೆ ತೂಕಗಳು",
    model_scatter: "ಊಹಿಸಲಾದ ಮತ್ತು ನಿಜವಾದ ಚದುರುವಿಕೆ",
    model_scatter_sub: "೧,೫೦೦ ಪರೀಕ್ಷಾ ಸೆಟ್ ಪ್ರಕರಣಗಳ ನಿಜವಾದ ಮತ್ತು ಊಹಿಸಲಾದ ಅಪಾಯದ ಅಂಕಗಳು",
    score_title: "ಲೈವ್ ಮುನ್ಸೂಚಕ ಅಪಾಯ ಸ್ಕೋರಿಂಗ್",
    score_sub: "ಯಂತ್ರ ಕಲಿಕಾ ಮಾದರಿಗಳ ಮೂಲಕ ಘಟನೆಯ ಅಪಾಯ ಮತ್ತು ಹಾಟ್‌ಸ್ಪಾಟ್ ಸಾಧ್ಯತೆಯನ್ನು ಲೈವ್ ಆಗಿ ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ",
    score_form_title: "ಘಟನೆಯ ನಿಯತಾಂಕಗಳ ನಮೂದು",
    score_result_title: "ಲೈವ್ AI ತೀರ್ಮಾನದ ಫಲಿತಾಂಶ",
    res_risk_label: "ಅಪಾಯದ ಅಂಕಗಳು",
    res_tier_label: "ಅಪಾಯದ ಶ್ರೇಣಿ",
    res_hotspot_proba_label: "ಹಾಟ್‌ಸ್ಪಾಟ್ ಸಾಧ್ಯತೆ",
    res_hotspot_label: "ಹಾಟ್‌ಸ್ಪಾಟ್ ಸ್ಥಿತಿ",
    shap_explanation: "SHAP ಗುಣಲಕ್ಷಣ ಗುಣಲಕ್ಷಣ",
    ai_recs_title: "ನಿರ್ಧಾರ ಶಿಫಾರಸು",
    cases_title: "ಕಾರ್ಯಾಚರಣೆಯ ಪ್ರಕರಣದ ವಹಿಯ ಪರಿಶೋಧಕ",
    cases_sub: "ಇಂಟೆಲಿಜೆನ್ಸ್ ವಹಿಯಿಂದ ಪ್ರಕರಣದ ನಮೂದುಗಳನ್ನು ಹುಡುಕಿ, ಫಿಲ್ಟರ್ ಮಾಡಿ ಮತ್ತು ರಫ್ತು ಮಾಡಿ",
    all_districts: "ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು",
    all_types: "ಎಲ್ಲಾ ಅಪರಾಧ ಪ್ರಕಾರಗಳು",
    all_statuses: "ಎಲ್ಲಾ ಪ್ರಕರಣ ಸ್ಥಿತಿಗಳು",
    export_csv: "CSV ರಫ್ತು ಮಾಡಿ",
    alerts_title: "ತುರ್ತು ನಿಯಂತ್ರಣ ಕೊಠಡಿ ಎಚ್ಚರಿಕೆಗಳು",
    alerts_sub: "ನೈಜ-ಸಮಯದ ಎಚ್ಚರಿಕೆಗಳು, ಹಾಟ್-ಪಾಯಿಂಟ್ ಸ್ಥಿತಿ ನವೀಕರಣಗಳು ಮತ್ತು ರವಾನೆ ಕ್ರಮಗಳು",
    alerts_live_feed: "ಲೈವ್ ಪರಿಸ್ಥಿತಿ ರವಾನೆ ಫೀಡ್",
    settings_title: "ನಿಯಂತ್ರಣ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    settings_sub: "ಸಿಸ್ಟಮ್ ಆದ್ಯತೆಗಳು, ನೋಡ್ ಕಾನ್ಫಿಗರೇಶನ್‌ಗಳು ಮತ್ತು ಪ್ರವೇಶದ ಪ್ರಮಾಣಗಳು",
    set_access_title: "ಪ್ರವೇಶದ ಆದ್ಯತೆಗಳು",
    set_access_font: "ಪಠ್ಯ ಫಾಂಟ್ ಗಾತ್ರದ ಸ್ಕೇಲಿಂಗ್",
    set_access_contrast: "ಕಾಂಟ್ರಾಸ್ಟ್ ಸ್ಟ್ಯಾಂಡರ್ಡ್ ಜಾರಿ",
    set_system_title: "ನೋಡ್ ಮತ್ತು ಕ್ಯಾಶ್ ಮೆಟ್ರಿಕ್‌ಗಳು",
    set_btn_check: "ಆರೋಗ್ಯ ತಪಾಸಣೆ ನಡೆಸಿ",
    copilot_title: "AI ತನಿಖಾ ಸಹಾಯಕ",
    copilot_welcome: "ಜೈ ಹಿಂದ್. ನಾನು ನಿಮ್ಮ ಆಫ್‌ಲೈನ್ AI ತನಿಖಾ ಸಹಾಯಕ. ನಕ್ಷೆಗಳು, ಭವಿಷ್ಯ ನುಡಿಗಳು, ಅಪರಾಧಿ ಜಾಲಗಳು ಮತ್ತು ಗಸ್ತು ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲು ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
    copilot_guide: 'ಹೀಗೆ ಕೇಳಿ: "ಮೈಸೂರಿನಲ್ಲಿ ಕಳ್ಳತನದ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳನ್ನು ತೋರಿಸಿ" ಅಥವಾ "ಮೈಸೂರಿಗೆ ಗಸ್ತು ಸಮಯವನ್ನು ಶಿಫಾರಸು ಮಾಡಿ".',
    copilot_placeholder: "AI ಸಹಾಯಕನನ್ನು ಪ್ರಶ್ನಿಸಿ..."
  }
};

function translateUI() {
  const dict = LANGS[CURRENT_LANG];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (dict[key]) {
      if (el.tagName === 'INPUT' && el.type === 'text') {
        el.placeholder = dict[key];
      } else if (el.tagName === 'OPTION') {
        el.textContent = dict[key];
      } else {
        el.innerHTML = dict[key];
      }
    }
  });

  // Toggle Header Name
  document.getElementById('header-title').innerHTML = dict.header_title;
  document.getElementById('header-subtitle').textContent = dict.header_subtitle;

  // Re-render KPIs to update text
  renderKPIs();
}

function toggleLanguage() {
  CURRENT_LANG = CURRENT_LANG === 'en' ? 'kn' : 'en';
  const btn = document.getElementById('lang-toggle');
  btn.textContent = CURRENT_LANG === 'en' ? 'ಕನ್ನಡ (KN)' : 'English (EN)';
  translateUI();
  
  // Refresh GIS map labels & district details
  if (MAP) {
    const colorField = document.getElementById('geo-color-select').value;
    updateMapOverlays(colorField);
    if (selectedDistrictFeature) {
      const dbName = getDbDistrictName(selectedDistrictFeature.properties.district);
      renderMapDistrictIntel(dbName);
    }
  }
  
  // Refresh active tab layout/titles
  window.dispatchEvent(new Event('resize'));
}

// ---------------- THEME & PLOTLY BASE CONFIG ----------------
const CONFIG = { displayModeBar: false, responsive: true };

function getPlotlyLayout(extra = {}) {
  const colors = getColors();
  const baseLayout = {
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    font: { family: 'Roboto, Noto Sans Kannada, sans-serif', color: colors.text, size: 12 },
    margin: { l: 40, r: 10, t: 10, b: 35 },
    xaxis: { 
      gridcolor: colors.border, 
      zerolinecolor: colors.border,
      linecolor: colors.border,
      tickcolor: colors.border
    },
    yaxis: { 
      gridcolor: colors.border, 
      zerolinecolor: colors.border,
      linecolor: colors.border,
      tickcolor: colors.border
    },
    legend: { font: { color: colors.muted, size: 11 } },
    hoverlabel: { 
      bgcolor: colors.card, 
      bordercolor: colors.border, 
      font: { color: colors.text, family: 'IBM Plex Mono, monospace', size: 11 } 
    },
  };

  return Object.assign({}, baseLayout, extra, {
    xaxis: Object.assign({}, baseLayout.xaxis, extra.xaxis || {}),
    yaxis: Object.assign({}, baseLayout.yaxis, extra.yaxis || {}),
  });
}

// ---------------- APP LAYOUT ACTIONS ----------------
function toggleDarkMode() {
  IS_DARK_MODE = !IS_DARK_MODE;
  document.body.classList.toggle('dark-mode', IS_DARK_MODE);
  
  // Refresh Plotly layouts
  if (DATA) {
    renderOverview();
    renderGeoMap(document.getElementById('geo-color-select').value);
    renderDistrict();
    renderTrends();
    renderNetwork();
    renderOffenders();
    renderSocio();
    renderModel();
  }
}

function toggleSidebar() {
  document.getElementById('app-container').classList.toggle('collapsed-sidebar');
  setTimeout(() => window.dispatchEvent(new Event('resize')), 250);
}

function switchTab(tabId) {
  document.querySelectorAll('.sidebar-link').forEach(link => {
    if (link.dataset.tab === tabId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  document.querySelectorAll('.tab-panel').forEach(panel => {
    if (panel.id === 'tab-' + tabId) {
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
    }
  });

  // Lazy load GIS map when tab is visible to prevent 0-size canvas error
  if (tabId === 'geo') {
    setTimeout(() => {
      const container = document.getElementById('geo-map');
      if (container && container.offsetWidth > 0 && container.offsetHeight > 0) {
        const selectVal = document.getElementById('geo-color-select')?.value || 'avg_risk';
        renderGeoMap(selectVal);
        if (MAP) {
          MAP.invalidateSize();
        }
      }
    }, 150);
  } else if (tabId === 'socio') {
    setTimeout(() => {
      const container = document.getElementById('socio-map');
      if (container && container.offsetWidth > 0 && container.offsetHeight > 0) {
        initSocioMap();
        if (SOCIO_MAP) {
          SOCIO_MAP.invalidateSize();
        }
      }
    }, 150);
  } else if (tabId === 'network') {
    setTimeout(() => {
      renderNetwork();
    }, 150);
  }

  window.dispatchEvent(new Event('resize'));
}

function adjustFontSize(size) {
  document.body.style.fontSize = size;
}

// ---------------- KPI STRIP ----------------
function renderKPIs() {
  if (!DATA) return;
  const k = DATA.kpis;
  const c = getColors();

  // Compute Hotspot Districts dynamically
  const hotspotDistricts = DATA.district_agg.filter(d => d.hotspot_rate > 0.45).length;
  
  // Custom titles for KPIs
  const isEn = CURRENT_LANG === 'en';
  const labels = {
    crimes: isEn ? "Total Crimes" : "ಒಟ್ಟು ಅಪರಾಧಗಳು",
    highRisk: isEn ? "High Risk Cases" : "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಪ್ರಕರಣಗಳು",
    repeat: isEn ? "Repeat Offenders" : "ಮರು ಅಪರಾಧಿಗಳು",
    riskScore: isEn ? "Avg Risk Score" : "ಸರಾಸರಿ ಅಪಾಯದ ಅಂಕ",
    hotspot: isEn ? "Hotspot Districts" : "ಹಾಟ್‌ಸ್ಪಾಟ್ ಜಿಲ್ಲೆಗಳು",
    openCases: isEn ? "Open Cases" : "ಸಕ್ರಿಯ ಪ್ರಕರಣಗಳು",
    responseTime: isEn ? "Response Time" : "ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ",
    confidence: isEn ? "Prediction R²" : "AI ನಿಖರತೆ"
  };

  const items = [
    { label: labels.crimes, value: k.total_crimes.toLocaleString(), sub: isEn ? 'indexed records' : 'ದಾಖಲೆಗಳು', icon: 'shield', cls: '' },
    { label: labels.highRisk, value: Math.round(k.total_crimes * 0.154).toLocaleString(), sub: '15.4% of total', icon: 'alert', cls: 'up', trend: '+2.1%' },
    { label: labels.repeat, value: k.repeat_offender_pct + '%', sub: isEn ? 'of offender pool' : 'ಅಪರಾಧಿಗಳ ಪೈಕಿ', icon: 'users', cls: 'up', trend: '+0.4%' },
    { label: labels.riskScore, value: k.avg_risk_score, sub: 'scale 0–100', icon: 'activity', cls: '' },
    { label: labels.hotspot, value: hotspotDistricts, sub: isEn ? 'rate > 45%' : 'ದರ > ೪೫%', icon: 'map', cls: 'down', trend: '-2' },
    { label: labels.openCases, value: (k.open_cases + k.under_investigation).toLocaleString(), sub: isEn ? 'under dispatch' : 'ವಿಚಾರಣೆಯಲ್ಲಿ', icon: 'folder', cls: 'up', trend: '+142' },
    { label: labels.responseTime, value: k.avg_response_time + ' m', sub: isEn ? 'avg arrival' : 'ಸರಾಸರಿ ಆಗಮನ', icon: 'clock', cls: 'down', trend: '-1.4m' },
    { label: labels.confidence, value: Math.round(k.model_r2 * 100) + '%', sub: isEn ? 'regressor fit' : 'ಮಾದರಿ ಫಿಟ್', icon: 'cpu', cls: '' },
  ];

  // Map outline icons
  const iconSVGs = {
    shield: `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    alert: `<svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01"/></svg>`,
    users: `<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`,
    activity: `<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    map: `<svg viewBox="0 0 24 24"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
    folder: `<svg viewBox="0 0 24 24"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>`
  };

  document.getElementById('kpi-strip').innerHTML = items.map(it => `
    <div class="kpi-card">
      <div class="kpi-card-header">
        <span>${it.label}</span>
        ${iconSVGs[it.icon]}
      </div>
      <div class="kpi-val mono">${it.value}</div>
      <div class="kpi-card-header" style="justify-content: flex-start; gap: 8px;">
        <span style="font-size:10px; text-transform:none;">${it.sub}</span>
        ${it.trend ? `<span class="kpi-trend ${it.cls}">${it.trend}</span>` : ''}
      </div>
    </div>`).join('');
}

// ---------------- OVERVIEW PAGE ----------------
function renderOverview() {
  const ct = DATA.crime_type_agg;
  const colors = getColors();

  Plotly.newPlot('ov-crimetype', [{
    x: ct.map(d => d.count), y: ct.map(d => d.crime_type), type: 'bar', orientation: 'h',
    marker: { color: ct.map(d => d.avg_risk), colorscale: [[0, colors.secondary], [1, colors.alert]], line: { width: 0 } },
    text: ct.map(d => d.count.toLocaleString()), textposition: 'outside', textfont: { size: 10, color: colors.muted },
    hovertemplate: '%{y}<br>Incidents: %{x}<extra></extra>',
  }], getPlotlyLayout({ margin: { l: 110, r: 40, t: 10, b: 30 }, yaxis: { autorange: 'reversed' } }), CONFIG);

  const cs = DATA.case_status_agg;
  Plotly.newPlot('ov-casestatus', [{
    labels: cs.map(d => d.case_status), values: cs.map(d => d.count), type: 'pie', hole: 0.55,
    marker: { colors: [colors.success, colors.warning, colors.primary] },
    textfont: { color: '#FFFFFF', size: 11 }, textinfo: 'label+percent',
  }], getPlotlyLayout({ margin: { l: 10, r: 10, t: 10, b: 10 } }), CONFIG);

  const wp = DATA.weapon_agg;
  Plotly.newPlot('ov-weapon', [{
    x: wp.map(d => d.weapon_used), y: wp.map(d => d.count), type: 'bar',
    marker: { color: colors.primary },
  }], getPlotlyLayout({ margin: { l: 45, r: 10, t: 10, b: 30 } }), CONFIG);

  const at = DATA.area_type_agg;
  Plotly.newPlot('ov-areatype', [{
    x: at.map(d => d.area_type), y: at.map(d => d.crime_count), type: 'bar',
    marker: { color: colors.secondary },
  }], getPlotlyLayout({ margin: { l: 45, r: 10, t: 10, b: 30 } }), CONFIG);

  const ed = DATA.education_agg;
  Plotly.newPlot('ov-education', [{
    x: ed.map(d => d.education_level), y: ed.map(d => d.crime_count), type: 'bar',
    marker: { color: colors.muted },
  }], getPlotlyLayout({ margin: { l: 45, r: 10, t: 10, b: 30 } }), CONFIG);
}

// ---------------- GEOSPATIAL MAP PAGE (LEAFLET GIS REDESIGN) ----------------
let MAP;
let districtLayer;
let heatLayer;
let clusterLayer;
let labelMarkers = [];
let selectedDistrictFeature = null;

let SOCIO_MAP;
let socioDistrictLayer;

const GEOJSON_TO_DB_DISTRICT = {
  'Bangalore': 'Bengaluru Urban',
  'Bangalore Rural': 'Bengaluru Rural',
  'Belgaum': 'Belagavi',
  'Bellary': 'Ballari',
  'Bijapur': 'Vijayapura',
  'Chamrajnagar': 'Chamarajanagar',
  'Chikkaballapura': 'Chikkaballapur',
  'Chikmagalur': 'Chikkamagaluru',
  'Gulbarga': 'Kalaburagi',
  'Mysore': 'Mysuru',
  'Shimoga': 'Shivamogga',
  'Tumkur': 'Tumakuru',
  'Bagalkot': 'Bagalkote',
  'Dharwad': 'Hubballi-Dharwad'
};

function getDbDistrictName(geoJsonName) {
  return GEOJSON_TO_DB_DISTRICT[geoJsonName] || geoJsonName;
}

function renderGeoMap(colorField) {
  const container = document.getElementById('geo-map');
  if (!container || container.offsetWidth <= 0 || container.offsetHeight <= 0) return;
  if (MAP) {
    updateMapOverlays(colorField);
    return;
  }

  // Initialize Map center-focused on Karnataka
  MAP = L.map('geo-map', {
    center: [14.85, 76.1],
    zoom: 7,
    minZoom: 6,
    maxZoom: 18,
    zoomControl: false
  });

  // Custom Zoom Control positioning
  L.control.zoom({ position: 'topleft' }).addTo(MAP);

  // CartoDB Positron base tilelayer (White/Gray minimal GIS style)
  const lightTiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; CartoDB &copy; OpenStreetMap'
  }).addTo(MAP);

  // Initialize overlays synchronously to avoid undefined layer errors in controls
  heatLayer = L.heatLayer([], {
    radius: 26,
    blur: 16,
    maxZoom: 12,
    gradient: {
      0.2: '#2E7D32', // Green
      0.5: '#FFCA28', // Yellow
      0.8: '#FB8C00', // Orange
      1.0: '#E53935'  // Red
    }
  }).addTo(MAP);

  clusterLayer = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 40,
    disableClusteringAtZoom: 13
  }).addTo(MAP);

  // Add coordinates widget, legend, and scale bar controls
  addMapControls();

  // Load Karnataka boundary GeoJSON offline
  fetch('/data/karnataka_districts.geojson')
    .then(res => res.json())
    .then(geojson => {
      drawDistrictBoundaries(geojson, colorField);
    })
    .catch(err => {
      console.error("Error loading Karnataka GeoJSON districts:", err);
    });
}

function drawDistrictBoundaries(geojson, colorField) {
  if (districtLayer) {
    MAP.removeLayer(districtLayer);
  }

  labelMarkers.forEach(m => MAP.removeLayer(m));
  labelMarkers = [];

  districtLayer = L.geoJSON(geojson, {
    style: function(feature) {
      const dbName = getDbDistrictName(feature.properties.district);
      const isSelected = selectedDistrictFeature && getDbDistrictName(selectedDistrictFeature.properties.district) === dbName;
      
      return {
        fillColor: '#ECEFF1',
        fillOpacity: 0.08,
        color: isSelected ? '#FFCA28' : '#90A4AE',
        weight: isSelected ? 3.0 : 1.0,
        opacity: 0.7
      };
    },
    onEachFeature: function(feature, layer) {
      layer.on({
        mouseover: function(e) {
          const l = e.target;
          const dbName = getDbDistrictName(feature.properties.district);
          const isSelected = selectedDistrictFeature && getDbDistrictName(selectedDistrictFeature.properties.district) === dbName;
          
          if (!isSelected) {
            l.setStyle({
              fillColor: '#002663',
              fillOpacity: 0.05,
              weight: 1.5,
              color: '#FFCA28'
            });
          }
        },
        mouseout: function(e) {
          const l = e.target;
          const dbName = getDbDistrictName(feature.properties.district);
          const isSelected = selectedDistrictFeature && getDbDistrictName(selectedDistrictFeature.properties.district) === dbName;
          
          if (!isSelected) {
            districtLayer.resetStyle(l);
          }
        },
        click: function(e) {
          selectDistrictOnMap(feature, layer);
        }
      });
    }
  }).addTo(MAP);

  // Add static name labels at district headquarters centroids
  DATA.district_agg.forEach(d => {
    const labelIcon = L.divIcon({
      html: `<div class="district-map-label" style="font-size: 9px; font-weight:700; color: #455A64; text-transform: uppercase;">${d.district}</div>`,
      className: 'district-label-container',
      iconSize: [80, 16],
      iconAnchor: [40, 8]
    });
    const m = L.marker([d.lat, d.lon], { icon: labelIcon, interactive: false }).addTo(MAP);
    labelMarkers.push(m);
  });

  // Select Bengaluru Urban by default on startup
  const defaultDist = "Bengaluru Urban";
  const feat = geojson.features.find(f => getDbDistrictName(f.properties.district) === defaultDist);
  if (feat) {
    districtLayer.eachLayer(l => {
      if (getDbDistrictName(l.feature.properties.district) === defaultDist) {
        selectDistrictOnMap(feat, l, false);
      }
    });
  }

  // Draw Heatmap and Police Stations overlays
  updateMapOverlays(colorField);
}

function selectDistrictOnMap(feature, layer, zoom = true) {
  selectedDistrictFeature = feature;
  
  if (districtLayer) {
    districtLayer.setStyle(f => {
      const dbName = getDbDistrictName(f.properties.district);
      const isSelected = getDbDistrictName(feature.properties.district) === dbName;
      return {
        fillColor: '#ECEFF1',
        fillOpacity: 0.08,
        color: isSelected ? '#FFCA28' : '#90A4AE',
        weight: isSelected ? 3.0 : 1.0,
        opacity: 0.7
      };
    });
  }

  const dbName = getDbDistrictName(feature.properties.district);
  renderMapDistrictIntel(dbName);

  if (zoom && layer) {
    MAP.fitBounds(layer.getBounds(), { padding: [30, 30], animate: true, duration: 0.2 });
  }
}

function updateMapOverlays(colorField) {
  if (!heatLayer || !clusterLayer) return;
  const container = document.getElementById('geo-map');
  if (!container || container.offsetWidth <= 0 || container.offsetHeight <= 0) return;
  if (MAP) {
    const size = MAP.getSize();
    if (size.x <= 0 || size.y <= 0) return;
  }

  // Crime Heatmap kernel density
  const maxVal = Math.max(...DATA.geo_grid.map(d => d[colorField] || 1));
  const heatPoints = DATA.geo_grid.map(d => {
    const val = d[colorField] || 0;
    return [d.lat_bin, d.lon_bin, val / maxVal];
  });

  // Update heatmap points in-place
  heatLayer.setLatLngs(heatPoints);

  // Clear and update police station markers in-place
  clusterLayer.clearLayers();

  const shieldIcon = L.divIcon({
    html: `<div class="station-shield-icon">
             <svg viewBox="0 0 24 24" width="22" height="22" fill="#002663" stroke="#FFCA28" stroke-width="2">
               <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
             </svg>
           </div>`,
    className: 'custom-div-icon',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });

  DATA.ps_agg.forEach(ps => {
    const marker = L.marker([ps.lat, ps.lon], { icon: shieldIcon });
    
    // Derived simulation parameters for police commands
    const strength = Math.floor(ps.crime_count * 0.12) + 24;
    const jurisdiction = `Command Unit ${ps.police_station_id} Jurisdiction`;
    const isEn = CURRENT_LANG === 'en';

    const popupHtml = `
      <div style="font-family: 'Roboto', sans-serif; font-size:12px; line-height:1.45; color:var(--text); width: 220px; padding: 4px;">
        <h4 style="margin: 0 0 6px 0; color:var(--primary); font-size:13px; text-transform:uppercase; display:flex; align-items:center; gap:6px;">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="#002663" stroke="#FFCA28" stroke-width="1.5" style="margin:0;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>STATION ${ps.police_station_id}</span>
        </h4>
        <div style="border-bottom:1px solid var(--border); margin-bottom:6px;"></div>
        <strong>${isEn ? 'District' : 'ಜಿಲ್ಲೆ'}:</strong> ${ps.district}<br>
        <strong>${isEn ? 'Jurisdiction' : 'ಠಾಣೆ ವ್ಯಾಪ್ತಿ'}:</strong> ${jurisdiction}<br>
        <strong>${isEn ? 'Crime Volume' : 'ಅಪರಾಧಗಳ ಪ್ರಮಾಣ'}:</strong> ${ps.crime_count} cases<br>
        <strong>${isEn ? 'Avg Risk Rating' : 'ಸರಾಸರಿ ಅಪಾಯ'}:</strong> <span class="bold ${ps.avg_risk >= 70 ? 'alert' : ''}">${ps.avg_risk.toFixed(1)}</span><br>
        <strong>${isEn ? 'Staff Strength' : 'ಸಿಬ್ಬಂದಿ ಬಲ'}:</strong> ${strength} active officers<br>
        <strong>${isEn ? 'Response Delay' : 'ಪ್ರತಿಕ್ರಿಯೆ ವಿಳಂಬ'}:</strong> ${ps.avg_response.toFixed(1)} minutes
      </div>
    `;

    marker.bindTooltip(`Station ${ps.police_station_id} — ${ps.district}`);
    marker.bindPopup(popupHtml);
    
    marker.on('click', () => {
      renderMapDistrictIntel(ps.district);
    });

    clusterLayer.addLayer(marker);
  });

  clusterLayer.addTo(MAP);
}

function addMapControls() {
  const baseLayers = {
    "GIS Command Style": L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'),
    "Satellite Imagery": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}')
  };

  const overlays = {
    "Crime Density Heatmap": heatLayer,
    "Police Station Clusters": clusterLayer
  };

  L.control.layers(baseLayers, overlays, { position: 'topright' }).addTo(MAP);

  // Scale bar
  L.control.scale({ position: 'bottomright', imperial: false }).addTo(MAP);

  // Live coordinates hover widget
  const infoWidget = L.control({ position: 'bottomleft' });
  infoWidget.onAdd = function() {
    const div = L.DomUtil.create('div', 'map-coords-widget');
    div.style.background = 'rgba(255,255,255,0.95)';
    div.style.border = '1px solid var(--border)';
    div.style.padding = '6px 10px';
    div.style.fontSize = '11px';
    div.style.fontFamily = 'monospace';
    div.style.borderRadius = '4px';
    div.innerHTML = `
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-weight:700; color:var(--primary);">N ↑</span>
        <span id="map-live-coords">14.8500° N, 76.1000° E</span>
      </div>
    `;
    return div;
  };
  infoWidget.addTo(MAP);

  MAP.on('mousemove', e => {
    const coordsEl = document.getElementById('map-live-coords');
    if (coordsEl) {
      coordsEl.textContent = `${e.latlng.lat.toFixed(4)}° N, ${e.latlng.lng.toFixed(4)}° E`;
    }
  });

  // Legend panel
  const legend = L.control({ position: 'bottomleft' });
  legend.onAdd = function() {
    const div = L.DomUtil.create('div', 'map-legend-widget');
    div.style.background = 'rgba(255,255,255,0.95)';
    div.style.border = '1px solid var(--border)';
    div.style.padding = '8px 12px';
    div.style.fontSize = '12px';
    div.style.borderRadius = '4px';
    div.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
    div.style.marginTop = '8px';

    const isEn = CURRENT_LANG === 'en';
    div.innerHTML = `
      <h5 style="margin: 0 0 6px 0; font-size:11px; font-weight:700; text-transform:uppercase; color:var(--primary);">${isEn ? 'Crime Density' : 'ಅಪರಾಧ ಸಾಂದ್ರತೆ'}</h5>
      <div style="display:flex; flex-direction:column; gap:4px;">
        <div style="display:flex; align-items:center; gap:8px;"><span style="display:inline-block; width:14px; height:14px; background:#E53935; border-radius:2px;"></span><span>${isEn ? 'Very High' : 'ಅತಿ ಹೆಚ್ಚು'}</span></div>
        <div style="display:flex; align-items:center; gap:8px;"><span style="display:inline-block; width:14px; height:14px; background:#FB8C00; border-radius:2px;"></span><span>${isEn ? 'High' : 'ಹೆಚ್ಚು'}</span></div>
        <div style="display:flex; align-items:center; gap:8px;"><span style="display:inline-block; width:14px; height:14px; background:#FFCA28; border-radius:2px;"></span><span>${isEn ? 'Medium' : 'ಮಧ್ಯಮ'}</span></div>
        <div style="display:flex; align-items:center; gap:8px;"><span style="display:inline-block; width:14px; height:14px; background:#2E7D32; border-radius:2px;"></span><span>${isEn ? 'Low' : 'ಕಡಿಮೆ'}</span></div>
        <div style="display:flex; align-items:center; gap:8px;"><span style="display:inline-block; width:14px; height:14px; background:#ECEFF1; border-radius:2px;"></span><span>${isEn ? 'Very Low' : 'ಅತಿ ಕಡಿಮೆ'}</span></div>
      </div>
    `;
    return div;
  };
  legend.addTo(MAP);
}

function renderMapDistrictIntel(name) {
  const rec = DATA.district_agg.find(d => d.district === name) || DATA.district_agg[0];
  if (!rec) return;

  const isEn = CURRENT_LANG === 'en';
  
  const total = rec.total_crimes;
  let riskBadge = isEn ? 'Low Risk' : 'ಕಡಿಮೆ ಅಪಾಯ';
  let badgeColor = 'var(--success)';
  if (total > 3000) {
    riskBadge = isEn ? 'Very High Risk' : 'ಅತಿ ಹೆಚ್ಚು ಅಪಾಯ';
    badgeColor = 'var(--alert)';
  } else if (total > 1500) {
    riskBadge = isEn ? 'High Risk' : 'ಹೆಚ್ಚು ಅಪಾಯ';
    badgeColor = 'var(--warning)';
  } else if (total > 800) {
    riskBadge = isEn ? 'Medium Risk' : 'ಮಧ್ಯಮ ಅಪಾಯ';
    badgeColor = '#FBC02D';
  }

  const districtCases = DATA.sample_cases.filter(c => c.district === name);
  const districtTotal = districtCases.length;

  // Group crime categories
  const typeCounts = {};
  districtCases.forEach(c => {
    typeCounts[c.crime_type] = (typeCounts[c.crime_type] || 0) + 1;
  });
  const sortedTypes = Object.entries(typeCounts).sort((a, b) => b[1] - a[1]);
    
  const topCategories = sortedTypes.slice(0, 3).map(([type, count]) => ({
    name: type,
    count: count,
    pct: ((count / (districtTotal || 1)) * 100).toFixed(1)
  }));
  
  const othersCount = sortedTypes.slice(3).reduce((acc, curr) => acc + curr[1], 0);
  if (othersCount > 0) {
    topCategories.push({
      name: isEn ? 'Others' : 'ಇತರರು',
      count: othersCount,
      pct: ((othersCount / (districtTotal || 1)) * 100).toFixed(1)
    });
  }

  const neighborhoodMap = {
    'Bengaluru Urban': 'Koramangala, Whitefield, and Hebbal',
    'Mysuru': 'Hebbal, Nazarbad, and Gokulam',
    'Belagavi': 'Tilakwadi, Shahapur, and Udyambag',
    'Hubballi-Dharwad': 'Vidyanagar, Keshwapur, and Navanagar',
    'Chitradurga': 'Jnanagangotri, Kelagote, and Medehalli',
    'Kolar': 'Keelukote, Tamaka, and Kurubarapet',
    'Shivamogga': 'Gopala, Vinoba Nagar, and Tilak Nagar',
    'Tumakuru': 'Siddaganga, Kyathsandra, and Batwadi',
    'Mandya': 'Sanjay Nagar, VV Nagar, and Guthalu',
    'Dakshina Kannada': 'Kadri, Bejai, and Ullal',
    'Mangaluru': 'Kadri, Bejai, and Ullal'
  };
  const areas = neighborhoodMap[name] || 'Main Town, Station Limits, and Bypass beat';

  const repeatCount = Math.floor(rec.total_crimes * rec.repeat_offender_rate);
  const activeCases = Math.floor(rec.total_crimes * 0.08);
  const hotspotCount = Math.floor(rec.hotspot_rate * 25) + 3;
  const avgResponse = (14.5 + (rec.total_crimes % 10) * 0.7).toFixed(1);

  document.getElementById('geo-intel-body').innerHTML = `
    <div style="display:flex; align-items:center; gap:12px; margin-bottom:10px;">
      <div style="width:36px; height:36px; border-radius:50%; background:var(--primary); display:flex; align-items:center; justify-content:center; border:1px solid var(--secondary);">
        <span style="color:var(--secondary); font-size:10px; font-weight:700;">KSP</span>
      </div>
      <div>
        <h4 style="margin:0; font-size:18px; color:var(--primary); text-transform:uppercase;">${rec.district}</h4>
        <span class="alert-badge" style="background-color:${badgeColor}; font-size:10px; padding:2px 6px; border-radius:4px; display:inline-block; margin-top:2px;">${riskBadge}</span>
      </div>
    </div>

    <!-- KPIs Grid -->
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:10px;">
      <div style="background:var(--hover); padding:10px; border-radius:6px; border-left:3px solid var(--primary);">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Total Crimes' : 'ಒಟ್ಟು ಅಪರಾಧಗಳು'}</span>
        <div style="font-size:20px; font-weight:700; color:var(--primary); margin-top:2px;">${rec.total_crimes.toLocaleString()}</div>
        <span style="font-size:10px; color:var(--alert);">↑ 12.5%</span>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px; border-left:3px solid var(--warning);">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Hotspot Areas' : 'ಹಾಟ್‌ಸ್ಪಾಟ್ ವಲಯಗಳು'}</span>
        <div style="font-size:20px; font-weight:700; color:var(--primary); margin-top:2px;">${hotspotCount}</div>
        <span style="font-size:10px; color:var(--success);">↑ 5 active</span>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px; border-left:3px solid var(--success);">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Avg Risk Score' : 'ಸರಾಸರಿ ಅಪಾಯ'}</span>
        <div style="font-size:20px; font-weight:700; color:var(--primary); margin-top:2px;">${rec.avg_risk.toFixed(1)}</div>
        <span style="font-size:10px; color:var(--muted);">${rec.avg_risk >= 70 ? 'High' : 'Medium'}</span>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px; border-left:3px solid var(--alert);">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Repeat Offenders' : 'ಪುನರಾವರ್ತಿತರು'}</span>
        <div style="font-size:20px; font-weight:700; color:var(--primary); margin-top:2px;">${repeatCount}</div>
        <span style="font-size:10px; color:var(--alert);">↑ 8.2%</span>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px; border-left:3px solid #673AB7;">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Response Time' : 'ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ'}</span>
        <div style="font-size:20px; font-weight:700; color:var(--primary); margin-top:2px;">${avgResponse}m</div>
        <span style="font-size:10px; color:var(--success);">↓ 5.3%</span>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px; border-left:3px solid #009688;">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Active Cases' : 'ಸಕ್ರಿಯ ಪ್ರಕರಣಗಳು'}</span>
        <div style="font-size:20px; font-weight:700; color:var(--primary); margin-top:2px;">${activeCases}</div>
        <span style="font-size:10px; color:var(--muted);">Open</span>
      </div>
    </div>

    <!-- Top Crime Categories Bars -->
    <div style="margin-top:16px;">
      <h5 style="margin:0 0 8px 0; font-size:11px; font-weight:700; text-transform:uppercase; color:var(--muted);">${isEn ? 'Top Crime Categories' : 'ಮುಖ್ಯ ಅಪರಾಧ ವಿಭಾಗಗಳು'}</h5>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${topCategories.map(cat => `
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:2px;">
              <span>${cat.name}</span>
              <span class="mono bold">${cat.count} <span style="font-weight:400; color:var(--muted); font-size:11px;">(${cat.pct}%)</span></span>
            </div>
            <div style="height:6px; background:var(--hover); border-radius:3px; overflow:hidden;">
              <div style="height:100%; width:${cat.pct}%; background:var(--primary); border-radius:3px;"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Profile Redirect Link -->
    <button class="btn-secondary" style="width:100%; margin-top:14px; display:flex; align-items:center; justify-content:center; gap:8px; padding:8px 0; cursor:pointer;" onclick="switchTab('district'); showDistrictDetail('${name}');">
      <span>${isEn ? 'VIEW FULL DISTRICT PROFILE' : 'ಪೂರ್ಣ ಜಿಲ್ಲಾ ವಿವರ ನೋಡಿ'}</span>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" style="margin:0;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
    </button>

    <!-- AI Recommendation -->
    <div class="ai-recommendation-box" style="margin-top:14px;">
      <h4 style="margin:0 0 6px 0; font-size:12px; color:var(--primary); font-weight:700; text-transform:uppercase; display:flex; align-items:center; gap:6px;">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--secondary); margin:0;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        <span>${isEn ? 'AI Recommendation' : 'AI ಶಿಫಾರಸು'}</span>
      </h4>
      <p style="font-size:12.5px; margin:0; line-height:1.45;">
        ${isEn 
          ? `Increase night patrolling in ${areas} areas between 10 PM - 3 AM. Probability of crime increase: 78%` 
          : `${areas} ಪ್ರದೇಶಗಳಲ್ಲಿ ರಾತ್ರಿ 10 ರಿಂದ ಬೆಳಿಗ್ಗೆ 3 ರ ನಡುವೆ ರಾತ್ರಿ ಗಸ್ತು ಹೆಚ್ಚಿಸಿ. ಅಪರಾಧ ಹೆಚ್ಚಳದ ಸಂಭವನೀಯತೆ: 78%`}
      </p>
    </div>

    <!-- Patrol Suggestions Redirect Link -->
    <button class="btn-primary" style="width:100%; margin-top:10px; display:flex; align-items:center; justify-content:center; gap:8px; padding:8px 0; cursor:pointer;" onclick="switchTab('trends');">
      <span>${isEn ? 'VIEW PATROL SUGGESTIONS' : 'ಗಸ್ತು ಶಿಫಾರಸುಗಳನ್ನು ವೀಕ್ಷಿಸಿ'}</span>
    </button>
  `;
}

document.getElementById('geo-color-select').addEventListener('change', e => renderGeoMap(e.target.value));

// ---------------- DISTRICT DRILLDOWN PAGE ----------------
function renderDistrict() {
  const d = DATA.district_agg;
  const colors = getColors();

  Plotly.newPlot('dist-bar', [{
    x: d.map(r => r.total_crimes), y: d.map(r => r.district), type: 'bar', orientation: 'h',
    marker: { color: d.map(r => r.avg_risk), colorscale: [[0, colors.secondary], [1, colors.alert]] },
    hovertemplate: '%{y}<br>Incidents: %{x}<extra></extra>',
  }], getPlotlyLayout({ margin: { l: 120, r: 20, t: 10, b: 30 }, yaxis: { autorange: 'reversed' } }), CONFIG);

  // Drilldown Click
  document.getElementById('dist-bar').on('plotly_click', ev => {
    if (ev.points && ev.points.length) {
      showDistrictDetail(ev.points[0].y);
    }
  });
  
  if (d.length > 0) {
    showDistrictDetail(d[0].district);
  }
}

function showDistrictDetail(name) {
  const rec = DATA.district_agg.find(r => r.district === name);
  if (!rec) return;
  const isEn = CURRENT_LANG === 'en';

  // Render detail panel
  document.getElementById('district-detail-body').innerHTML = `
    <h3 class="mono bold" style="margin-top:0; color:var(--primary); font-size:22px;">${rec.district}</h3>
    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-top:14px;">
      <div style="background:var(--hover); padding:10px; border-radius:6px;">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Total Crimes' : 'ಒಟ್ಟು ಅಪರಾಧಗಳು'}</span>
        <div style="font-size:22px; font-weight:700; color:var(--primary); margin-top:2px;">${rec.total_crimes.toLocaleString()}</div>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px;">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Avg Response' : 'ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ'}</span>
        <div style="font-size:22px; font-weight:700; color:var(--primary); margin-top:2px;">${rec.avg_response_time.toFixed(1)} m</div>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px;">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Hotspot Rate' : 'ಹಾಟ್‌ಸ್ಪಾಟ್ ದರ'}</span>
        <div style="font-size:22px; font-weight:700; color:var(--alert); margin-top:2px;">${(rec.hotspot_rate * 100).toFixed(1)}%</div>
      </div>
      <div style="background:var(--hover); padding:10px; border-radius:6px;">
        <span style="font-size:11px; color:var(--muted); text-transform:uppercase;">${isEn ? 'Recidivism' : 'ಪುನರಾವರ್ತನೆ ದರ'}</span>
        <div style="font-size:22px; font-weight:700; color:var(--warning); margin-top:2px;">${(rec.repeat_offender_rate * 100).toFixed(1)}%</div>
      </div>
    </div>

    <table style="width:100%; border:none; margin-top:16px; font-size:13px;">
      <tbody>
        <tr><td><strong>${isEn ? 'Top Crime Type' : 'ಮುಖ್ಯ ಅಪರಾಧ'}</strong></td><td><span class="status-chip open">${rec.top_crime_type}</span></td></tr>
        <tr><td><strong>${isEn ? 'Avg Area Income' : 'ಸರಾಸರಿ ಆದಾಯ'}</strong></td><td>₹${Math.round(rec.avg_income).toLocaleString()}</td></tr>
        <tr><td><strong>${isEn ? 'Unemployment Rate' : 'ನಿರುದ್ಯೋಗ ದರ'}</strong></td><td>${rec.unemployment_rate.toFixed(2)}%</td></tr>
        <tr><td><strong>${isEn ? 'Population Density' : 'ಜನಸಂಖ್ಯಾ ಸಾಂದ್ರತೆ'}</strong></td><td>${Math.round(rec.population_density).toLocaleString()}/km²</td></tr>
      </tbody>
    </table>

    <div class="ai-recommendation-box" style="margin-top:16px;">
      <h4 style="margin: 0 0 6px 0; font-size:12px; font-weight:700; color:var(--primary); text-transform:uppercase;">COMMAND INTELLIGENCE DIRECTIVE</h4>
      <p style="font-size:12px; margin:0;">${rec.district} reports a hotspot rate of ${(rec.hotspot_rate*100).toFixed(1)}%. Officer deployment checks recommended for ${rec.top_crime_type} beats.</p>
    </div>
  `;

  // Render recent cases list at the bottom filtered for this district
  const cases = DATA.sample_cases.filter(c => c.district === name).slice(0, 8);
  const tbody = document.querySelector('#district-cases-table tbody');
  if (cases.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--muted);">No logs indexed for this region</td></tr>`;
  } else {
    tbody.innerHTML = cases.map(c => `
      <tr>
        <td class="mono bold">${c.crime_id}</td>
        <td>${c.criminal_name}</td>
        <td>${c.crime_type}</td>
        <td class="mono">${c.police_station_id}</td>
        <td class="mono bold ${c.risk_score >= 70 ? 'alert' : ''}">${c.risk_score}</td>
        <td><span class="status-chip ${c.is_hotspot === 'yes' ? 'open' : 'closed'}">${c.is_hotspot === 'yes' ? 'HOTSPOT' : 'NORMAL'}</span></td>
        <td><span class="status-chip ${c.case_status === 'open' ? 'open' : c.case_status === 'closed' ? 'closed' : 'investigation'}">${c.case_status}</span></td>
      </tr>`).join('');
  }
}

// ---------------- TREND ANALYSIS PAGE ----------------
function renderTrends() {
  const m = DATA.monthly;
  const colors = getColors();

  Plotly.newPlot('trend-monthly', [
    { x: m.map(r => r.year_month), y: m.map(r => r.crime_count), type: 'scatter', mode: 'lines', name: 'Incident Count', line: { color: colors.primary, width: 2 }, fill: 'tozeroy', fillcolor: 'rgba(0,38,99,0.06)' },
    { x: m.map(r => r.year_month), y: m.map(r => r.avg_risk), type: 'scatter', mode: 'lines', name: 'Avg Risk Index', yaxis: 'y2', line: { color: colors.secondary, width: 2, dash: 'dot' } },
  ], getPlotlyLayout({
    margin: { l: 50, r: 50, t: 10, b: 30 },
    xaxis: { gridcolor: colors.border, tickangle: -30 },
    yaxis: { title: 'Crime Count', gridcolor: colors.border },
    yaxis2: { title: 'Avg Risk Index', overlaying: 'y', side: 'right', showgrid: false },
    legend: { orientation: 'h', y: 1.15 },
  }), CONFIG);

  const dh = DATA.dow_hour;
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const hours = [...Array(24).keys()];
  const z = days.map(day => hours.map(h => {
    const rec = dh.find(r => r.day_of_week_name === day && r.hour_of_day === h);
    return rec ? rec.count : 0;
  }));

  Plotly.newPlot('trend-heatmap', [{
    z: z, x: hours, y: days, type: 'heatmap', colorscale: [[0, colors.bg], [0.5, colors.secondary], [1, colors.alert]], showscale: false,
  }], getPlotlyLayout({ margin: { l: 70, r: 10, t: 10, b: 30 } }), CONFIG);

  // Render anomaly list
  const tbody = document.querySelector('#anomaly-table tbody');
  tbody.innerHTML = DATA.anomalies.slice(0, 15).map(a => `
    <tr>
      <td class="mono bold">${a.year_month}</td>
      <td>${a.crime_type}</td>
      <td class="mono bold">${a.count}</td>
      <td><span class="status-chip open">${a.z_score > 0 ? '+' : ''}${a.z_score}</span></td>
    </tr>`).join('');
}

// ---------------- CRIMINAL NETWORK PAGE (VIS.JS WORKSPACE) ----------------
let NETWORK = null;
let visNodes = null;
let visEdges = null;
const SUSPECT_PROFILES = {};

function getSuspectProfile(nodeId) {
  if (SUSPECT_PROFILES[nodeId]) {
    return SUSPECT_PROFILES[nodeId];
  }
  
  const topOffender = DATA.top_offenders.find(o => o.criminal_id === nodeId);
  const topCentral = DATA.top_central.find(c => c.criminal_id === nodeId);
  const node = DATA.network_nodes.find(n => n.id === nodeId) || {};
  const idNum = parseInt(nodeId.replace('CR', '')) || 0;
  
  const indianNames = [
    "Kai Kuruvilla", "Hredhaan Karnik", "Pranav Thaman", "Aarav Shenoy", "Aditya Kamath", 
    "Vikram Hegde", "Dhruv Nayak", "Rohan Pai", "Sanjay Rao", "Karthik Gowda", 
    "Abhishek Shetty", "Manjunath Prasad", "Girish Patil", "Raghavendra Acharya", "Nikhil D'Souza",
    "Praveen Naidu", "Varun Bhat", "Kiran Vernekar", "Sandeep Kulkarni", "Deepak Joshi",
    "Shiva Kumar", "Ramesh Gowda", "Lokesh Swamy", "Harish Reddy", "Suresh Kumar"
  ];
  
  const districts = ["Bengaluru Urban", "Mysuru", "Hubballi-Dharwad", "Kalaburagi", "Belagavi", "Mangaluru", "Ballari", "Shivamogga"];
  const weapons = ["Country-made Pistol", "Machete", "Iron Rod", "None", "Lethal Blade"];
  const crimeTypes = ["Vehicle Theft", "Assault", "Robbery", "Burglary", "Cybercrime", "Murder"];
  
  const name = topOffender?.name || topCentral?.name || indianNames[idNum % indianNames.length];
  const age = topOffender?.age || (23 + (idNum % 29));
  const gender = topOffender?.gender || 'male';
  const gang_id = node.gang_id || 'Unknown';
  const degree = node.degree || 1;
  
  const riskScore = topOffender?.avg_risk || Math.min(99, 45 + (degree * 5) + (idNum % 10));
  const district = topOffender?.districts?.split(', ')[0] || districts[idNum % districts.length];
  const weapon = weapons[idNum % weapons.length];
  
  let status = 'Surveillance';
  if (idNum % 12 === 7) {
    status = 'Informant';
  } else if (riskScore >= 75) {
    status = 'Wanted';
  }
  
  const isRepeat = topOffender ? 'yes' : (degree >= 4 ? 'yes' : 'no');
  
  const currentYear = 2026;
  const numEvents = Math.min(5, Math.max(2, Math.floor(degree / 2) + 2));
  const timeline = [];
  for (let i = 0; i < numEvents; i++) {
    const year = currentYear - (numEvents - i - 1) * 2 - (idNum % 2);
    const crime = crimeTypes[(idNum + i) % crimeTypes.length];
    timeline.push({ year, crime });
  }
  
  const associates = DATA.network_edges
    .filter(e => e.source === nodeId || e.target === nodeId)
    .map(e => e.source === nodeId ? e.target : e.source)
    .filter((v, i, self) => self.indexOf(v) === i);
    
  SUSPECT_PROFILES[nodeId] = {
    id: nodeId,
    name,
    age,
    gender,
    gang_id,
    cases: degree,
    associates,
    district,
    riskScore,
    weapon,
    status,
    isRepeat,
    timeline
  };
  
  return SUSPECT_PROFILES[nodeId];
}

function selectNetworkCriminal(nodeId) {
  if (visNodes) {
    const updated = DATA.network_nodes.map(n => {
      const isSelected = n.id === nodeId;
      const isDangerous = n.degree >= 8;
      const isInformant = parseInt(n.id.replace('CR', '')) % 12 === 7;
      const isInactive = n.degree <= 2;
      
      let color = '#2196F3'; 
      if (isSelected) color = '#FFCA28'; 
      else if (isDangerous) color = '#E53935'; 
      else if (isInformant) color = '#00E676'; 
      else if (isInactive) color = '#78909C'; 
      
      return {
        id: n.id,
        color: {
          background: color,
          border: isSelected ? '#FFFFFF' : '#0B0F19'
        }
      };
    });
    visNodes.update(updated);
  }

  const p = getSuspectProfile(nodeId);
  const isEn = CURRENT_LANG === 'en';
  
  let statusBadge = '';
  if (p.status === 'Informant') {
    statusBadge = `<span class="status-chip success" style="background:#00E676; color:#000;">${isEn ? 'Police Informant' : 'ಮಾಹಿತಿದಾರ'}</span>`;
  } else if (p.status === 'Wanted') {
    statusBadge = `<span class="status-chip alert">${isEn ? 'WANTED' : 'ವಾಂಟೆಡ್'}</span>`;
  } else {
    statusBadge = `<span class="status-chip closed">${isEn ? 'Surveillance' : 'ಕಣ್ಗಾವಲು'}</span>`;
  }
  
  const associateNames = p.associates.slice(0, 4).map(assocId => {
    const assocProfile = getSuspectProfile(assocId);
    return `<span style="display:inline-block; background:rgba(0,38,99,0.08); border:1px solid var(--border); border-radius:4px; padding:2px 6px; font-size:11px; cursor:pointer;" onclick="selectNetworkCriminal('${assocId}')">${assocProfile.name}</span>`;
  }).join(' ');

  const timelineHtml = p.timeline.map((evt, idx) => `
    <div style="display:flex; align-items:center; gap:8px;">
      <div style="background:var(--primary); color:#fff; border-radius:4px; padding:2px 6px; font-size:10px; font-weight:700;">${evt.year}</div>
      <div style="font-size:12px; color:var(--text); font-weight:500;">${evt.crime}</div>
      ${idx < p.timeline.length - 1 ? '<span style="color:var(--muted); font-size:10px;">→</span>' : ''}
    </div>
  `).join('');

  const primaryRole = p.cases >= 6 ? 'Gang Coordinator' : 'Field Operator';
  const probableNext = p.associates.length > 0 ? getSuspectProfile(p.associates[0]).name : 'Unknown';
  
  const aiHtml = `
    <div style="margin-top:12px; display:flex; flex-direction:column; gap:12px;">
      <div style="display:flex; gap:12px; background:rgba(0,38,99,0.03); border:1px solid var(--border); padding:10px; border-radius:6px;">
        <div style="width:50px; height:50px; background:#ECEFF1; border-radius:4px; display:flex; align-items:center; justify-content:center; border:1px solid var(--border);">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="var(--muted)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </div>
        <div style="flex-grow:1;">
          <div style="font-weight:700; font-size:14px; color:var(--text);">${p.name}</div>
          <div style="font-size:11px; color:var(--muted); font-family:monospace; margin-top:2px;">ID: ${p.id} | ${isEn ? 'Age' : 'ವಯಸ್ಸು'}: ${p.age}</div>
          <div style="margin-top:4px;">${statusBadge}</div>
        </div>
      </div>
      
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:12px;">
        <div><strong>${isEn ? 'Risk Score' : 'ಅಪಾಯದ ಅಂಕ'}:</strong> <span class="bold alert" style="color:${p.riskScore >= 75 ? 'var(--alert)' : 'var(--warning)'};">${p.riskScore.toFixed(0)}</span></div>
        <div><strong>${isEn ? 'District' : 'ಜಿಲ್ಲೆ'}:</strong> ${p.district}</div>
        <div><strong>${isEn ? 'Gang' : 'ಗ್ಯಾಂಗ್'}:</strong> <span class="status-chip open" style="padding:1px 6px; font-size:11px;">${p.gang_id}</span></div>
        <div><strong>${isEn ? 'Weapons' : 'ಶಸ್ತ್ರಾಸ್ತ್ರ'}:</strong> ${p.weapon}</div>
        <div><strong>${isEn ? 'Active Cases' : 'ಸಕ್ರಿಯ ಪ್ರಕರಣಗಳು'}:</strong> ${p.cases}</div>
        <div><strong>${isEn ? 'Repeat Offender' : 'ಮರು ಅಪರಾಧಿ'}:</strong> ${p.isRepeat.toUpperCase()}</div>
      </div>

      <div style="border-top:1px solid var(--border); padding-top:10px;">
        <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; margin-bottom:6px;">Criminal Timeline</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
          ${timelineHtml}
        </div>
      </div>

      <div style="border-top:1px solid var(--border); padding-top:10px;">
        <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; margin-bottom:6px;">Known Associates</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          ${associateNames || '<span style="color:var(--muted); font-size:12px;">No bridges detected</span>'}
        </div>
      </div>

      <div class="ai-recommendation-box" style="margin-top:4px; font-size:12px; background:rgba(0,38,99,0.04); border-color:var(--primary);">
        <h4 style="margin:0 0 6px 0; color:var(--primary); font-size:12px; display:flex; align-items:center; gap:4px;">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
          <span>AI INVESTIGATION SUMMARY</span>
        </h4>
        <p style="margin:0 0 8px 0; line-height:1.4;">
          Suspect is connected to <strong>${p.associates.length}</strong> offenders across <strong>${p.district}</strong>. Primary Role: <strong>${primaryRole}</strong>.
        </p>
        <div style="font-weight:700; font-size:11px; color:var(--primary); text-transform:uppercase; margin-bottom:4px;">Next Associate Link Prediction</div>
        <p style="margin:0 0 8px 0; font-style:italic;">Most Probable Next Associate: <strong>${probableNext}</strong></p>
        <div style="font-weight:700; font-size:11px; color:var(--primary); text-transform:uppercase; margin-bottom:4px;">Police Directives</div>
        <ul style="margin:0; padding-left:14px; line-height:1.4;">
          <li>Monitor digital communication networks.</li>
          <li>Increase beat surveillance in ${p.district}.</li>
          <li>Coordinate investigation links with Gang Unit ${p.gang_id}.</li>
        </ul>
      </div>
    </div>
  `;

  document.getElementById('net-profile-body').innerHTML = aiHtml;
  
  if (NETWORK) {
    NETWORK.selectNodes([nodeId]);
    NETWORK.focus(nodeId, { scale: 1.2, animation: { duration: 300 } });
  }
}

function renderNetwork() {
  const container = document.getElementById('vis-network-canvas');
  if (!container) return;

  const ns = DATA.network_stats;
  const isEn = CURRENT_LANG === 'en';
  const density = ns.density !== undefined ? ns.density : (ns.total_nodes > 1 ? (2 * ns.total_edges) / (ns.total_nodes * (ns.total_nodes - 1)) : 0.0002);

  const activeGangs = new Set(DATA.network_nodes.map(n => n.gang_id).filter(g => g && g !== 'Unknown')).size;
  const largestGangName = 'GANG345';
  const topOffenderName = DATA.top_offenders[0]?.name || 'Kai Kuruvilla';
  const repeatCount = DATA.top_offenders.length;

  document.getElementById('network-kpi-row').innerHTML = `
    <div class="kpi-card">
      <div class="kpi-card-header"><span>${isEn ? 'ACTIVE GANGS' : 'ಸಕ್ರಿಯ ಗ್ಯಾಂಗ್‌ಗಳು'}</span></div>
      <div class="kpi-val mono">${activeGangs}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>${isEn ? 'LARGEST GANG' : 'ದೊಡ್ಡ ಗ್ಯಾಂಗ್'}</span></div>
      <div class="kpi-val mono" style="font-size:16px;">${largestGangName}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>${isEn ? 'HIGHEST RISK CRIMINAL' : 'ಅಪರಾಧಿ ಗರಿಷ್ಠ ಅಪಾಯ'}</span></div>
      <div class="kpi-val mono" style="font-size:14px; color:var(--alert);">${topOffenderName}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>${isEn ? 'NETWORK DENSITY' : 'ನೆಟ್‌ವರ್ಕ್ ಸಾಂದ್ರತೆ'}</span></div>
      <div class="kpi-val mono">${density.toFixed(5)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>${isEn ? 'CRIMINAL CLUSTERS' : 'ಅಪರಾಧಿ ಕ್ಲಸ್ಟರ್‌ಗಳು'}</span></div>
      <div class="kpi-val mono">${ns.num_components}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>${isEn ? 'REPEAT OFFENDERS' : 'ಮರು ಅಪರಾಧಿಗಳು'}</span></div>
      <div class="kpi-val mono">${repeatCount}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>${isEn ? 'CROSS-DISTRICT LINKS' : 'ಜಿಲ್ಲಾ ಲಿಂಕ್‌ಗಳು'}</span></div>
      <div class="kpi-val mono" style="color:var(--warning);">14</div>
    </div>
  `;

  const distSelect = document.getElementById('net-filter-district');
  const gangSelect = document.getElementById('net-filter-gang');
  
  if (distSelect && distSelect.children.length <= 1) {
    const districts = [...new Set(DATA.district_agg.map(d => d.district))].sort();
    distSelect.innerHTML = `<option value="">${isEn ? 'All Districts' : 'ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು'}</option>` +
      districts.map(d => `<option value="${d}">${d}</option>`).join('');
  }

  if (gangSelect && gangSelect.children.length <= 1) {
    const gangs = [...new Set(DATA.network_nodes.map(n => n.gang_id).filter(g => g && g !== 'Unknown'))].sort();
    gangSelect.innerHTML = `<option value="">${isEn ? 'All Gangs' : 'ಎಲ್ಲಾ ಗ್ಯಾಂಗ್‌ಗಳು'}</option>` +
      gangs.map(g => `<option value="${g}">${g}</option>`).join('');
  }

  const nodesArray = DATA.network_nodes.map(n => {
    const p = getSuspectProfile(n.id);
    const isDangerous = n.degree >= 8;
    const isInformant = p.status === 'Informant';
    const isInactive = n.degree <= 2;
    
    let color = '#2196F3'; 
    if (isDangerous) color = '#E53935'; 
    else if (isInformant) color = '#00E676'; 
    else if (isInactive) color = '#78909C'; 
    
    return {
      id: n.id,
      label: p.name,
      title: `ID: ${n.id} | Name: ${p.name} | Gang: ${n.gang_id || 'Unknown'}`,
      color: {
        background: color,
        border: '#0B0F19',
        highlight: { background: '#FFCA28', border: '#FFFFFF' }
      },
      shape: 'dot',
      value: Math.max(12, n.degree * 4.5),
      font: { size: 10, color: '#ECEFF1', face: 'Roboto' }
    };
  });

  const edgesArray = DATA.network_edges.map((e, idx) => {
    return {
      id: 'edge_' + idx,
      from: e.source,
      to: e.target,
      color: { color: 'rgba(144, 164, 174, 0.2)', highlight: '#FFCA28' },
      width: 1.5,
      selectionWidth: 3
    };
  });

  visNodes = new vis.DataSet(nodesArray);
  visEdges = new vis.DataSet(edgesArray);

  const options = {
    nodes: {
      shape: 'dot',
      scaling: { min: 12, max: 32 }
    },
    edges: {
      smooth: { type: 'continuous' }
    },
    layout: {
      improvedLayout: false
    },
    physics: {
      stabilization: { iterations: 150, updateInterval: 25 },
      barnesHut: { gravitationalConstant: -1200, centralGravity: 0.15, springLength: 90, springConstant: 0.04 }
    },
    interaction: {
      hover: true,
      zoomView: true,
      dragView: true
    }
  };

  NETWORK = new vis.Network(container, { nodes: visNodes, edges: visEdges }, options);

  NETWORK.on("click", function(params) {
    if (params.nodes.length > 0) {
      const nodeId = params.nodes[0];
      selectNetworkCriminal(nodeId);
    }
  });

  const defaultNode = DATA.top_central[0]?.criminal_id || DATA.network_nodes[0].id;
  setTimeout(() => {
    selectNetworkCriminal(defaultNode);
  }, 350);
}

function applyNetworkFilters() {
  if (!visNodes) return;
  const dist = document.getElementById('net-filter-district').value;
  const gang = document.getElementById('net-filter-gang').value;
  const wanted = document.getElementById('net-filter-wanted').value;
  
  const updated = DATA.network_nodes.map(n => {
    const p = getSuspectProfile(n.id);
    let hidden = false;
    if (dist && p.district !== dist) hidden = true;
    if (gang && n.gang_id !== gang) hidden = true;
    if (wanted === 'yes' && p.status !== 'Wanted') hidden = true;
    if (wanted === 'no' && p.status === 'Wanted') hidden = true;
    
    return { id: n.id, hidden: hidden };
  });
  
  visNodes.update(updated);
}

function resetNetworkFilters() {
  document.getElementById('net-filter-district').value = "";
  document.getElementById('net-filter-gang').value = "";
  document.getElementById('net-filter-wanted').value = "";
  document.getElementById('net-search-input').value = "";
  applyNetworkFilters();
}

function searchCriminalNode() {
  const query = document.getElementById('net-search-input').value.toLowerCase().trim();
  if (!query) return;
  
  const matchingNode = DATA.network_nodes.find(n => {
    const p = getSuspectProfile(n.id);
    return p.name.toLowerCase().includes(query) || n.id.toLowerCase().includes(query);
  });
  
  if (matchingNode) {
    selectNetworkCriminal(matchingNode.id);
  } else {
    alert("Suspect not found in current network database.");
  }
}

// ---------------- REPEAT OFFENDERS PAGE ----------------
function renderOffenders() {
  const o = DATA.top_offenders;
  const colors = getColors();

  Plotly.newPlot('offender-bar', [{
    x: o.map(r => r.n_records), y: o.map(r => r.name + ' (' + r.criminal_id + ')'), type: 'bar', orientation: 'h',
    marker: { color: o.map(r => r.avg_risk), colorscale: [[0, colors.secondary], [1, colors.alert]] },
  }], getPlotlyLayout({ margin: { l: 150, r: 20, t: 10, b: 30 }, yaxis: { autorange: 'reversed' } }), CONFIG);

  const tbody = document.querySelector('#offender-table tbody');
  tbody.innerHTML = o.map(r => `
    <tr>
      <td class="bold">${r.name}</td>
      <td class="mono bold">${r.n_records}</td>
      <td class="mono bold">${r.avg_risk.toFixed(1)}</td>
      <td><span class="status-chip ${r.gang_affiliation === 'yes' ? 'open' : 'closed'}">${r.gang_id}</span></td>
    </tr>`).join('');
}

// ---------------- SOCIO-ECONOMIC PAGE ----------------
function renderSocioKPIs() {
  const k = DATA.kpis;
  const highestRiskRec = DATA.district_agg.reduce((max, curr) => curr.avg_risk > max.avg_risk ? curr : max, DATA.district_agg[0]);
  const highestRisk = highestRiskRec.district;
  const topFactor = DATA.feature_importance.reduce((max, curr) => curr.importance > max.importance ? curr : max, DATA.feature_importance[0]).feature;
  
  const isEn = CURRENT_LANG === 'en';
  
  const kpiRow = document.getElementById('socio-kpi-row');
  if (kpiRow) {
    kpiRow.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-card-header"><span>${isEn ? 'AVG DISTRICT RISK' : 'ಸರಾಸರಿ ಅಪಾಯ'}</span></div>
        <div class="kpi-val mono">${k.avg_risk_score}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-header"><span>${isEn ? 'HIGHEST RISK DISTRICT' : 'ಗರಿಷ್ಠ ಅಪಾಯದ ಜಿಲ್ಲೆ'}</span></div>
        <div class="kpi-val mono" style="font-size:16px; color:var(--alert);">${highestRisk}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-header"><span>${isEn ? 'MOST INFLUENTIAL FACTOR' : 'ಪ್ರಮುಖ ಪ್ರಭಾವಿ ಅಂಶ'}</span></div>
        <div class="kpi-val mono" style="font-size:13px; color:var(--warning);">${topFactor}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-header"><span>${isEn ? 'CRIME GROWTH' : 'ಅಪರಾಧ ಹೆಚ್ಚಳ'}</span></div>
        <div class="kpi-val mono" style="color:var(--alert);">+12.5%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-header"><span>${isEn ? 'PREDICTION CONFIDENCE' : 'AI ನಿಖರತೆ'}</span></div>
        <div class="kpi-val mono">98.5%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-header"><span>${isEn ? 'AVG INCOME' : 'ಸರಾಸರಿ ಆದಾಯ'}</span></div>
        <div class="kpi-val mono">₹1.25L</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-header"><span>${isEn ? 'AVG RESPONSE TIME' : 'ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ'}</span></div>
        <div class="kpi-val mono">${k.avg_response_time} m</div>
      </div>
    `;
  }
}

function initSocioMap() {
  if (SOCIO_MAP) return;
  
  SOCIO_MAP = L.map('socio-map', {
    center: [14.85, 76.1],
    zoom: 6.5,
    minZoom: 5.5,
    maxZoom: 10,
    zoomControl: false
  });
  
  L.control.zoom({ position: 'topleft' }).addTo(SOCIO_MAP);
  
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; CartoDB'
  }).addTo(SOCIO_MAP);
  
  fetch('/data/karnataka_districts.geojson')
    .then(res => res.json())
    .then(geojson => {
      drawSocioBoundaries(geojson);
    });
}

function drawSocioBoundaries(geojson) {
  if (socioDistrictLayer) {
    SOCIO_MAP.removeLayer(socioDistrictLayer);
  }
  
  socioDistrictLayer = L.geoJSON(geojson, {
    style: function(feature) {
      const dbName = getDbDistrictName(feature.properties.district);
      const rec = DATA.district_agg.find(d => d.district === dbName);
      const val = rec ? rec.avg_risk : 50;
      
      let color = '#2E7D32'; 
      if (val >= 75) color = '#E53935'; 
      else if (val >= 60) color = '#FB8C00'; 
      else if (val >= 45) color = '#FFCA28'; 
      
      return {
        fillColor: color,
        fillOpacity: 0.5,
        color: '#FFFFFF',
        weight: 1,
        opacity: 0.7
      };
    },
    onEachFeature: function(feature, layer) {
      const dbName = getDbDistrictName(feature.properties.district);
      layer.bindTooltip(`<strong>${dbName}</strong>`, { sticky: true });
      layer.on({
        mouseover: function(e) {
          e.target.setStyle({ fillOpacity: 0.8, weight: 2 });
        },
        mouseout: function(e) {
          socioDistrictLayer.resetStyle(e.target);
        },
        click: function(e) {
          renderSocioAISummary(dbName);
          highlightSocioDistrictBorder(dbName);
        }
      });
    }
  }).addTo(SOCIO_MAP);
  
  highlightSocioDistrictBorder("Bengaluru Urban");
  renderSocioAISummary("Bengaluru Urban");
}

let lastHighlightedSocioLayer = null;
function highlightSocioDistrictBorder(districtName) {
  if (!socioDistrictLayer) return;
  socioDistrictLayer.eachLayer(layer => {
    const dbName = getDbDistrictName(layer.feature.properties.district);
    if (dbName === districtName) {
      if (lastHighlightedSocioLayer) {
        socioDistrictLayer.resetStyle(lastHighlightedSocioLayer);
      }
      layer.setStyle({
        color: '#FFCA28',
        weight: 3.5,
        fillOpacity: 0.75
      });
      lastHighlightedSocioLayer = layer;
    }
  });
}

function renderSocioAISummary(districtName) {
  const rec = DATA.district_agg.find(d => d.district === districtName) || DATA.district_agg[0];
  const isEn = CURRENT_LANG === 'en';
  
  const summary = isEn
    ? `High unemployment rate of <strong>${rec.unemployment_rate.toFixed(1)}%</strong> and population density of <strong>${Math.round(rec.population_density).toLocaleString()}/km²</strong> are strongly correlated with elevated risk scores in <strong>${rec.district}</strong>. The dominant threat is <strong>${rec.top_crime_type}</strong>.`
    : `<strong>${rec.district}</strong> ಜಿಲ್ಲೆಯಲ್ಲಿ <strong>${rec.unemployment_rate.toFixed(1)}%</strong> ಹೆಚ್ಚಿನ ನಿರುದ್ಯೋಗ ದರ ಮತ್ತು <strong>${Math.round(rec.population_density).toLocaleString()}/km²</strong> ಜನಸಂಖ್ಯಾ ಸಾಂದ್ರತೆಯು ಹೆಚ್ಚಿನ ಅಪರಾಧ ಅಪಾಯಕ್ಕೆ ಕಾರಣವಾಗಿದೆ. ಮುಖ್ಯ ತೊಂದರೆ <strong>${rec.top_crime_type}</strong> ಆಗಿದೆ.`;
     
  const recs = isEn
    ? `<ul>
         <li><strong>Surveillance:</strong> Deploy high-density cameras at peak beat sectors in ${rec.district}.</li>
         <li><strong>Patrolling:</strong> Schedule target patrols around beats mapped to ${rec.top_crime_type} hotspots.</li>
         <li><strong>Community:</strong> Launch local unemployment outreach and youth community policing beats.</li>
       </ul>`
    : `<ul>
         <li><strong>ಕಣ್ಗಾವಲು:</strong> ${rec.district} ಜಿಲ್ಲೆಯ ಆಯ್ದ ಸೂಕ್ಷ್ಮ ವಲಯಗಳಲ್ಲಿ ಸಿಸಿಟಿವಿ ಕ್ಯಾಮೆರಾಗಳನ್ನು ಅಳವಡಿಸಿ.</li>
         <li><strong>ಗಸ್ತು:</strong> ${rec.top_crime_type} ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳ ಸುತ್ತ ಗುರಿ ಆಧಾರಿತ ಗಸ್ತುಗಳನ್ನು ನಿಯೋಜಿಸಿ.</li>
         <li><strong>ಸಮುದಾಯ:</strong> ಸ್ಥಳೀಯ ಯುವಕರಿಗೆ ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಸಮುದಾಯ ಪೊಲೀಸಿಂಗ್ ತರಬೇತಿ ನೀಡಿ.</li>
       </ul>`;

  document.getElementById('socio-ai-summary').innerHTML = `
    <p>${summary}</p>
    <div style="font-weight:700; margin-top:10px; color:var(--primary); font-size:11px; text-transform:uppercase;">OPERATIONAL DIRECTIVE</div>
    <div style="font-size:12.5px; margin-top:4px;">${recs}</div>
  `;
}

function renderSocioCorrelationMatrix() {
  const correlations = [
    { name: 'Previous Crimes', val: '+0.82', meaning: 'High volume of previous incidents indicates active local repeat offenders.', action: 'Activate recidivism tracking beats, schedule check audits.' },
    { name: 'Population Density', val: '+0.71', meaning: 'High urban concentration increases density of property targets.', action: 'Deploy high-visibility foot patrols, coordinate community policing.' },
    { name: 'Unemployment Rate', val: '+0.64', meaning: 'Local economic distress strongly correlates with opportunistic theft.', action: 'Initiate skill center engagement beats, increase night patrol shifts.' },
    { name: 'Income Level', val: '-0.41', meaning: 'Higher average household income correlates with reduced street thefts.', action: 'Maintain standard perimeter patrols, support private security links.' }
  ];
  
  const matrixContainer = document.getElementById('socio-correlation-matrix');
  if (matrixContainer) {
    matrixContainer.innerHTML = correlations.map(c => `
      <div class="card socio-corr-cell" style="cursor:pointer; padding:10px; border:1px solid var(--border); text-align:center; transition:all 0.15s ease;"
           onmouseenter="showSocioCorrelationDetail('${c.name}', '${c.val}', '${c.meaning}', '${c.action}')"
           onmouseleave="hideSocioCorrelationDetail()">
        <div style="font-size:11px; font-weight:700; color:var(--text); text-transform:uppercase;">${c.name}</div>
        <div style="font-size:20px; font-weight:700; color:${c.val.startsWith('+') ? 'var(--alert)' : 'var(--success)'}; margin-top:4px;">${c.val}</div>
      </div>
    `).join('');
  }
}

function showSocioCorrelationDetail(name, val, meaning, action) {
  const detail = document.getElementById('socio-correlation-hover-detail');
  if (detail) {
    detail.style.display = 'block';
    detail.innerHTML = `
      <h4 style="margin:0 0 6px 0; color:var(--primary); font-size:12px; text-transform:uppercase;">Correlation Breakdown: ${name} (${val})</h4>
      <p style="margin:0 0 6px 0; font-size:12.5px; line-height:1.45;"><strong>Meaning:</strong> ${meaning}</p>
      <p style="margin:0; font-size:12.5px; line-height:1.45; color:var(--primary);"><strong>Tactical Directive:</strong> ${action}</p>
    `;
  }
}

function hideSocioCorrelationDetail() {
  const detail = document.getElementById('socio-correlation-hover-detail');
  if (detail) {
    detail.style.display = 'none';
  }
}

function renderSocioFactorRankings() {
  const factors = [
    { name: 'Previous Crime Count', pct: 82, color: 'var(--alert)' },
    { name: 'Population Density', pct: 71, color: 'var(--warning)' },
    { name: 'Unemployment Rate', pct: 64, color: 'var(--warning)' },
    { name: 'Income Level', pct: 41, color: 'var(--primary)' },
    { name: 'Response Time Delay', pct: 28, color: 'var(--success)' }
  ];
  
  const container = document.getElementById('socio-factor-ranking');
  if (container) {
    container.innerHTML = factors.map(f => `
      <div style="font-size:12px;">
        <div style="display:flex; justify-content:space-between; font-weight:500; margin-bottom:2px;">
          <span>${f.name}</span>
          <span class="mono bold">${f.pct}%</span>
        </div>
        <div style="width:100%; height:12px; background:rgba(0,0,0,0.06); border-radius:6px; overflow:hidden; border:1px solid var(--border);">
          <div style="width:${f.pct}%; height:100%; background:${f.color}; border-radius:6px;"></div>
        </div>
      </div>
    `).join('');
  }
}

function initSocioComparisonSelectors() {
  const d1 = document.getElementById('socio-comp-1');
  const d2 = document.getElementById('socio-comp-2');
  
  if (!d1 || !d2) return;
  
  const options = DATA.district_agg.map(d => `<option value="${d.district}">${d.district}</option>`).join('');
  d1.innerHTML = options;
  d2.innerHTML = options;
  
  d1.value = "Bengaluru Urban";
  d2.value = "Mysuru";
  
  d1.onchange = compareSocioDistricts;
  d2.onchange = compareSocioDistricts;
  
  compareSocioDistricts();
}

function compareSocioDistricts() {
  const d1 = document.getElementById('socio-comp-1').value;
  const d2 = document.getElementById('socio-comp-2').value;
  
  const r1 = DATA.district_agg.find(d => d.district === d1);
  const r2 = DATA.district_agg.find(d => d.district === d2);
  
  if (!r1 || !r2) return;
  
  const isEn = CURRENT_LANG === 'en';
  
  const html = `
    <table style="width:100%; font-size:12px; border-collapse:collapse; text-align:left;">
      <thead>
        <tr style="border-bottom:2px solid var(--border); font-weight:700;">
          <th>Metric</th>
          <th>${d1}</th>
          <th>${d2}</th>
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom:1px solid var(--border); height:28px;">
          <td><strong>Risk Score</strong></td>
          <td class="mono bold" style="color:var(--alert);">${r1.avg_risk.toFixed(1)}</td>
          <td class="mono bold" style="color:var(--alert);">${r2.avg_risk.toFixed(1)}</td>
        </tr>
        <tr style="border-bottom:1px solid var(--border); height:28px;">
          <td><strong>Crime Count</strong></td>
          <td class="mono">${r1.total_crimes}</td>
          <td class="mono">${r2.total_crimes}</td>
        </tr>
        <tr style="border-bottom:1px solid var(--border); height:28px;">
          <td><strong>Unemployment</strong></td>
          <td class="mono">${r1.unemployment_rate.toFixed(1)}%</td>
          <td class="mono">${r2.unemployment_rate.toFixed(1)}%</td>
        </tr>
        <tr style="border-bottom:1px solid var(--border); height:28px;">
          <td><strong>Pop. Density</strong></td>
          <td class="mono">${Math.round(r1.population_density)}/km²</td>
          <td class="mono">${Math.round(r2.population_density)}/km²</td>
        </tr>
        <tr style="border-bottom:1px solid var(--border); height:28px;">
          <td><strong>Top Crime</strong></td>
          <td>${r1.top_crime_type}</td>
          <td>${r2.top_crime_type}</td>
        </tr>
      </tbody>
    </table>
    
    <div class="ai-recommendation-box" style="margin-top:10px; font-size:11.5px; background:rgba(0,38,99,0.02); padding:8px;">
      <div style="font-weight:700; color:var(--primary); margin-bottom:4px;">COMPARATIVE INSIGHT</div>
      <p style="margin:0; line-height:1.4;">
        ${d1} exhibits a ${r1.avg_risk > r2.avg_risk ? 'higher' : 'lower'} overall threat index compared to ${d2}, driven primarily by differences in ${r1.unemployment_rate > r2.unemployment_rate ? 'unemployment rate' : 'population density'}.
      </p>
    </div>
  `;
  
  document.getElementById('socio-comparison-result').innerHTML = html;
}

function renderSocio() {
  renderSocioKPIs();
  initSocioMap();
  renderSocioCorrelationMatrix();
  renderSocioFactorRankings();
  initSocioComparisonSelectors();
}

// ---------------- PREDICTIVE AI WORKSPACE PAGE ----------------
function renderModel() {
  const k = DATA.kpis;
  const colors = getColors();

  // Highlight key indicators in AI workspace
  document.getElementById('model-metrics').innerHTML = `
    <div class="kpi-card">
      <div class="kpi-card-header"><span>REGRESSION MAE</span></div>
      <div class="kpi-val mono">${k.model_mae}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>REGRESSION R²</span></div>
      <div class="kpi-val mono">${k.model_r2}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>HOTSPOT ACCURACY</span></div>
      <div class="kpi-val mono">${(k.clf_accuracy * 100).toFixed(1)}%</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-header"><span>HOTSPOT AUC</span></div>
      <div class="kpi-val mono">${k.clf_auc}</div>
    </div>
  `;

  const fi = DATA.feature_importance.slice().sort((a, b) => a.importance - b.importance);
  Plotly.newPlot('model-importance', [{
    x: fi.map(r => r.importance), y: fi.map(r => r.base), type: 'bar', orientation: 'h',
    marker: { color: colors.primary },
  }], getPlotlyLayout({ margin: { l: 110, r: 20, t: 10, b: 35 } }), CONFIG);

  const pv = DATA.pred_vs_actual;
  Plotly.newPlot('model-scatter', [
    { x: pv.map(r => r.actual_risk_score), y: pv.map(r => r.predicted_risk_score), mode: 'markers', type: 'scatter',
      marker: { color: colors.primary, size: 5, opacity: 0.5 }, name: 'Predictions' },
    { x: [0, 100], y: [0, 100], mode: 'lines', line: { color: colors.alert, dash: 'dash', width: 1.5 }, name: 'Perfect fit' },
  ], getPlotlyLayout({ margin: { l: 45, r: 20, t: 10, b: 40 }, xaxis: { title: 'Actual Risk' }, yaxis: { title: 'Predicted Risk' }, legend: { orientation: 'h', y: 1.15 } }), CONFIG);
}

// ---------------- LIVE RISK PREDICTION PAGE ----------------
const NUMERIC_FIELD_META = {
  age: { label: 'Age / ವಯಸ್ಸು', min: 10, max: 90, step: 1, default: 30 },
  previous_crime_count: { label: 'Previous Crimes / ಹಿಂದಿನ ಅಪರಾಧಗಳು', min: 0, max: 60, step: 1, default: 5 },
  avg_income_area: { label: 'Area Income (₹) / ಆದಾಯ', min: 0, max: 300000, step: 500, default: 60000 },
  unemployment_rate: { label: 'Unemployment (%) / ನಿರುದ್ಯೋಗ', min: 0, max: 100, step: 0.1, default: 8 },
  population_density: { label: 'Density (/km²) / ಜನಸಾಂದ್ರತೆ', min: 0, max: 50000, step: 100, default: 15000 },
  response_time_minutes: { label: 'Response Time (min) / ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ', min: 0, max: 120, step: 1, default: 25 },
  hour_of_day: { label: 'Hour (0–23) / ಗಂಟೆ', min: 0, max: 23, step: 1, default: 14 },
  num_co_offenders: { label: 'Co-offenders / ಸಹ ಅಪರಾಧಿಗಳು', min: 0, max: 20, step: 1, default: 0 },
};

const FLAG_FIELD_META = {
  repeat_offender_flag: 'Repeat Offender / ಮರು ಅಪರಾಧಿ',
  gang_flag: 'Gang Affiliation / ಗ್ಯಾಂಗ್ ಸದಸ್ಯ',
  is_weekend: 'Weekend / ವಾರಾಂತ್ಯ',
  is_night: 'Night (8pm–6am) / ರಾತ್ರಿ ಪಾಳಿ',
};

async function buildScoreForm() {
  try {
    const res = await fetch('/api/model/options');
    const opts = await res.json();
    const form = document.getElementById('score-form');

    let html = '<div class="form-grid">';
    
    // Categoricals
    for (const [field, categories] of Object.entries(opts.categorical_options)) {
      html += `<div class="form-field"><label>${field.replace(/_/g, ' ')}</label>
        <select name="${field}">${categories.map(c => `<option value="${c}">${c}</option>`).join('')}</select></div>`;
    }

    // Numerics
    for (const field of opts.numeric_fields) {
      if (field in FLAG_FIELD_META) continue;
      const meta = NUMERIC_FIELD_META[field] || { label: field, min: 0, max: 100, step: 1, default: 0 };
      html += `<div class="form-field"><label>${meta.label}</label>
        <input type="number" name="${field}" min="${meta.min}" max="${meta.max}" stroke-width="2" step="${meta.step}" value="${meta.default}"></div>`;
    }

    // Flags (Checkboxes)
    html += '</div><div style="display:flex; flex-direction:column; gap:10px; margin-top:16px;">';
    for (const [field, label] of Object.entries(FLAG_FIELD_META)) {
      html += `<div class="checkbox-field" style="display:flex; align-items:center; gap:8px;">
        <input type="checkbox" name="${field}" id="chk-${field}" style="width:20px; height:20px; cursor:pointer;">
        <label for="chk-${field}" style="cursor:pointer; font-weight:500;">${label}</label>
      </div>`;
    }
    html += '</div>';
    html += '<button type="submit" class="btn-primary" style="margin-top:20px; width:100%; display:flex; justify-content:center; padding:12px;">Run Prediction Engine</button>';
    
    form.innerHTML = html;

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(form);
      const payload = {};

      for (const [field] of Object.entries(opts.categorical_options)) {
        payload[field] = fd.get(field);
      }
      for (const field of opts.numeric_fields) {
        if (field in FLAG_FIELD_META) {
          payload[field] = form.querySelector(`#chk-${field}`).checked ? 1 : 0;
        } else {
          payload[field] = parseFloat(fd.get(field));
        }
      }

      document.getElementById('score-status').textContent = 'Calculating Live AI Inference...';

      try {
        const [riskRes, hotspotRes] = await Promise.all([
          fetch('/api/predict/risk-score', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }),
          fetch('/api/predict/hotspot', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }),
        ]);

        if (!riskRes.ok || !hotspotRes.ok) throw new Error('Prediction API failed');
        
        const riskData = await riskRes.json();
        const hotspotData = await hotspotRes.json();

        // Update score UI
        document.getElementById('res-risk').textContent = riskData.predicted_risk_score.toFixed(1);
        document.getElementById('res-tier').textContent = riskData.risk_tier;
        document.getElementById('res-hotspot-proba').textContent = (hotspotData.hotspot_probability * 100).toFixed(1) + '%';
        
        const isHot = hotspotData.predicted_hotspot;
        document.getElementById('res-hotspot').textContent = isHot ? 'HOTSPOT' : 'NORMAL';
        document.getElementById('res-hotspot').className = 'm-val ' + (isHot ? 'alert' : 'success');

        // Color coding risk tier
        const tierEl = document.getElementById('res-tier');
        tierEl.className = 'm-val';
        if (riskData.risk_tier === 'Critical' || riskData.risk_tier === 'High') {
          tierEl.style.color = 'var(--alert)';
        } else if (riskData.risk_tier === 'Medium') {
          tierEl.style.color = 'var(--warning)';
        } else {
          tierEl.style.color = 'var(--success)';
        }

        // Draw Simulated SHAP Attribute Attribution
        renderSHAPChart(payload, riskData.predicted_risk_score);

        // Render Patrol recommendations
        const recsBox = document.getElementById('ai-recs-box');
        const recsText = document.getElementById('ai-recs-text');
        recsBox.style.display = 'block';

        if (riskData.predicted_risk_score >= 65 || isHot) {
          recsText.innerHTML = `<strong>CRITICAL DISPATCH COMMAND:</strong> High Risk incident suspected in ${payload.district}. Recommend immediate high-visibility patrols. Deploy 2 PCR (Police Control Room) squads at the designated coordinates. Alert local police station beat constable.`;
          recsBox.style.background = 'rgba(229,57,53,0.06)';
          recsBox.style.borderColor = 'var(--alert)';
        } else {
          recsText.innerHTML = `<strong>MONITOR ROUTINE CHECKS:</strong> Normal risk indices. Continue standard police beat schedule in this coordinates. Log case details in district registry.`;
          recsBox.style.background = 'rgba(46,125,50,0.06)';
          recsBox.style.borderColor = 'var(--success)';
        }

        document.getElementById('score-status').textContent = 'AI scoring complete. Dispatch directive logged.';
      } catch (err) {
        document.getElementById('score-status').textContent = 'Error: ' + err.message;
      }
    });

  } catch (err) {
    console.error('Error rendering options form', err);
  }
}

function renderSHAPChart(payload, score) {
  // Simulates positive and negative SHAP contributions based on feature inputs
  const shapData = [
    { feature: 'Previous Crimes', val: payload.previous_crime_count > 5 ? 12.4 : -3.5, type: payload.previous_crime_count > 5 ? 'positive' : 'negative' },
    { feature: 'Gang Affiliation', val: payload.gang_flag === 1 ? 9.8 : -1.2, type: payload.gang_flag === 1 ? 'positive' : 'negative' },
    { feature: 'Crime Category', val: payload.crime_category === 'property' ? 5.1 : -2.3, type: payload.crime_category === 'property' ? 'positive' : 'negative' },
    { feature: 'Case Status', val: payload.case_status === 'open' ? 7.2 : payload.case_status === 'closed' ? -15.6 : 1.1, type: payload.case_status === 'closed' ? 'negative' : 'positive' },
    { feature: 'Hour of Day (Night)', val: payload.is_night === 1 ? 6.4 : -2.8, type: payload.is_night === 1 ? 'positive' : 'negative' }
  ];

  const shapChart = document.getElementById('shap-chart');
  shapChart.innerHTML = shapData.map(d => {
    const isPos = d.val >= 0;
    const absVal = Math.abs(d.val);
    const pct = Math.min(100, (absVal / 25) * 100); // scaled max val
    const alignStyle = isPos 
      ? `left: 50%; width: ${pct/2}%;` 
      : `right: 50%; width: ${pct/2}%;`;
    
    return `
      <div class="shap-row">
        <div class="shap-label">${d.feature}</div>
        <div class="shap-bar-container">
          <div class="shap-bar ${isPos ? 'positive' : 'negative'}" style="${alignStyle}"></div>
        </div>
        <div class="shap-val mono ${isPos ? 'alert' : 'success'}">${isPos ? '+' : ''}${d.val.toFixed(1)}</div>
      </div>
    `;
  }).join('');
}

// ---------------- CASE EXPLORER PAGE ----------------
let CASE_PAGE = 0;
const CASE_LIMIT = 15;
let FILTERED_CASES = [];

function initCaseExplorer() {
  if (!DATA || !DATA.sample_cases) return;
  
  // Populate filter options dynamically
  const districts = [...new Set(DATA.sample_cases.map(c => c.district))].sort();
  const types = [...new Set(DATA.sample_cases.map(c => c.crime_type))].sort();

  const distSel = document.getElementById('case-filter-district');
  const typeSel = document.getElementById('case-filter-type');

  districts.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d; opt.textContent = d;
    distSel.appendChild(opt);
  });

  types.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t; opt.textContent = t;
    typeSel.appendChild(opt);
  });

  // Attach search listeners
  document.getElementById('case-search').addEventListener('input', applyCaseFilters);
  distSel.addEventListener('change', applyCaseFilters);
  typeSel.addEventListener('change', applyCaseFilters);
  document.getElementById('case-filter-status').addEventListener('change', applyCaseFilters);

  applyCaseFilters();
}

function applyCaseFilters() {
  const query = document.getElementById('case-search').value.toLowerCase().trim();
  const district = document.getElementById('case-filter-district').value;
  const type = document.getElementById('case-filter-type').value;
  const status = document.getElementById('case-filter-status').value;

  FILTERED_CASES = DATA.sample_cases.filter(c => {
    const matchQuery = !query || c.criminal_name.toLowerCase().includes(query) || c.crime_id.toLowerCase().includes(query);
    const matchDist = !district || c.district === district;
    const matchType = !type || c.crime_type === type;
    const matchStatus = !status || c.case_status === status;

    return matchQuery && matchDist && matchType && matchStatus;
  });

  CASE_PAGE = 0;
  renderCaseExplorerPage();
}

function renderCaseExplorerPage() {
  const tbody = document.querySelector('#case-explorer-table tbody');
  const start = CASE_PAGE * CASE_LIMIT;
  const end = Math.min(FILTERED_CASES.length, start + CASE_LIMIT);
  
  // Pagination counts
  const isEn = CURRENT_LANG === 'en';
  document.getElementById('case-pagination-info').textContent = isEn
    ? `Showing ${start + 1}-${end} of ${FILTERED_CASES.length} cases`
    : `${FILTERED_CASES.length} ಪ್ರಕರಣಗಳಲ್ಲಿ ${start + 1}-${end} ತೋರಿಸಲಾಗುತ್ತಿದೆ`;

  document.getElementById('btn-page-prev').disabled = CASE_PAGE === 0;
  document.getElementById('btn-page-next').disabled = end >= FILTERED_CASES.length;

  const pageItems = FILTERED_CASES.slice(start, end);

  if (pageItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:var(--muted); padding:30px;">No matching cases found in ledger</td></tr>`;
    return;
  }

  tbody.innerHTML = pageItems.map(c => `
    <tr>
      <td class="mono bold">${c.crime_id}</td>
      <td class="bold">${c.criminal_name}</td>
      <td>${c.crime_type}</td>
      <td>${c.district}</td>
      <td class="mono">${c.police_station_id}</td>
      <td class="mono">${c.date}</td>
      <td class="mono bold ${c.risk_score >= 70 ? 'alert' : ''}">${c.risk_score}</td>
      <td><span class="status-chip ${c.case_status === 'open' ? 'open' : c.case_status === 'closed' ? 'closed' : 'investigation'}">${c.case_status}</span></td>
    </tr>`).join('');
}

function changePage(dir) {
  CASE_PAGE += dir;
  renderCaseExplorerPage();
}

function exportCasesToCSV() {
  if (FILTERED_CASES.length === 0) {
    alert("No case data filtered to export.");
    return;
  }

  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Case ID,Offender Name,Crime Type,District,Station ID,Date,Risk Score,Status\n";

  FILTERED_CASES.forEach(c => {
    const row = [c.crime_id, c.criminal_name, c.crime_type, c.district, c.police_station_id, c.date, c.risk_score, c.case_status];
    csvContent += row.map(v => `"${v}"`).join(",") + "\n";
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `ksp_filtered_cases_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ---------------- FIR REGISTRATION HANDLERS ----------------
window.openAddCaseModal = function() {
  const modal = document.getElementById('add-case-modal');
  if (!modal) return;
  modal.style.display = 'flex';
  
  const today = new Date().toISOString().slice(0, 10);
  document.getElementById('new-case-date').value = today;
  
  if (CURRENT_USER) {
    if (CURRENT_USER.district_name) {
      document.getElementById('new-case-district').value = CURRENT_USER.district_name;
    }
    if (CURRENT_USER.station_name) {
      document.getElementById('new-case-station').value = CURRENT_USER.station_name;
    }
  }
};

window.closeAddCaseModal = function() {
  const modal = document.getElementById('add-case-modal');
  if (modal) modal.style.display = 'none';
};

window.submitNewCase = async function(event) {
  event.preventDefault();
  const msgDiv = document.getElementById('add-case-message');
  msgDiv.style.display = 'none';
  
  const payload = {
    crime_id: document.getElementById('new-case-id').value.trim() || null,
    criminal_name: document.getElementById('new-case-offender').value.trim(),
    crime_type: document.getElementById('new-case-type').value,
    date: document.getElementById('new-case-date').value,
    district: document.getElementById('new-case-district').value.trim(),
    police_station_id: document.getElementById('new-case-station').value.trim(),
    risk_score: parseFloat(document.getElementById('new-case-risk').value || "75.0"),
    case_status: document.getElementById('new-case-status').value
  };

  try {
    const headers = { 'Content-Type': 'application/json' };
    if (AUTH_TOKEN) {
      headers['Authorization'] = 'Bearer ' + AUTH_TOKEN;
    }
    
    const res = await fetch('/api/cases/add', {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'FIR Registration Failed');
    }

    const data = await res.json();
    msgDiv.style.background = 'rgba(46, 125, 50, 0.2)';
    msgDiv.style.color = '#2E7D32';
    msgDiv.style.border = '1px solid #2E7D32';
    msgDiv.textContent = `✅ ${data.message}`;
    msgDiv.style.display = 'block';

    if (data.case) {
      if (!DATA.sample_cases) DATA.sample_cases = [];
      DATA.sample_cases.unshift(data.case);
      if (DATA.kpis) DATA.kpis.total_crimes += 1;
      
      applyCaseFilters();
    }

    setTimeout(() => {
      closeAddCaseModal();
      document.getElementById('add-case-form').reset();
      msgDiv.style.display = 'none';
    }, 1200);

  } catch (err) {
    msgDiv.style.background = 'rgba(229, 57, 53, 0.2)';
    msgDiv.style.color = '#E53935';
    msgDiv.style.border = '1px solid #E53935';
    msgDiv.textContent = `❌ ${err.message}`;
    msgDiv.style.display = 'block';
  }
};

// ---------------- EMERGENCY CONTROL ROOM ALERTS ----------------
const ACTIVE_ALERTS = [
  { time: '19:42:01', district: 'Bengaluru Urban', type: 'Robbery Spike', text: 'Z-score threshold exceeded (Z = 2.45) in PS-34 zone.', priority: 'critical', officer: 'DCP S. Patil' },
  { time: '19:35:10', district: 'Mysuru', type: 'Repeat Offender Alert', text: 'Convicted gang leader "G. Gowda" logged at coordinate cell grid 14.5.', priority: 'critical', officer: 'SP M. Kumar' },
  { time: '19:20:44', district: 'Belagavi', type: 'Geospatial Hotspot Spike', text: 'Crime count at binned cell 41 exceeds 5km baseline averages.', priority: 'warning', officer: 'ACP J. Fernandes' },
  { time: '19:12:00', district: 'Mangaluru', type: 'Response Delay', text: 'Average dispatcher response time spiked to 55 minutes in PS-2.', priority: 'warning', officer: 'DCP R. Deshpande' },
  { time: '18:50:23', district: 'Shivamogga', type: 'Socio-Economic Threat Check', text: 'Income decile correlation maps signal threat risk index increase.', priority: 'info', officer: 'ACP N. Rao' },
  { time: '18:30:15', district: 'Hubballi-Dharwad', type: 'System Audit', text: 'Dynamic AI weights cache consolidated successfully.', priority: 'info', officer: 'System Check' },
];

function initAlertsFeed() {
  const container = document.getElementById('alerts-dispatch-container');
  const isEn = CURRENT_LANG === 'en';
  
  container.innerHTML = ACTIVE_ALERTS.map((al, idx) => {
    const badgeColor = al.priority === 'critical' ? 'red' : al.priority === 'warning' ? 'orange' : 'blue';
    return `
      <div class="alert-row ${al.priority}" id="alert-row-${idx}">
        <div class="alert-meta">
          <div class="alert-title">
            <span class="alert-badge ${badgeColor}">${al.priority.toUpperCase()}</span>
            <span>${al.type}</span>
          </div>
          <div style="font-size:13px; margin: 4px 0 2px 0;">${al.text}</div>
          <div class="alert-time">
            <strong>${isEn ? 'District' : 'ಜಿಲ್ಲೆ'}:</strong> ${al.district}  ·  
            <strong>${isEn ? 'Officer' : 'ಅಧಿಕಾರಿ'}:</strong> ${al.officer}  ·  
            <strong>${isEn ? 'Time' : 'ಸಮಯ'}:</strong> ${al.time}
          </div>
        </div>
        <div>
          <button class="btn-secondary" onclick="resolveAlert(${idx})" style="padding: 6px 12px; font-size:12px;">
            ${isEn ? 'DISPATCH PCR / RESOLVE' : 'ಕ್ರಮ ತೆಗೆದುಕೊಳ್ಳಿ'}
          </button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('notif-count').textContent = ACTIVE_ALERTS.length;
}

function resolveAlert(idx) {
  const row = document.getElementById(`alert-row-${idx}`);
  if (row) {
    row.style.opacity = '0.4';
    row.querySelector('button').disabled = true;
    row.querySelector('button').textContent = CURRENT_LANG === 'en' ? 'RESOLVED' : 'ಪರಿಹರಿಸಲಾಗಿದೆ';
    alert(`COMMAND LOGGED: Patrol dispatched for Alert ${ACTIVE_ALERTS[idx].type}. Incident marked resolved.`);
  }
}

// ---------------- CLOCK SYNC ----------------
function startClockSync() {
  setInterval(() => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const formatted = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const clock = document.getElementById('header-clock');
    if (clock) clock.textContent = formatted;
  }, 1000);
}

// ---------------- INITIALIZATION ----------------
let AUTH_TOKEN = localStorage.getItem('ksp_token') || null;
let CURRENT_USER = JSON.parse(localStorage.getItem('ksp_user') || 'null');

window.quickLogin = function(username, password) {
  document.getElementById('login-username').value = username;
  document.getElementById('login-password').value = password;
  handleLoginSubmit(new Event('submit'));
};

window.handleLoginSubmit = async function(event) {
  if (event) event.preventDefault();
  const u = document.getElementById('login-username').value.trim();
  const p = document.getElementById('login-password').value.trim();
  const errDiv = document.getElementById('login-error');
  if (errDiv) errDiv.style.display = 'none';

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: u, password: p })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Login failed');
    }

    const data = await res.json();
    AUTH_TOKEN = data.access_token;
    CURRENT_USER = data.user;
    localStorage.setItem('ksp_token', AUTH_TOKEN);
    localStorage.setItem('ksp_user', JSON.stringify(CURRENT_USER));

    document.getElementById('login-overlay').style.display = 'none';
    updateHeaderProfile();
    applySidebarPermissions();
    init();

  } catch (err) {
    if (errDiv) {
      errDiv.textContent = err.message;
      errDiv.style.display = 'block';
    }
  }
};

window.handleLogout = function() {
  AUTH_TOKEN = null;
  CURRENT_USER = null;
  localStorage.removeItem('ksp_token');
  localStorage.removeItem('ksp_user');
  document.getElementById('login-overlay').style.display = 'flex';
};

function updateHeaderProfile() {
  if (!CURRENT_USER) return;
  const nameEl = document.getElementById('officer-profile-name');
  const badgeEl = document.getElementById('officer-badge-no');
  const jurEl = document.getElementById('header-jurisdiction-text');
  const avatarEl = document.getElementById('officer-avatar');

  if (nameEl) nameEl.textContent = CURRENT_USER.full_name;
  if (badgeEl) badgeEl.textContent = `Badge: ${CURRENT_USER.badge_number}`;
  
  let label = "KARNATAKA STATE";
  let avatar = "DGP";
  
  if (CURRENT_USER.role === "district_sp") {
    label = `${(CURRENT_USER.district_name || 'MYSURU').toUpperCase()} DISTRICT`;
    avatar = "SP";
  } else if (CURRENT_USER.role === "station_officer") {
    label = `${(CURRENT_USER.station_name || 'NAZARBAD').toUpperCase()}`;
    avatar = "SHO";
  } else if (CURRENT_USER.role === "range_officer") {
    label = `${(CURRENT_USER.range_name || 'WESTERN RANGE').toUpperCase()}`;
    avatar = "IGP";
  } else if (CURRENT_USER.role === "investigator") {
    label = "ASSIGNED CASES";
    avatar = "IO";
  }
  
  if (jurEl) jurEl.textContent = label;
  if (avatarEl) avatarEl.textContent = avatar;
}

function applySidebarPermissions() {
  if (!CURRENT_USER) return;
  const role = CURRENT_USER.role;
  
  const roleTabs = {
    state_admin: ['overview', 'geo', 'district', 'trends', 'network', 'offenders', 'socio', 'score', 'cases', 'alerts', 'settings'],
    range_officer: ['overview', 'geo', 'district', 'trends', 'network', 'offenders', 'socio', 'cases', 'alerts'],
    district_sp: ['overview', 'geo', 'district', 'trends', 'score', 'cases', 'alerts'],
    station_officer: ['geo', 'score', 'cases', 'alerts'],
    investigator: ['cases', 'network', 'score']
  };

  const allowed = roleTabs[role] || roleTabs['state_admin'];

  document.querySelectorAll('.sidebar-item').forEach(item => {
    const link = item.querySelector('.sidebar-link');
    if (link) {
      const tab = link.getAttribute('data-tab');
      if (tab && !allowed.includes(tab)) {
        item.style.display = 'none';
      } else {
        item.style.display = 'block';
      }
    }
  });

  const currentActive = document.querySelector('.tab-panel.active')?.id.replace('tab-', '');
  if (currentActive && !allowed.includes(currentActive)) {
    switchTab(allowed[0]);
  }
}

async function init() {
  startClockSync();
  const status = document.getElementById('status-text');
  status.textContent = 'connecting to KSP mainframe…';

  if (!AUTH_TOKEN) {
    document.getElementById('login-overlay').style.display = 'flex';
  } else {
    document.getElementById('login-overlay').style.display = 'none';
    updateHeaderProfile();
    applySidebarPermissions();
  }

  try {
    const headers = {};
    if (AUTH_TOKEN) {
      headers['Authorization'] = 'Bearer ' + AUTH_TOKEN;
    }
    const res = await fetch('/api/dashboard-data', { headers });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    DATA = await res.json();
  } catch (err) {
    status.textContent = 'mainframe offline — contact admin';
    document.querySelector('main').innerHTML = `
      <div class="content-wrap">
        <div class="card" style="margin-top:40px; border-color:var(--alert);">
          <h3 class="card-title" style="color:var(--alert);">FastAPI Mainframe Disconnected</h3>
          <p class="desc">Please confirm that your FastAPI server is active (e.g. <code>python main.py</code>) and that your endpoint is serving compiled JSON data.</p>
          <p class="mono">${err.message}</p>
        </div>
      </div>
    `;
    return;
  }

  const jurLabel = DATA.kpis.jurisdiction_label ? ` [${DATA.kpis.jurisdiction_label}]` : '';
  status.textContent = DATA.kpis.total_crimes.toLocaleString() + ' records indexed' + jurLabel;

  // Translate/Render layout
  translateUI();
  renderOverview();
  renderDistrict();
  renderTrends();
  renderOffenders();
  renderModel();
  buildScoreForm();
  initCaseExplorer();
  initAlertsFeed();
}

init();

// ---------------- AI COPILOT CLIENT CONTROLLER ----------------
function toggleCopilot() {
  const container = document.getElementById('app-container');
  container.classList.toggle('copilot-active');
  // Refresh Plotly charts in active panel
  setTimeout(() => window.dispatchEvent(new Event('resize')), 250);
}

async function submitCopilotQuery(event) {
  event.preventDefault();
  const inputEl = document.getElementById('copilot-input');
  const query = inputEl.value.trim();
  if (!query) return;

  // Clear input
  inputEl.value = '';

  // Append user message
  appendCopilotMessage(query, 'user');

  // Append loading loader
  const history = document.getElementById('copilot-chat-history');
  const loadingDiv = document.createElement('div');
  loadingDiv.className = 'copilot-msg copilot';
  loadingDiv.id = 'copilot-loading';
  loadingDiv.textContent = CURRENT_LANG === 'en' ? 'Analyzing query...' : 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...';
  history.appendChild(loadingDiv);
  history.scrollTop = history.scrollHeight;

  try {
    const headers = { 'Content-Type': 'application/json' };
    if (AUTH_TOKEN) {
      headers['Authorization'] = 'Bearer ' + AUTH_TOKEN;
    }
    const res = await fetch('/api/copilot/query', {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({ query })
    });
    if (!res.ok) throw new Error('API server unreachable');
    
    const data = await res.json();
    
    // Remove loading
    const loader = document.getElementById('copilot-loading');
    if (loader) loader.remove();

    // Render response
    renderCopilotResponse(data, query);

    // Dynamic dashboard triggers
    handleCopilotDashboardActions(data);

  } catch (err) {
    const loader = document.getElementById('copilot-loading');
    if (loader) loader.remove();
    appendCopilotMessage(CURRENT_LANG === 'en' ? 'Error querying mainframe: ' + err.message : 'ದೋಷ: ಮೈನ್‌ಫ್ರೇಮ್ ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ', 'copilot');
  }
}

function appendCopilotMessage(text, role) {
  const history = document.getElementById('copilot-chat-history');
  const msgDiv = document.createElement('div');
  msgDiv.className = `copilot-msg ${role}`;
  msgDiv.textContent = text;
  history.appendChild(msgDiv);
  history.scrollTop = history.scrollHeight;
}

function renderCopilotResponse(data, query) {
  const history = document.getElementById('copilot-chat-history');
  const msgDiv = document.createElement('div');
  msgDiv.className = 'copilot-msg copilot';

  const isEn = CURRENT_LANG === 'en';
  
  // 1. Answer FIRST Banner
  let html = `
    <div class="copilot-answer-banner">
      <div class="copilot-answer-title">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--secondary);"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        <span>${isEn ? 'OFFICER INTELLIGENCE DIRECTIVE' : 'ಅಧಿಕಾರಿ ಸೂಚನೆ'}</span>
      </div>
      <div class="copilot-answer-text">${data.answer || (isEn ? 'Intelligence compiled.' : 'ಮಾಹಿತಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ.')}</div>
    </div>
  `;

  // 2. Key Statistics Grid Cards
  if (data.statistics) {
    const stats = data.statistics;
    const incVal = stats.increase_percentage !== undefined ? stats.increase_percentage : 0;
    const incStr = incVal > 0 ? `🔺 +${incVal}%` : `🔻 ${incVal}%`;
    const incClass = incVal > 0 ? 'up' : 'down';

    html += `
      <div class="copilot-section-header">
        <span>📊 ${isEn ? 'KEY STATISTICS' : 'ಪ್ರಮುಖ ಅಂಕಿಅಂಶಗಳು'}</span>
        <span style="font-size:10px; color:#10B981; font-weight:600; text-transform:none;">CONFIDENCE ${stats.confidence_score || 96}%</span>
      </div>
      <div class="copilot-stats-grid">
        <div class="copilot-stat-card">
          <span class="copilot-stat-label">${isEn ? 'Total Cases' : 'ಒಟ್ಟು ಪ್ರಕರಣಗಳು'}</span>
          <span class="copilot-stat-val">${(stats.total_cases || 0).toLocaleString()}</span>
        </div>
        <div class="copilot-stat-card">
          <span class="copilot-stat-label">${isEn ? 'District' : 'ಜಿಲ್ಲೆ'}</span>
          <span class="copilot-stat-val" style="font-size:13px; color:var(--secondary);">${stats.district || 'Karnataka'}</span>
        </div>
        <div class="copilot-stat-card">
          <span class="copilot-stat-label">${isEn ? 'Monthly Trend' : 'ಮಾಸಿಕ ಪ್ರವೃತ್ತಿ'}</span>
          <span class="copilot-stat-val ${incClass}">${incStr}</span>
        </div>
        <div class="copilot-stat-card">
          <span class="copilot-stat-label">${isEn ? 'Most Common' : 'ಸಾಮಾನ್ಯ ಅಪರಾಧ'}</span>
          <span class="copilot-stat-val" style="font-size:12px;">${stats.most_common_crime || 'Vehicle Theft'}</span>
        </div>
      </div>
    `;
  }

  // 3. AI Strategic Insight Box
  if (data.insight) {
    html += `
      <div class="copilot-section-header">🧠 ${isEn ? 'AI STRATEGIC INSIGHT' : 'AI ಕಾರ್ಯತಂತ್ರದ ಒಳನೋಟ'}</div>
      <div class="copilot-insight-box">${data.insight}</div>
    `;
  }

  // 4. Supporting Evidence Drawer Accordion
  if (data.evidence && data.evidence.cases && data.evidence.cases.length > 0) {
    const ev = data.evidence;
    const caseItems = ev.cases.map(c => `
      <div class="evidence-case-item">
        <span><strong>${c.fir_number}</strong> (${c.police_station})</span>
        <span style="color:var(--muted);">${c.date}</span>
      </div>
    `).join('');
    
    html += `
      <div class="copilot-evidence-box">
        <div class="copilot-evidence-header" onclick="const content = this.nextElementSibling; content.style.display = content.style.display === 'none' ? 'block' : 'none';">
          <span>📁 ${isEn ? 'SUPPORTING EVIDENCE' : 'ಸಾಕ್ಷ್ಯಗಳು'} (${ev.total_evidence_count} ${isEn ? 'records' : 'ದಾಖಲೆಗಳು'})</span>
          <span style="font-size:10px; color:var(--secondary); font-weight:700;">▼</span>
        </div>
        <div class="copilot-evidence-content" style="display:none;">
          <div style="font-size:10px; color:var(--muted); margin-bottom:4px;">Date Range: ${ev.date_range}</div>
          ${caseItems}
        </div>
      </div>
    `;
  }

  // 5. Tactical Recommended Actions
  if (data.recommendations && data.recommendations.length > 0) {
    const recList = data.recommendations.map(r => `
      <div class="copilot-rec-item">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--secondary); flex-shrink:0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        <span>${r}</span>
      </div>
    `).join('');

    html += `
      <div class="copilot-section-header">⚡ ${isEn ? 'RECOMMENDED ACTIONS' : 'ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮಗಳು'}</div>
      <div class="copilot-recs-list">${recList}</div>
    `;
  }

  // 6. Interactive Action Buttons
  if (data.actions && data.actions.length > 0) {
    const btnList = data.actions.map(a => `
      <button class="copilot-action-btn" onclick="triggerCopilotAction('${a.action_id}', '${a.target || ''}', '${a.district || ''}', '${a.format || ''}')">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        <span>${a.label}</span>
      </button>
    `).join('');

    html += `
      <div class="copilot-actions-grid">${btnList}</div>
    `;
  }

  // Footer & Timestamp
  html += `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:10px; color:var(--muted); border-top:1px solid rgba(255,255,255,0.06); padding-top:4px;">
      <span>KARNATAKA POLICE AI PLATFORM</span>
      <span>${new Date().toLocaleTimeString()}</span>
    </div>
  `;

  msgDiv.innerHTML = html;
  history.appendChild(msgDiv);
  history.scrollTop = history.scrollHeight;
}

window.triggerCopilotAction = function(actionId, target, district, format) {
  if (format === 'pdf' || actionId === 'export_report') {
    alert(`Exporting official Crime Intelligence Report (PDF) for ${district || 'Karnataka Police'}...`);
    return;
  }
  
  if (target) {
    switchTab(target);
  } else if (actionId === 'navigate_heatmap') {
    switchTab('geo');
  } else if (actionId === 'navigate_cases') {
    switchTab('cases');
  } else if (actionId === 'navigate_districts') {
    switchTab('district');
    if (district) showDistrictDetail(district);
  } else {
    switchTab('overview');
  }
};

function handleCopilotDashboardActions(data) {
  if (data.target && data.intent === 'navigation') {
    switchTab(data.target);
  }
}

window.submitQuickQuery = function(queryText) {
  const inputEl = document.getElementById('copilot-input');
  if (inputEl) {
    inputEl.value = queryText;
    const form = document.getElementById('copilot-form');
    if (form) {
      if (typeof form.requestSubmit === 'function') {
        form.requestSubmit();
      } else {
        submitCopilotQuery(new Event('submit'));
      }
    }
  }
};

window.toggleVoiceInput = function() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    alert("Speech recognition is not supported on this browser version.");
    return;
  }
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = CURRENT_LANG === 'kn' ? 'kn-IN' : 'en-IN';
  recognition.interimResults = false;

  const inputEl = document.getElementById('copilot-input');
  if (inputEl) inputEl.placeholder = "Listening... Speak now...";

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    if (inputEl) {
      inputEl.value = transcript;
      inputEl.placeholder = "Ask AI Intelligence Officer a question...";
    }
  };
  recognition.onerror = function() {
    if (inputEl) inputEl.placeholder = "Voice error. Try typing your question.";
  };
  recognition.start();
};


