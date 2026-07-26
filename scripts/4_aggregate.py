import pandas as pd, numpy as np, time, json
t0 = time.time()
from pathlib import Path
ARTIFACTS = Path(__file__).resolve().parent / "_artifacts"
df = pd.read_parquet(ARTIFACTS / "df_features.parquet")

district_agg = df.groupby('district').agg(
    total_crimes=('crime_id', 'count'),
    avg_risk=('risk_score', 'mean'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean()),
    repeat_offender_rate=('repeat_offender', lambda x: (x == 'yes').mean()),
    gang_rate=('gang_affiliation', lambda x: (x == 'yes').mean()),
    avg_response_time=('response_time_minutes', 'mean'),
    unemployment_rate=('unemployment_rate', 'mean'),
    avg_income=('avg_income_area', 'mean'),
    population_density=('population_density', 'mean'),
    lat=('latitude', 'mean'),
    lon=('longitude', 'mean'),
).reset_index()

top_crime_by_district = (df.groupby(['district', 'crime_type']).size()
                          .reset_index(name='n')
                          .sort_values('n', ascending=False)
                          .groupby('district').first().reset_index())
district_agg = district_agg.merge(
    top_crime_by_district[['district', 'crime_type']].rename(columns={'crime_type': 'top_crime_type'}),
    on='district', how='left'
)
district_agg = district_agg.sort_values('total_crimes', ascending=False)
district_agg.to_parquet(ARTIFACTS / 'agg_district.parquet')
print('district done', time.time() - t0, flush=True)

df['lat_bin'] = (df['latitude'] * 20).round() / 20
df['lon_bin'] = (df['longitude'] * 20).round() / 20
geo_grid = df.groupby(['lat_bin', 'lon_bin']).agg(
    crime_count=('crime_id', 'count'),
    avg_risk=('risk_score', 'mean'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean()),
    district=('district', lambda x: x.mode()[0]),
    top_crime=('crime_type', lambda x: x.mode()[0]),
).reset_index()
geo_grid = geo_grid[geo_grid['crime_count'] >= 3]
geo_grid.to_parquet(ARTIFACTS / 'agg_geo_grid.parquet')
print('geo grid done', time.time() - t0, 'cells', len(geo_grid), flush=True)

# NOTE: police_station_id is NOT globally unique - the same id (e.g. "PS1") recurs in
# every district (it's a local slot number, not a station key). Grouping by
# police_station_id alone averages together ~29 unrelated physical locations per id and
# collapses every station toward the state's geographic centroid. The real unique key is
# the (district, police_station_id) pair.
ps_agg = df.groupby(['district', 'police_station_id']).agg(
    crime_count=('crime_id', 'count'),
    avg_risk=('risk_score', 'mean'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean()),
    lat=('latitude', 'mean'),
    lon=('longitude', 'mean'),
    avg_response=('response_time_minutes', 'mean'),
).reset_index()
ps_agg.to_parquet(ARTIFACTS / 'agg_ps.parquet')
print('ps done', time.time() - t0, 'stations:', len(ps_agg), flush=True)

monthly = df.groupby('year_month').agg(
    crime_count=('crime_id', 'count'),
    avg_risk=('risk_score', 'mean'),
    hotspot_count=('is_hotspot', lambda x: (x == 'yes').sum()),
).reset_index().sort_values('year_month')
monthly.to_parquet(ARTIFACTS / 'agg_monthly.parquet')

monthly_by_type = df.groupby(['year_month', 'crime_type']).size().reset_index(name='count')
anomalies = []
for ctype, grp in monthly_by_type.groupby('crime_type'):
    grp = grp.sort_values('year_month')
    mu, sigma = grp['count'].mean(), grp['count'].std()
    if sigma == 0 or np.isnan(sigma):
        continue
    grp = grp.copy()
    grp['z'] = (grp['count'] - mu) / sigma
    flagged = grp[grp['z'].abs() >= 2.0]
    for _, r in flagged.iterrows():
        anomalies.append({'year_month': r['year_month'], 'crime_type': ctype,
                           'count': int(r['count']), 'z_score': round(float(r['z']), 2)})
anomalies_df = pd.DataFrame(anomalies)
if len(anomalies_df):
    anomalies_df = anomalies_df.sort_values('z_score', key=lambda s: s.abs(), ascending=False)
anomalies_df.to_parquet(ARTIFACTS / 'agg_anomalies.parquet')
print('anomalies', len(anomalies_df), time.time() - t0, flush=True)

dow_hour = df.groupby(['day_of_week_name', 'hour_of_day']).size().reset_index(name='count')
dow_hour.to_parquet(ARTIFACTS / 'agg_dow_hour.parquet')

crime_type_agg = df.groupby('crime_type').agg(
    count=('crime_id', 'count'),
    avg_risk=('risk_score', 'mean'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean()),
    avg_response=('response_time_minutes', 'mean'),
).reset_index().sort_values('count', ascending=False)
crime_type_agg.to_parquet(ARTIFACTS / 'agg_crime_type.parquet')

weapon_agg = df.groupby('weapon_used').agg(count=('crime_id', 'count'), avg_risk=('risk_score', 'mean')).reset_index()
weapon_agg.to_parquet(ARTIFACTS / 'agg_weapon.parquet')

case_status_agg = df.groupby('case_status').size().reset_index(name='count')
case_status_agg.to_parquet(ARTIFACTS / 'agg_case_status.parquet')

education_agg = df.groupby('education_level').agg(
    avg_risk=('risk_score', 'mean'), crime_count=('crime_id', 'count'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean())
).reset_index()
education_agg.to_parquet(ARTIFACTS / 'agg_education.parquet')

area_type_agg = df.groupby('area_type').agg(
    avg_risk=('risk_score', 'mean'), crime_count=('crime_id', 'count'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean())
).reset_index()
area_type_agg.to_parquet(ARTIFACTS / 'agg_area_type.parquet')

socio_cols = ['risk_score', 'unemployment_rate', 'avg_income_area', 'population_density',
              'response_time_minutes', 'previous_crime_count']
corr = df[socio_cols].corr().round(3)
corr.to_parquet(ARTIFACTS / 'agg_corr.parquet')

df['unemployment_bucket'] = pd.qcut(df['unemployment_rate'], 10, duplicates='drop')
unemp_bucket = df.groupby('unemployment_bucket', observed=True).agg(
    avg_risk=('risk_score', 'mean'), crime_count=('crime_id', 'count'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean())
).reset_index()
unemp_bucket['bucket_mid'] = unemp_bucket['unemployment_bucket'].apply(lambda x: x.mid).astype(float)
unemp_bucket = unemp_bucket.sort_values('bucket_mid')
unemp_bucket[['bucket_mid', 'avg_risk', 'crime_count', 'hotspot_rate']].to_parquet(ARTIFACTS / 'agg_unemp_bucket.parquet')

df['income_bucket'] = pd.qcut(df['avg_income_area'], 10, duplicates='drop')
income_bucket = df.groupby('income_bucket', observed=True).agg(
    avg_risk=('risk_score', 'mean'), crime_count=('crime_id', 'count'),
    hotspot_rate=('is_hotspot', lambda x: (x == 'yes').mean())
).reset_index()
income_bucket['bucket_mid'] = income_bucket['income_bucket'].apply(lambda x: x.mid).astype(float)
income_bucket = income_bucket.sort_values('bucket_mid')
income_bucket[['bucket_mid', 'avg_risk', 'crime_count', 'hotspot_rate']].to_parquet(ARTIFACTS / 'agg_income_bucket.parquet')

offender_agg = df.groupby('criminal_id').agg(
    n_records=('crime_id', 'count'),
    name=('criminal_name', 'first'),
    age=('age', 'first'),
    gender=('gender', 'first'),
    max_prev_crime_count=('previous_crime_count', 'max'),
    gang_affiliation=('gang_affiliation', 'first'),
    gang_id=('gang_id', 'first'),
    avg_risk=('risk_score', 'mean'),
).reset_index().sort_values('n_records', ascending=False)

def top_types(cid):
    pass

ct = df.groupby('criminal_id')['crime_type'].apply(lambda x: ', '.join(x.unique()[:4]))
dt = df.groupby('criminal_id')['district'].apply(lambda x: ', '.join(x.unique()[:3]))
offender_agg = offender_agg.merge(ct.rename('crime_types'), on='criminal_id')
offender_agg = offender_agg.merge(dt.rename('districts'), on='criminal_id')
top_offenders = offender_agg.head(30)
top_offenders.to_parquet(ARTIFACTS / 'agg_top_offenders.parquet')

kpis = {
    'total_crimes': int(len(df)),
    'total_criminals': int(df['criminal_id'].nunique()),
    'total_gangs': int(df[df['gang_id'] != 'Unknown']['gang_id'].nunique()),
    'hotspot_pct': round(float((df['is_hotspot'] == 'yes').mean() * 100), 1),
    'repeat_offender_pct': round(float((df['repeat_offender'] == 'yes').mean() * 100), 1),
    'avg_risk_score': round(float(df['risk_score'].mean()), 1),
    'avg_response_time': round(float(df['response_time_minutes'].mean()), 1),
    'open_cases': int((df['case_status'] == 'open').sum()),
    'under_investigation': int((df['case_status'] == 'under investigation').sum()),
    'closed_cases': int((df['case_status'] == 'closed').sum()),
    'date_range': f"{df['date'].min().date()} to {df['date'].max().date()}",
}
with open(ARTIFACTS / 'kpis.json', 'w') as f:
    json.dump(kpis, f)

print('ALL DONE', time.time() - t0, flush=True)
