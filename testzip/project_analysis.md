# SENTINEL·KA — Technical Project Analysis

**SENTINEL·KA** (Karnataka Crime Intelligence Platform) is a full-stack, AI-powered crime analytics platform. It leverages a dataset of **200,000 incidents, 29 districts, 33,548 offenders, and 500 police jurisdictions** in Karnataka to provide interactive dashboards, predictive risk-scoring, and geospatial/network analysis.

---

## 1. Tech Stack & Dependencies

The platform is designed to be highly self-contained and run completely offline:

### Backend
* **Web Framework:** [FastAPI](https://fastapi.tiangolo.com/) (version `>=0.110`)
* **ASGI Server:** [Uvicorn](https://www.uvicorn.org/) (version `>=0.29`)
* **Data Validation:** [Pydantic](https://docs.pydantic.dev/) (version `>=2.5`)
* **Serialization & Model Loading:** `joblib` (version `>=1.3`)
* **Numerical Libraries:** `numpy` (version `>=1.24`)

### Data Pipeline & Model Training
* **Data Manipulation:** `pandas` (version `>=2.0`), `pyarrow` (version `>=14.0` for parquet handling)
* **Machine Learning:** `scikit-learn` (version `>=1.3`)
* **Graph Theory / Network Analysis:** `networkx` (version `>=3.0`)

### Frontend
* **Core:** Vanilla HTML5 & Javascript (served as static files directly from FastAPI)
* **Styling:** Custom CSS (Space Grotesk, Inter, and IBM Plex Mono fonts imported from Google Fonts)
* **Visualization:** [Plotly.js](https://plotly.com/javascript/) (`plotly.min.js` version 2.x is bundled locally in the `/frontend/vendor` folder to support 100% offline usage)

---

## 2. Directory Structure

The repository is structured as follows:

```
sentinel-ka/
├── backend/                  # FastAPI Application Layer
│   ├── app.py                # Main backend service: api routing, static mounting, and prediction inference
│   ├── data/                 # Consolidated data consumed by the frontend
│   │   └── dashboard_data.json
│   └── models/               # Serialized trained scikit-learn pipeline bundles
│       ├── risk_score_model.pkl
│       └── hotspot_prediction_model.pkl
├── data/                     # Raw Data Store
│   └── karnataka_crime_dataset_cleaned.csv  # Raw dataset (~67.5 MB)
├── frontend/                 # Static Frontend Interface
│   ├── index.html            # Dashboard structure and CSS styles
│   ├── app.js                # State management, data loading, rendering, and API communication
│   └── vendor/
│       └── plotly.min.js     # Offline Plotly chart engine
├── scripts/                  # Offline Processing & Machine Learning Pipelines
│   ├── _artifacts/           # Intermediate outputs (parquet/json) during model training
│   ├── 1_feature_engineering.py
│   ├── 2_train_risk_model.py
│   ├── 3_train_hotspot_model.py
│   ├── 4_aggregate.py
│   ├── 5_network_analysis.py
│   └── 6_consolidate.py
├── requirements.txt          # Python environments definition
└── run.sh                    # Shell script to start the FastAPI server
```

---

## 3. Implemented Features

The application is structured as a Single Page Application (SPA) dashboard containing **nine distinct tabs**:

### 📊 KPI Headline Strip
* Displays overall summary statistics:
  - **Total Incidents** (formatted count and date range)
  - **Unique Offenders** (count of offenders and gangs tracked)
  - **Hotspot Rate** (% of all incidents that occurred in designated hotspots)
  - **Repeat Offenders** (% of offender pool with multiple records)
  - **Avg Risk Score** (0–100 average risk rating)
  - **Avg Response Time** (average police dispatch-to-arrival time in minutes)
  - **Open / Under Investigation cases** vs. closed cases.

### 📈 Overview Tab
* **Crime Type Distribution:** Horizontal bar chart mapping crime frequency. The color of the bars represents the average risk score (gradient from Cyan/low risk to Red/high risk).
* **Case Status:** Donut chart representing the breakdown of cases (Closed, Under Investigation, Open).
* **Weapon Used:** Bar chart representing weapon breakdowns (e.g., knives, firearms, none).
* **Area Type:** Bar chart contrasting urban vs. rural crimes.
* **Education Level:** Bar chart showing offender educational backgrounds.

### 🗺️ Geospatial Hotspots Tab
* **Interactive Scatter Map:** Maps all incident coordinates binned into **~5km grid cells** across Karnataka. This avoids centering/centroids collapsing.
* **Metric Selector:** Allows coloring map nodes dynamically by **Average Risk Score**, **Crime Volume**, or **Hotspot Rate**.
* **Visual Encodings:** Node sizing scales with crime density, and node coloring uses tailored gradients (e.g., high-risk concentration is colored in red, lower-risk in cyan). Hover tooltips show district details, crime counts, risk scores, and the dominant crime type.

### 🔍 District Drilldown Tab
* **District Comparison:** Vertical ranking (bar chart) of districts by crime volume, colored by average risk.
* **Interactive Panel:** Clicking on a district's bar updates a side panel containing:
  - Total crime volume, average risk score, hotspot rate, repeat offender rate, gang rate, and average response times.
  - Socio-economic factors specific to the district: average area income, unemployment rate, population density, and top crime category.

### 📅 Trends & Anomalies Tab
* **Time-Series Analysis:** Line chart plotting monthly crime volume alongside average risk score.
* **Day × Hour Heatmap:** A 2D grid mapping weekdays against hours of the day to identify peak crime windows.
* **Statistical Anomaly Detection:** Lists months/crime-types with statistically unusual spikes in volume (flagging occurrences where $|z\text{-score}| \ge 2.0$).

### 🕸️ Network & Link Analysis Tab
* **Co-Offender & Gang Graphs:** Renders a spring-layout relationship graph illustrating ties between offenders (based on co-offending records and gang identifiers). Draws a 160-node hub-centered subgraph for browser rendering performance.
* **Centrality Metrics:** Shows the total node and edge count, number of disjoint clusters, and largest cluster size.
* **Key-Player Table:** Lists the top 15 most central individuals based on network degree centrality.

### 👤 Repeat Offenders Tab
* **Top 30 Offenders:** Horizontal bar chart visualizing the number of offenses committed by the top repeat offenders.
* **Offender Details Table:** Contains criminal names, record counts, average risk ratings, and gang affiliations.

### 📈 Socio-Economic Correlation Tab
* **Pearson Correlation Matrix:** Heatmap showing how risk scores relate to local factors (unemployment rate, average income, population density, previous crimes, response times).
* **Decile Bar Charts:** Graphs detailing Average Risk Score across unemployment rate deciles and average income deciles.
* **Area Type Contrast:** Compares average risk and hotspot rates in urban vs. rural contexts.

### 🤖 Predictive Risk Model Tab
* **Model Validation Metrics:** Displays live performance metrics of the trained models.
* **Feature Importance:** Aggregated importances indicating which fields contribute most heavily to the Random Forest model predictions.
* **Predicted vs. Actual Plot:** Scatter plot showing predicted vs. actual risk scores on a 1,500-point sample of held-out test data.

### ⚡ Live Risk Scoring Tab
* **Interactive Prediction Form:** Allows users to input customized incident features (such as crime type, district, age, average income, gang affiliations, etc.).
* **Live Inference:** Submits the form data via POST requests to the backend, returning **live model predictions**:
  - **Predicted Risk Score** (0–100 scale)
  - **Risk Tier** (Low, Medium, High, Critical)
  - **Hotspot Probability** (%)
  - **Predicted Hotspot** (Yes / No)

---

## 4. Machine Learning Models

The platform trains and serves two machine learning models (scikit-learn `RandomForest` estimators):

1. **Risk Score Regressor (`RandomForestRegressor`)**
   - **Task:** Predicts numerical `risk_score` (scale 0-100) based on incident characteristics.
   - **Metrics:** Mean Absolute Error (MAE) of **1.34**; $R^2$ score of **0.985**.
   - **Architecture:** `n_estimators=60`, `max_depth=12`, `min_samples_leaf=5`. Categorical features are encoded via `OneHotEncoder(handle_unknown='ignore')`.

2. **Hotspot Classifier (`RandomForestClassifier`)**
   - **Task:** Predicts the binary likelihood (`is_hotspot = yes/no`) of an incident occurring in a hotspot.
   - **Metrics:** Accuracy **98.2%**; F1-score **0.979**; ROC-AUC **0.999**.
   - **Architecture:** `n_estimators=60`, `max_depth=12`, `min_samples_leaf=5`, `class_weight='balanced'`.

---

## 5. API Endpoints Reference

All API endpoints are served under the `/api` prefix. The backend auto-generates interactive Swagger documentation at `http://localhost:8000/docs`.

### Data Endpoints

| Method | Endpoint | Return Data / Description |
|---|---|---|
| `GET` | `/api/health` | Service status + total indexed records |
| `GET` | `/api/dashboard-data` | Master aggregated JSON payload used by the frontend dashboard |
| `GET` | `/api/kpis` | Headline KPI stats (total crimes, repeat offender %, avg response time, etc.) |
| `GET` | `/api/districts` | Aggregated metrics for all districts |
| `GET` | `/api/districts/{name}` | Metric details for a single specified district |
| `GET` | `/api/geo/police-stations` | Aggregate statistics per `(district, police_station_id)`. Note: lat/lon is the averaged center, not a precise station geocode |
| `GET` | `/api/geo/grid` | Incident counts and risk levels binned into ~5km geographic grid cells |
| `GET` | `/api/trends/monthly` | Monthly incident volume and risk score timelines |
| `GET` | `/api/trends/anomalies` | Highlighted monthly crime-type spikes ($|z\text{-score}| \ge 2.0$) |
| `GET` | `/api/trends/day-hour` | Incident density counts by day-of-week and hour |
| `GET` | `/api/network` | Offender graph details (nodes, edges, top central offenders, network stats) |
| `GET` | `/api/offenders/top` | Top 30 repeat offender profiles and offence counts |
| `GET` | `/api/socio-economic` | Features correlation matrix + income/unemployment deciles and education aggregates |
| `GET` | `/api/crime-breakdown` | Crime type, weapon, and case status aggregations |

### Model Endpoints

| Method | Endpoint | Return Data / Description |
|---|---|---|
| `GET` | `/api/model/metrics` | R², MAE, Accuracy, F1, and AUC metrics from trained estimators |
| `GET` | `/api/model/feature-importance` | Feature importance weights for risk score model |
| `GET` | `/api/model/pred-vs-actual` | 1,500-point sample of actual vs. predicted values for evaluation charting |
| `GET` | `/api/model/options` | Categorical and numerical fields + validation options (used to dynamically render forms) |
| `POST` | `/api/predict/risk-score` | Accepts JSON incident parameters; returns live `predicted_risk_score` and `risk_tier` |
| `POST` | `/api/predict/hotspot` | Accepts JSON incident parameters; returns live `hotspot_probability` and `predicted_hotspot` |

---

## 6. Offline Data Processing Pipeline

To train the models and generate the dashboard cache, six python scripts run in sequence:

1. **`1_feature_engineering.py`**
   - Loads raw crime data.
   - Extracts date parameters (weekend flag, night-time flag).
   - Enriches entries (number of co-offenders, repeat-offender flag, gang-affiliation flag).
   - Writes enriched outputs to `scripts/_artifacts/df_features.parquet`.

2. **`2_train_risk_model.py`**
   - Reads the Parquet file.
   - Fits a `RandomForestRegressor` on features (`crime_type`, `age`, `previous_crime_count`, etc.) to predict `risk_score`.
   - Saves feature importances, prediction evaluation sample, and the joblib bundle (`backend/models/risk_score_model.pkl`).

3. **`3_train_hotspot_model.py`**
   - Reads the Parquet file.
   - Fits a `RandomForestClassifier` on features to predict binary `is_hotspot`.
   - Saves accuracy metrics and the joblib bundle (`backend/models/hotspot_prediction_model.pkl`).

4. **`4_aggregate.py`**
   - Generates aggregated caches (districts, geographic grid cells, monthly statistics, case status, weapons, deciles, repeat offenders).
   - Computes statistical anomalies ($z$-score analysis per monthly crime type).
   - Writes individual parquet structures to `scripts/_artifacts/`.

5. **`5_network_analysis.py`**
   - Constructs a co-offending/gang network graph using `networkx`.
   - Calculates degree centrality scores.
   - Builds a 160-node spring layout subgraph representing critical network components.
   - Saves results to `scripts/_artifacts/network_data.json`.

6. **`6_consolidate.py`**
   - Reads all aggregate Parquet/JSON artifacts from `scripts/_artifacts/`.
   - Consolidates everything into a single JSON payload (`backend/data/dashboard_data.json`) which is served by the `/api/dashboard-data` endpoint.

---

## 7. Important Architecture Notes & Caveats

* **Geospatial Station Centroid Collapsing:** The raw dataset includes a `police_station_id` field. However, this field acts as a district-level slot code (e.g. `PS1` to `PS500`) repeating across different districts rather than a globally unique geocode. Grouping coordinates purely by `police_station_id` collapses disparate real-world locations towards a fake central cluster in the middle of Karnataka. To address this, the dashboard bins coordinates into a **~5km geographic grid (`/api/geo/grid`)** derived directly from latitude and longitude, resolving centroid collapsing issues.
* **Ethics and Predictive Modeling:** High accuracy rates in the model can be attributed to strong predictors such as `previous_crime_count` and `crime_type` in the mock dataset. In real-world systems, socio-economic variables (unemployment, income) should be handled cautiously to avoid amplifying biases.
* **Target Audience:** The system functions as an analytical dashboard and predictive proof-of-concept. It does not include authentication, user roles, database state persistence, or live write APIs. It reads from a pre-compiled JSON cache at startup, and performs inference on static pickled models.
