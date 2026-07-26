# SENTINEL·KA — Karnataka Crime Intelligence Platform

A full-stack AI-powered crime analytics platform: interactive dashboards, geospatial hotspot
detection, district drilldowns, trend/anomaly alerts, gang/co-offender network analysis, repeat-
offender tracking, socio-economic correlation, and a live predictive risk-scoring API — built on
`karnataka_crime_dataset_cleaned.csv` (200,000 incidents · 29 districts · 33,548 offenders · 500
police jurisdictions).

```
sentinel-ka/
├── backend/            FastAPI service
│   ├── app.py           API + static file server
│   ├── models/          trained model bundles (.pkl)
│   └── data/            pre-aggregated dashboard_data.json
├── frontend/           Single-page dashboard (vanilla JS + Plotly, no build step)
│   ├── index.html
│   ├── app.js
│   └── vendor/plotly.min.js   (bundled locally — the app works with no internet access)
├── scripts/             Data pipeline & model training (run once to regenerate everything)
│   ├── 1_feature_engineering.py
│   ├── 2_train_risk_model.py
│   ├── 3_train_hotspot_model.py
│   ├── 4_aggregate.py
│   ├── 5_network_analysis.py
│   └── 6_consolidate.py
├── data/                 raw dataset
├── requirements.txt
└── run.sh                one-command launcher
```

## 1. Run it (using the models & data already included)

```bash
python3 -m venv .venv && source .venv/bin/activate      # optional but recommended
pip install -r requirements.txt
./run.sh                       # or: uvicorn backend.app:app --port 8000
```

Then open **http://localhost:8000** — the backend serves both the API and the frontend from the
same origin, so there's nothing else to configure.

## 2. What's in the dashboard

| Tab | What it shows |
|---|---|
| Overview | Crime-type volumes, case status, weapons, area type, offender education |
| Geospatial Hotspots | All 500 police jurisdictions, sized by volume, colorable by risk / crime volume / hotspot rate |
| District Drilldown | Click a district bar for its full detail panel |
| Trends & Anomalies | Monthly volume + risk trend, day×hour heatmap, statistically flagged anomalies (\|z\|≥2 on monthly crime-type counts) |
| Network & Link Analysis | Gang/co-offender graph (a 160-node hub-centered subgraph is drawn for readability out of 34,700 linked offenders), most-central individuals by degree centrality |
| Repeat Offenders | Top 30 offenders by record count |
| Socio-Economic Correlation | Correlation matrix + risk/hotspot rate by unemployment decile, income decile, area type |
| Predictive Risk Model | Live model metrics, feature importance, predicted-vs-actual scatter |
| **Live Risk Scoring** | A form that POSTs a new incident to the backend and gets back a **live** prediction — not a lookup — from the trained models |

## 3. API reference

All endpoints are served under `/api`. Interactive docs (Swagger UI) are auto-generated at
**http://localhost:8000/docs**.

| Method & path | Returns |
|---|---|
| `GET /api/health` | service status + record count |
| `GET /api/dashboard-data` | the full pre-aggregated dataset the frontend consumes |
| `GET /api/kpis` | headline KPIs |
| `GET /api/districts` | per-district aggregates |
| `GET /api/districts/{name}` | one district's detail |
| `GET /api/geo/police-stations` | per-(district, station-slot) aggregate stats — not precise geocodes, see endpoint docstring |
| `GET /api/geo/grid` | incidents binned by real lat/lon into ~5km grid cells — what the map actually renders |
| `GET /api/trends/monthly` | monthly crime volume & risk |
| `GET /api/trends/anomalies` | flagged anomalies |
| `GET /api/trends/day-hour` | day × hour incident heatmap data |
| `GET /api/network` | gang/co-offender graph nodes, edges, centrality stats |
| `GET /api/offenders/top` | top 30 repeat offenders |
| `GET /api/socio-economic` | correlation matrix + income/unemployment/area-type buckets |
| `GET /api/crime-breakdown` | crime type / weapon / case-status breakdowns |
| `GET /api/model/metrics` | trained-model performance metrics |
| `GET /api/model/feature-importance` | risk-model feature importances |
| `GET /api/model/pred-vs-actual` | sampled predicted-vs-actual risk scores |
| `GET /api/model/options` | valid category values + numeric fields, for building a scoring form |
| `POST /api/predict/risk-score` | live risk-score prediction for a new incident (see body below) |
| `POST /api/predict/hotspot` | live hotspot probability for a new incident |

`POST` body shape (all fields required):
```json
{
  "crime_type": "Theft", "crime_category": "property", "district": "Bengaluru Urban",
  "area_type": "urban", "weapon_used": "Knife", "education_level": "medium",
  "gender": "male", "case_status": "open",
  "age": 30, "previous_crime_count": 10, "avg_income_area": 60000,
  "unemployment_rate": 8, "population_density": 15000, "response_time_minutes": 25,
  "hour_of_day": 22, "num_co_offenders": 1,
  "repeat_offender_flag": 1, "gang_flag": 0, "is_weekend": 0, "is_night": 1
}
```

## 4. Models

Two Random Forests (scikit-learn), trained in `scripts/2_train_risk_model.py` and
`scripts/3_train_hotspot_model.py`:

- **Risk-score regressor** — MAE **1.34**, R² **0.985**
- **Hotspot classifier** — accuracy **98.2%**, F1 **0.979**, AUC **0.999**

Both are saved as `joblib` dicts (`{'model', 'ohe', 'cat_cols', 'num_cols'}`) in `backend/models/`
and are loaded once at API startup — predictions are computed live, not looked up from a cache.

## 5. Regenerating everything from scratch

The `backend/data/dashboard_data.json` and `backend/models/*.pkl` files are already built and
committed, so step 1 above is all you need to run the app. To rebuild them from the raw CSV
(e.g. after editing the feature engineering or model training logic):

```bash
cd scripts
python 1_feature_engineering.py   # ~3s   -> _artifacts/df_features.parquet
python 2_train_risk_model.py      # ~70s  -> ../backend/models/risk_score_model.pkl
python 3_train_hotspot_model.py   # ~12s  -> ../backend/models/hotspot_prediction_model.pkl
python 4_aggregate.py             # ~8s   -> _artifacts/agg_*.parquet
python 5_network_analysis.py      # ~8s   -> _artifacts/network_data.json
python 6_consolidate.py           # ~1s   -> ../backend/data/dashboard_data.json
```
Restart the API afterwards to pick up the new files.

## 6. Notes & honest caveats

- **The geospatial map bins real incident coordinates into a grid rather than plotting
  "police stations."** An earlier version aggregated by `police_station_id` alone and
  plotted its mean lat/lon per id — but `police_station_id` turns out to be a reused slot
  label (`PS1`...`PS500`) that recurs in every district with no fixed real-world location
  behind it. Averaging it collapsed every "station" toward Karnataka's geographic
  centroid, producing a misleadingly tight false hotspot. Grouping by `(district,
  police_station_id)` instead of `police_station_id` alone fixes the district-collapsing,
  but even then the within-slot coordinate spread is about the same as the district's
  overall spread — meaning there's no genuine fixed-station signal in this dataset at any
  grouping. The map now bins actual incident coordinates directly (`geo_grid` /
  `/api/geo/grid`), which has no such assumption baked in. `ps_agg` /
  `/api/geo/police-stations` is still exposed for its non-spatial aggregate stats (crime
  count, avg risk, response time per station-slot) but its lat/lon should not be read as a
  precise geocode.

- Both models score very well because `risk_score` and `is_hotspot` are strongly determined by
  fields already present in this dataset (particularly `previous_crime_count` and `crime_type`).
  In a real deployment you'd want to validate against actual outcomes and audit whether
  socio-economic features (unemployment, income) end up reinforcing biased policing of
  lower-income areas — don't take the model's word for causal relationships.
- The geospatial tab uses a plain lat/lon scatter plot rather than a tile-based basemap
  (OpenStreetMap/Mapbox) so the frontend has zero external dependencies and works fully offline.
- This is an analytics layer, not an operational case-management system: there's no
  authentication, audit logging, or live data ingestion here. Both would be needed before any
  real operational use.
