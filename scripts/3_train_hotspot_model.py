"""
Stage 3 - Train the hotspot classification model (Random Forest).
Reads _artifacts/df_features.parquet, writes the trained model to ../backend/models/.
"""
import pandas as pd, numpy as np, time, joblib, json
from pathlib import Path
from sklearn.preprocessing import OneHotEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score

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
y = (df['is_hotspot'] == 'yes').astype(int).values

ohe = OneHotEncoder(handle_unknown='ignore', sparse_output=False)
Xcat = ohe.fit_transform(X[FEATURES_CAT])
Xnum = X[FEATURES_NUM].values.astype(np.float32)
Xfull = np.hstack([Xcat, Xnum]).astype(np.float32)

Xtr, Xte, ytr, yte = train_test_split(Xfull, y, test_size=0.2, random_state=42, stratify=y)

clf = RandomForestClassifier(n_estimators=60, max_depth=12, min_samples_leaf=5,
                              n_jobs=1, random_state=42, class_weight='balanced')
clf.fit(Xtr, ytr)
print('fit time', time.time() - t0, flush=True)

pred = clf.predict(Xte)
proba = clf.predict_proba(Xte)[:, 1]
acc = accuracy_score(yte, pred)
f1 = f1_score(yte, pred)
auc = roc_auc_score(yte, proba)
print(f'Acc {acc:.3f} F1 {f1:.3f} AUC {auc:.3f}', flush=True)

joblib.dump({'model': clf, 'ohe': ohe, 'cat_cols': FEATURES_CAT, 'num_cols': FEATURES_NUM},
            MODELS_DIR / 'hotspot_prediction_model.pkl')

with open(ARTIFACTS / 'clf_metrics.json', 'w') as f:
    json.dump({'accuracy': float(acc), 'f1': float(f1), 'auc': float(auc)}, f)

print('TOTAL', time.time() - t0, flush=True)
