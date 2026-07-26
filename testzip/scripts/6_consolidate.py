import pandas as pd, numpy as np, json, os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARTIFACTS = Path(__file__).resolve().parent / '_artifacts'
OUT_DIR = ROOT / 'backend' / 'data'
OUT_DIR.mkdir(parents=True, exist_ok=True)

def load(name):
    return pd.read_parquet(ARTIFACTS / f'{name}.parquet')

kpis = json.load(open(ARTIFACTS / 'kpis.json'))
reg_metrics = json.load(open(ARTIFACTS / 'reg_metrics.json'))
clf_metrics = json.load(open(ARTIFACTS / 'clf_metrics.json'))
network_data = json.load(open(ARTIFACTS / 'network_data.json'))

kpis['model_mae'] = round(reg_metrics['mae'], 2)
kpis['model_r2'] = round(reg_metrics['r2'], 3)
kpis['clf_accuracy'] = round(clf_metrics['accuracy'], 3)
kpis['clf_f1'] = round(clf_metrics['f1'], 3)
kpis['clf_auc'] = round(clf_metrics['auc'], 3)

district_agg = load('agg_district')
geo_grid = load('agg_geo_grid')
ps_agg = load('agg_ps')
monthly = load('agg_monthly')
anomalies = load('agg_anomalies')
dow_hour = load('agg_dow_hour')
crime_type_agg = load('agg_crime_type')
weapon_agg = load('agg_weapon')
case_status_agg = load('agg_case_status')
education_agg = load('agg_education')
area_type_agg = load('agg_area_type')
corr = load('agg_corr')
unemp_bucket = load('agg_unemp_bucket')
income_bucket = load('agg_income_bucket')
top_offenders = load('agg_top_offenders')
feature_importance = load('feature_importance')
pred_risk = load('pred_risk')

# Sample 2,000 incidents for the Case Explorer tab
df_features = pd.read_parquet(ARTIFACTS / 'df_features.parquet')
cases_cols = ['crime_id', 'crime_type', 'date', 'district', 'police_station_id', 'risk_score', 'is_hotspot', 'case_status', 'criminal_name']
cases_sample = df_features.sample(n=2000, random_state=42)[cases_cols].copy()
cases_sample['date'] = pd.to_datetime(cases_sample['date']).dt.strftime('%Y-%m-%d')

# sample predicted vs actual for scatter (avoid dumping 200k points)
pred_sample = pred_risk.sample(n=1500, random_state=42)[['predicted_risk_score', 'actual_risk_score']]

output = {
    'kpis': kpis,
    'district_agg': district_agg.to_dict(orient='records'),
    'geo_grid': geo_grid.to_dict(orient='records'),
    'ps_agg': ps_agg.to_dict(orient='records'),
    'monthly': monthly.to_dict(orient='records'),
    'anomalies': anomalies.to_dict(orient='records'),
    'dow_hour': dow_hour.to_dict(orient='records'),
    'top_offenders': top_offenders.to_dict(orient='records'),
    'network_nodes': network_data['nodes'],
    'network_edges': network_data['edges'],
    'top_central': network_data['top_central'],
    'network_stats': {
        'total_nodes': network_data['total_nodes'],
        'total_edges': network_data['total_edges'],
        'num_components': network_data['num_components'],
        'largest_component': network_data['largest_component'],
    },
    'corr_matrix': {'cols': list(corr.columns), 'matrix': corr.values.tolist()},
    'unemp_bucket': unemp_bucket.to_dict(orient='records'),
    'income_bucket': income_bucket.to_dict(orient='records'),
    'education_agg': education_agg.to_dict(orient='records'),
    'area_type_agg': area_type_agg.to_dict(orient='records'),
    'crime_type_agg': crime_type_agg.to_dict(orient='records'),
    'weapon_agg': weapon_agg.to_dict(orient='records'),
    'case_status_agg': case_status_agg.to_dict(orient='records'),
    'feature_importance': feature_importance.to_dict(orient='records'),
    'pred_vs_actual': pred_sample.to_dict(orient='records'),
    'sample_cases': cases_sample.to_dict(orient='records'),
}

out_path = OUT_DIR / 'dashboard_data.json'
with open(out_path, 'w') as f:
    json.dump(output, f, default=str)

size_mb = os.path.getsize(out_path) / 1e6
print('dashboard_data.json size MB:', size_mb, '->', out_path)
