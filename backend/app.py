"""
SENTINEL·KA backend — FastAPI service.

Serves:
  - the pre-aggregated dashboard dataset (backend/data/dashboard_data.json)
  - live prediction endpoints backed by the trained Random Forest models
  - the static frontend (single-page dashboard)

Run:
    uvicorn backend.app:app --reload --port 8000
Then open http://localhost:8000
"""
import json
from pathlib import Path
from typing import Optional
import logging
import platform

import joblib
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, Response
from pydantic import BaseModel, Field

# Configure basic logger
logging.basicConfig(level=logging.INFO, format="[%(levelname)s] %(message)s")
logger = logging.getLogger("sentinel-ka")

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / 'data' / 'dashboard_data.json'
RISK_MODEL_PATH = BASE_DIR / 'models' / 'risk_score_model.pkl'
HOTSPOT_MODEL_PATH = BASE_DIR / 'models' / 'hotspot_prediction_model.pkl'
FRONTEND_DIR = BASE_DIR.parent / 'frontend'

app = FastAPI(
    title="SENTINEL·KA Crime Intelligence API",
    description="Karnataka Crime Intelligence & Predictive Analytics Platform — backend API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Load data & models once at startup
# ---------------------------------------------------------------------------
if not DATA_PATH.exists():
    logger.error(f"Dashboard data file not found at {DATA_PATH}")
    raise RuntimeError(
        f"Missing {DATA_PATH}. Run the scripts in /scripts (1 through 6) first "
        "to build the dashboard dataset, or restore backend/data/dashboard_data.json."
    )
try:
    with open(DATA_PATH) as f:
        DASHBOARD_DATA = json.load(f)
    logger.info(f"Loaded dashboard data from {DATA_PATH}")
except Exception as e:
    logger.exception(f"Failed to load dashboard data: {e}")
    raise

risk_bundle = None
hotspot_bundle = None
try:
    if RISK_MODEL_PATH.exists():
        risk_bundle = joblib.load(RISK_MODEL_PATH)
        logger.info(f"Loaded risk model from {RISK_MODEL_PATH}")
    else:
        logger.warning(f"Risk model file not found at {RISK_MODEL_PATH}")
    if HOTSPOT_MODEL_PATH.exists():
        hotspot_bundle = joblib.load(HOTSPOT_MODEL_PATH)
        logger.info(f"Loaded hotspot model from {HOTSPOT_MODEL_PATH}")
    else:
        logger.warning(f"Hotspot model file not found at {HOTSPOT_MODEL_PATH}")
except Exception as e:
    logger.exception(f"Failed to load model bundles: {e}")
    raise


def _vectorize(bundle: dict, payload: dict) -> np.ndarray:
    """Turn a raw feature dict into the encoded feature vector a model bundle expects."""
    ohe = bundle['ohe']
    cat_cols = bundle['cat_cols']
    num_cols = bundle['num_cols']

    missing = [c for c in cat_cols + num_cols if c not in payload]
    if missing:
        raise HTTPException(status_code=422, detail=f"Missing fields: {missing}")

    cat_row = [[payload[c] for c in cat_cols]]
    Xcat = ohe.transform(cat_row)
    Xnum = np.array([[payload[c] for c in num_cols]], dtype=np.float32)
    return np.hstack([Xcat, Xnum]).astype(np.float32)


# ---------------------------------------------------------------------------
# Request / response models
# ---------------------------------------------------------------------------
class IncidentFeatures(BaseModel):
    crime_type: str = Field(..., examples=["Theft"])
    crime_category: str = Field(..., examples=["property"])
    district: str = Field(..., examples=["Bengaluru Urban"])
    area_type: str = Field(..., examples=["urban"])
    weapon_used: str = Field(..., examples=["Knife"])
    education_level: str = Field(..., examples=["medium"])
    gender: str = Field(..., examples=["male"])
    case_status: str = Field(..., examples=["open"])
    age: int = Field(..., ge=10, le=90)
    previous_crime_count: int = Field(..., ge=0, le=60)
    avg_income_area: float = Field(..., ge=0)
    unemployment_rate: float = Field(..., ge=0, le=100)
    population_density: float = Field(..., ge=0)
    response_time_minutes: float = Field(..., ge=0)
    hour_of_day: int = Field(..., ge=0, le=23)
    num_co_offenders: int = Field(..., ge=0, le=20)
    repeat_offender_flag: int = Field(..., ge=0, le=1)
    gang_flag: int = Field(..., ge=0, le=1)
    is_weekend: int = Field(..., ge=0, le=1)
    is_night: int = Field(..., ge=0, le=1)


class RiskPrediction(BaseModel):
    predicted_risk_score: float
    risk_tier: str


class HotspotPrediction(BaseModel):
    hotspot_probability: float
    predicted_hotspot: bool


# ---------------------------------------------------------------------------
# Auth & RBAC Imports & Endpoints
# ---------------------------------------------------------------------------
from fastapi import Depends, Request
from backend.auth.security import verify_password, create_access_token
from backend.auth.seed import get_user_by_username, get_user_assignments
from backend.auth.rbac import get_current_user, get_current_user_optional
from backend.auth.jurisdiction import filter_dashboard_data_for_user

class LoginRequest(BaseModel):
    username: str
    password: str

@app.post("/api/auth/login")
def login(payload: LoginRequest):
    user = get_user_by_username(payload.username)
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    
    if not user.get("is_active"):
        raise HTTPException(status_code=403, detail="Officer account is suspended")
        
    token = create_access_token({"sub": user["id"], "username": user["username"], "role": user["role"]})
    safe_user = {k: v for k, v in user.items() if k != "password_hash"}
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": safe_user
    }

@app.get("/api/auth/me")
def get_me(current_user: dict = Depends(get_current_user)):
    safe_user = {k: v for k, v in current_user.items() if k != "password_hash"}
    return {"user": safe_user}

@app.post("/api/auth/logout")
def logout():
    return {"status": "logged_out"}

# ---------------------------------------------------------------------------
# API routes
# ---------------------------------------------------------------------------
@app.get("/api/health")
def health():
    return {"status": "ok", "records": DASHBOARD_DATA["kpis"]["total_crimes"]}


@app.get("/api/dashboard-data")
async def get_dashboard_data(request: Request):
    """Full dataset automatically scoped to the logged-in officer's jurisdiction."""
    user = await get_current_user_optional(request)
    assignments = get_user_assignments(user["id"]) if user else None
    return filter_dashboard_data_for_user(DASHBOARD_DATA, user, assignments)



@app.get("/api/kpis")
def get_kpis():
    return DASHBOARD_DATA["kpis"]


@app.get("/api/districts")
def get_districts():
    return DASHBOARD_DATA["district_agg"]


@app.get("/api/districts/{district_name}")
def get_district(district_name: str):
    for row in DASHBOARD_DATA["district_agg"]:
        if row["district"].lower() == district_name.lower():
            return row
    raise HTTPException(status_code=404, detail="District not found")


@app.get("/api/geo/police-stations")
def get_police_stations():
    """
    Aggregate stats per (district, police_station_id). Note: police_station_id is a
    reused slot label in the source data with no fixed real-world coordinates behind it,
    so the lat/lon here is just the mean of that slot's incident coordinates within the
    district (close to the district centroid) - useful for the volume/risk/response-time
    stats, not as a precise station geocode. For mapping, use /api/geo/grid instead.
    """
    return DASHBOARD_DATA["ps_agg"]


@app.get("/api/geo/grid")
def get_geo_grid():
    """Incidents binned directly by real lat/lon into ~5km grid cells - the honest basis for the density map."""
    return DASHBOARD_DATA["geo_grid"]


@app.get("/api/trends/monthly")
def get_monthly_trends():
    return DASHBOARD_DATA["monthly"]


@app.get("/api/trends/anomalies")
def get_anomalies():
    return DASHBOARD_DATA["anomalies"]


@app.get("/api/trends/day-hour")
def get_day_hour():
    return DASHBOARD_DATA["dow_hour"]


@app.get("/api/network")
def get_network():
    return {
        "nodes": DASHBOARD_DATA["network_nodes"],
        "edges": DASHBOARD_DATA["network_edges"],
        "top_central": DASHBOARD_DATA["top_central"],
        "stats": DASHBOARD_DATA["network_stats"],
    }


@app.get("/api/offenders/top")
def get_top_offenders():
    return DASHBOARD_DATA["top_offenders"]


@app.get("/api/socio-economic")
def get_socio_economic():
    return {
        "corr_matrix": DASHBOARD_DATA["corr_matrix"],
        "unemployment_buckets": DASHBOARD_DATA["unemp_bucket"],
        "income_buckets": DASHBOARD_DATA["income_bucket"],
        "education": DASHBOARD_DATA["education_agg"],
        "area_type": DASHBOARD_DATA["area_type_agg"],
    }


@app.get("/api/crime-breakdown")
def get_crime_breakdown():
    return {
        "crime_type": DASHBOARD_DATA["crime_type_agg"],
        "weapon": DASHBOARD_DATA["weapon_agg"],
        "case_status": DASHBOARD_DATA["case_status_agg"],
    }


class NewCaseRequest(BaseModel):
    crime_id: Optional[str] = None
    criminal_name: str
    crime_type: str
    district: Optional[str] = None
    police_station_id: Optional[str] = None
    date: Optional[str] = None
    risk_score: Optional[float] = 65.0
    case_status: Optional[str] = "open"

@app.post("/api/cases/add")
async def add_case(payload: NewCaseRequest, request: Request):
    user = await get_current_user_optional(request)
    
    cid = payload.crime_id or f"KSP-2026-{(len(DASHBOARD_DATA.get('sample_cases', [])) + 1042):04d}"
    dt = payload.date or "2026-07-26"
    dist = payload.district or (user.get("district_name") if user and user.get("district_name") else "Mysuru")
    ps = payload.police_station_id or (user.get("station_name") if user and user.get("station_name") else "Nazarbad PS")
    r_score = float(payload.risk_score or 65.0)
    
    new_case = {
        "crime_id": cid,
        "criminal_name": payload.criminal_name,
        "crime_type": payload.crime_type,
        "date": dt,
        "district": dist,
        "police_station_id": ps,
        "risk_score": r_score,
        "is_hotspot": "yes" if r_score >= 70 else "no",
        "case_status": payload.case_status or "open"
    }
    
    if "sample_cases" not in DASHBOARD_DATA:
        DASHBOARD_DATA["sample_cases"] = []
        
    DASHBOARD_DATA["sample_cases"].insert(0, new_case)
    DASHBOARD_DATA["kpis"]["total_crimes"] += 1
    
    return {"status": "success", "message": f"FIR Registered Successfully ({cid})", "case": new_case}



@app.get("/api/model/metrics")
def get_model_metrics():
    k = DASHBOARD_DATA["kpis"]
    return {
        "risk_model_mae": k["model_mae"],
        "risk_model_r2": k["model_r2"],
        "hotspot_accuracy": k["clf_accuracy"],
        "hotspot_f1": k["clf_f1"],
        "hotspot_auc": k["clf_auc"],
    }


@app.get("/api/model/feature-importance")
def get_feature_importance():
    return DASHBOARD_DATA["feature_importance"]


@app.get("/api/model/pred-vs-actual")
def get_pred_vs_actual():
    return DASHBOARD_DATA["pred_vs_actual"]


@app.get("/api/model/options")
def get_model_options():
    """Category options for building a live-scoring form in the frontend."""
    if risk_bundle is None:
        raise HTTPException(status_code=503, detail="Risk model not loaded")
    ohe = risk_bundle['ohe']
    options = {col: list(cats) for col, cats in zip(risk_bundle['cat_cols'], ohe.categories_)}
    return {"categorical_options": options, "numeric_fields": risk_bundle['num_cols']}


@app.post("/api/predict/risk-score", response_model=RiskPrediction)
def predict_risk_score(incident: IncidentFeatures):
    if risk_bundle is None:
        raise HTTPException(status_code=503, detail="Risk model not loaded")
    X = _vectorize(risk_bundle, incident.model_dump())
    score = float(risk_bundle['model'].predict(X)[0])
    score = max(0.0, min(100.0, score))
    tier = "Low" if score < 40 else "Medium" if score < 65 else "High" if score < 85 else "Critical"
    return RiskPrediction(predicted_risk_score=round(score, 1), risk_tier=tier)


@app.post("/api/predict/hotspot", response_model=HotspotPrediction)
def predict_hotspot(incident: IncidentFeatures):
    if hotspot_bundle is None:
        raise HTTPException(status_code=503, detail="Hotspot model not loaded")
    X = _vectorize(hotspot_bundle, incident.model_dump())
    proba = float(hotspot_bundle['model'].predict_proba(X)[0][1])
    return HotspotPrediction(hotspot_probability=round(proba, 4), predicted_hotspot=proba >= 0.5)


# ---------------------------------------------------------------------------
# Copilot AI Officer Integration
# ---------------------------------------------------------------------------
from backend.copilot.intent import detect_intent
from backend.copilot.analytics_engine import compute_analytics
from backend.copilot.llm_generator import generate_officer_response

class CopilotQuery(BaseModel):
    query: str
    session_id: Optional[str] = "default"

@app.post("/api/copilot/query")
async def copilot_query(payload: CopilotQuery, request: Request):
    user = await get_current_user_optional(request)
    assignments = get_user_assignments(user["id"]) if user else None
    scoped_data = filter_dashboard_data_for_user(DASHBOARD_DATA, user, assignments)
    
    query_text = payload.query
    intent_data = detect_intent(query_text)
    
    if user:
        if user.get("district_name"):
            intent_data["district"] = user.get("district_name")
        if user.get("station_name"):
            intent_data["station"] = user.get("station_name")
            
    analytics_data = compute_analytics(intent_data, scoped_data)
    response_data = generate_officer_response(query_text, intent_data, analytics_data)
    return response_data

@app.get("/api/copilot/suggestions")
def get_copilot_suggestions(district: Optional[str] = None):
    dist = district or "Bengaluru Urban"
    return {
        "suggestions": [
            f"Which district has highest crime?",
            f"Top crime hotspots in {dist}",
            f"Show similar cases in {dist}",
            f"Patrol suggestions for night shift in {dist}",
            f"Find repeat offenders in {dist}",
            f"Cases older than 90 days in {dist}"
        ]
    }


# ---------------------------------------------------------------------------
# Static frontend
# ---------------------------------------------------------------------------
@app.get("/favicon.ico")
def favicon():
    svg_favicon = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 5 L85 20 C85 55, 50 85, 50 95 C50 85, 15 55, 15 20 Z" fill="#002663" stroke="#FFCA28" stroke-width="4"/><circle cx="50" cy="45" r="18" fill="none" stroke="#FFCA28" stroke-width="2"/><path d="M50 20 L50 70 M35 45 L65 45" stroke="#FFCA28" stroke-width="2"/><path d="M50 48 L46 62 L54 62 Z" fill="#FFCA28"/></svg>"""
    return Response(content=svg_favicon, media_type="image/svg+xml")

# Health endpoint for quick liveness checks
@app.get("/health")
def health_check():
    return {"status": "ok"}

if FRONTEND_DIR.exists():
    @app.get("/")
    def read_root():
        return FileResponse(FRONTEND_DIR / "index.html")

    app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")

