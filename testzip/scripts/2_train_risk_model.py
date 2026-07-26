"""
Stage 2 - Train the risk-score regression model (Random Forest).
Reads _artifacts/df_features.parquet, writes the trained model to ../backend/models/
and evaluation artifacts to _artifacts/.
"""
import pandas as pd, numpy as np, time, joblib, json
from pathlib import Path
from sklearn.preprocessing import OneHotEncoder
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

ROOT = Path(__file__).resolve().parent.parent
ARTIFACTS = Path(__file__).resolve().parent / '_artifacts'
MODELS_DIR = ROOT / 'backend' / 'models'
MODELS_DIR.mkdir(parents=True, exist_ok=True)

t0 = time.time()
df = pd.read_parquet(ARTIFACTS / 'df_features.parquet')

FEATURES_CAT = ['crime_type', 'crime_category', 'district', 'area_type', 'weapon_used',
                'education_level', 'gender', 'case_status']
FEATURES_NUM = ['age', 'previous_crime_count', 'avg_income_area', 'unemployment_rate',
                'population_density', 'response_time_minutes', 'hour_of_day',
                'num_co_offenders', 'repeat_offender_flag', 'gang_flag', 'is_weekend', 'is_night']
X = df[FEATURES_CAT + FEATURES_NUM]
y = df['risk_score'].values

ohe = OneHotEncoder(handle_unknown='ignore', sparse_output=False)
Xcat = ohe.fit_transform(X[FEATURES_CAT])
Xnum = X[FEATURES_NUM].values.astype(np.float32)
Xfull = np.hstack([Xcat, Xnum]).astype(np.float32)
cat_names = list(ohe.get_feature_names_out(FEATURES_CAT))
all_names = cat_names + FEATURES_NUM

idx = np.arange(len(df))
Xtr, Xte, ytr, yte, idx_tr, idx_te = train_test_split(Xfull, y, idx, test_size=0.2, random_state=42)

rf = RandomForestRegressor(n_estimators=60, max_depth=12, min_samples_leaf=5, n_jobs=1, random_state=42)
rf.fit(Xtr, ytr)
print('fit time', time.time() - t0, flush=True)

pred_te = rf.predict(Xte)
mae = mean_absolute_error(yte, pred_te)
r2 = r2_score(yte, pred_te)
print(f'MAE {mae:.3f} R2 {r2:.3f}', flush=True)

importances = rf.feature_importances_
imp_df = pd.DataFrame({'feature': all_names, 'importance': importances})
def base_feature(f):
    for c in FEATURES_CAT:
        if f.startswith(c + '_'):
            return c
    return f
imp_df['base'] = imp_df['feature'].apply(base_feature)
imp_agg = imp_df.groupby('base')['importance'].sum().sort_values(ascending=False).reset_index()
imp_agg.to_parquet(ARTIFACTS / 'feature_importance.parquet')

pred_full = rf.predict(Xfull)
out = df[['crime_id']].copy()
out['predicted_risk_score'] = pred_full
out['actual_risk_score'] = y
out.to_parquet(ARTIFACTS / 'pred_risk.parquet')

joblib.dump({'model': rf, 'ohe': ohe, 'cat_cols': FEATURES_CAT, 'num_cols': FEATURES_NUM},
            MODELS_DIR / 'risk_score_model.pkl')

with open(ARTIFACTS / 'reg_metrics.json', 'w') as f:
    json.dump({'mae': float(mae), 'r2': float(r2)}, f)

print('TOTAL', time.time() - t0, flush=True)
