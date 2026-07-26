"""
Stage 1 - Feature engineering.
Reads the raw dataset from ../data/ and writes an enriched parquet to _artifacts/
for the downstream training and aggregation scripts.

Run from anywhere: python 1_feature_engineering.py
"""
import pandas as pd, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_CSV = ROOT / 'data' / 'karnataka_crime_dataset_cleaned.csv'
ARTIFACTS = Path(__file__).resolve().parent / '_artifacts'
ARTIFACTS.mkdir(exist_ok=True)

t0 = time.time()
df = pd.read_csv(DATA_CSV, parse_dates=['date'])

df['is_weekend'] = df['day_of_week_name'].isin(['Saturday', 'Sunday']).astype(int)
df['is_night'] = df['hour_of_day'].apply(lambda h: 1 if (h >= 20 or h < 6) else 0)
df['num_co_offenders'] = df['co_offenders'].apply(lambda x: 0 if x == 'Unknown' else len(str(x).split(';')))
df['repeat_offender_flag'] = (df['repeat_offender'] == 'yes').astype(int)
df['gang_flag'] = (df['gang_affiliation'] == 'yes').astype(int)
df['year_month'] = df['date'].dt.to_period('M').astype(str)

df.to_parquet(ARTIFACTS / 'df_features.parquet')
print('stage1 done in', time.time() - t0, 's | shape', df.shape)
