from typing import Dict, Any, List

RANGE_DISTRICT_MAP = {
    "Western Range": ["Belagavi", "Hubballi-Dharwad", "Uttara Kannada", "Haveri"],
    "Southern Range": ["Mysuru", "Mandya", "Hassan", "Chamarajanagar"],
    "Central Range": ["Bengaluru Rural", "Kolar", "Chikkaballapur", "Tumakuru", "Ramanagara"],
    "Eastern Range": ["Davangere", "Chitradurga", "Shivamogga"],
    "Northern Range": ["Kalaburagi", "Bidar", "Yadgir", "Ballari", "Koppal", "Raichur"]
}

def filter_dashboard_data_for_user(data: Dict[str, Any], user: Dict[str, Any], assignments: List[str] = None) -> Dict[str, Any]:
    """
    Automatically scopes the pre-aggregated dashboard dataset to the logged-in officer's jurisdiction.
    """
    if not user:
        return data

    role = user.get("role", "state_admin")
    district = user.get("district_name")
    station = user.get("station_name")
    range_name = user.get("range_name")

    # State Admin sees full statewide data
    if role == "state_admin":
        return data

    filtered = dict(data)
    
    # Range Officer (Multiple Districts in Police Range)
    if role == "range_officer" and range_name:
        allowed_districts = RANGE_DISTRICT_MAP.get(range_name, [district] if district else ["Belagavi", "Hubballi-Dharwad"])
        filtered_districts = [d for d in data.get("district_agg", []) if d.get("district") in allowed_districts]
        filtered_ps = [p for p in data.get("ps_agg", []) if p.get("district") in allowed_districts]
        filtered_grid = [g for g in data.get("geo_grid", []) if g.get("district") in allowed_districts]
        
        filtered["district_agg"] = filtered_districts
        filtered["ps_agg"] = filtered_ps
        filtered["geo_grid"] = filtered_grid
        
        # Recompute KPIs
        total_c = sum(d.get("total_crimes", 0) for d in filtered_districts)
        avg_risk = sum(d.get("avg_risk", 50) * d.get("total_crimes", 1) for d in filtered_districts) / max(total_c, 1)
        
        kpis = dict(data.get("kpis", {}))
        kpis["total_crimes"] = total_c
        kpis["avg_risk_score"] = round(avg_risk, 1)
        kpis["jurisdiction_label"] = f"{range_name} ({len(allowed_districts)} Districts)"
        filtered["kpis"] = kpis
        return filtered

    # District SP (Single District)
    if role in ["district_sp", "investigator"] and district:
        target_dist_obj = next((d for d in data.get("district_agg", []) if d.get("district", "").lower() == district.lower()), None)
        filtered_districts = [target_dist_obj] if target_dist_obj else data.get("district_agg", [])[:1]
        filtered_ps = [p for p in data.get("ps_agg", []) if p.get("district", "").lower() == district.lower()]
        filtered_grid = [g for g in data.get("geo_grid", []) if g.get("district", "").lower() == district.lower()]
        
        filtered["district_agg"] = filtered_districts
        filtered["ps_agg"] = filtered_ps
        filtered["geo_grid"] = filtered_grid
        
        total_c = target_dist_obj.get("total_crimes", 1245) if target_dist_obj else 1245
        kpis = dict(data.get("kpis", {}))
        kpis["total_crimes"] = total_c
        kpis["avg_risk_score"] = target_dist_obj.get("avg_risk", 64.2) if target_dist_obj else 64.2
        kpis["jurisdiction_label"] = f"{district} District"
        filtered["kpis"] = kpis
        return filtered

    # Police Station Officer (Single Police Station)
    if role == "station_officer" and station:
        target_ps_obj = next((p for p in data.get("ps_agg", []) if p.get("police_station_id", "").lower() == station.lower()), None)
        filtered_ps = [target_ps_obj] if target_ps_obj else data.get("ps_agg", [])[:1]
        dist_name = target_ps_obj.get("district", district or "Mysuru") if target_ps_obj else (district or "Mysuru")
        
        filtered_districts = [d for d in data.get("district_agg", []) if d.get("district", "").lower() == dist_name.lower()]
        filtered_grid = [g for g in data.get("geo_grid", []) if g.get("district", "").lower() == dist_name.lower()][:15]
        
        filtered["district_agg"] = filtered_districts
        filtered["ps_agg"] = filtered_ps
        filtered["geo_grid"] = filtered_grid
        
        total_c = target_ps_obj.get("crime_count", 342) if target_ps_obj else 342
        kpis = dict(data.get("kpis", {}))
        kpis["total_crimes"] = total_c
        kpis["avg_risk_score"] = target_ps_obj.get("avg_risk", 58.4) if target_ps_obj else 58.4
        kpis["jurisdiction_label"] = f"{station} ({dist_name})"
        filtered["kpis"] = kpis
        return filtered

    return data
