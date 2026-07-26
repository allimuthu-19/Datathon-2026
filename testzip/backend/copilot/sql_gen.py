from backend.db import execute_query

def run_hotspot_query(district=None, crime_type=None):
    query = """
        SELECT district, police_station_id, COUNT(*) as count, AVG(risk_score) as avg_risk
        FROM crimes
        WHERE is_hotspot = 'yes'
    """
    params = []
    
    if district:
        query += " AND district = ?"
        params.append(district)
    if crime_type:
        query += " AND crime_type = ?"
        params.append(crime_type)
        
    query += " GROUP BY district, police_station_id ORDER BY count DESC LIMIT 5"
    
    results = execute_query(query, tuple(params))
    return results

def run_risk_query(district):
    query = """
        SELECT district, COUNT(*) as count, AVG(risk_score) as avg_risk, 
               AVG(response_time_minutes) as avg_response, AVG(unemployment_rate) as avg_unemp,
               SUM(CASE WHEN gang_affiliation = 'yes' THEN 1 ELSE 0 END) * 100.0 / COUNT(*) as gang_pct,
               SUM(CASE WHEN repeat_offender = 'yes' THEN 1 ELSE 0 END) * 100.0 / COUNT(*) as repeat_pct
        FROM crimes
        WHERE district = ?
        GROUP BY district
    """
    results = execute_query(query, (district,))
    return results[0] if results else None

def run_gang_query(gang_id):
    query = """
        SELECT criminal_id, criminal_name, COUNT(*) as crimes_count, AVG(risk_score) as avg_risk, gang_id
        FROM crimes
        WHERE gang_id = ?
        GROUP BY criminal_id, criminal_name, gang_id
        ORDER BY crimes_count DESC
        LIMIT 10
    """
    results = execute_query(query, (gang_id,))
    return results

def run_patrol_query(district):
    query = """
        SELECT day_of_week_name, hour_of_day, COUNT(*) as count
        FROM crimes
        WHERE district = ?
        GROUP BY day_of_week_name, hour_of_day
        ORDER BY count DESC
        LIMIT 5
    """
    results = execute_query(query, (district,))
    return results

def run_general_search(district=None, crime_type=None, offender=None):
    query = """
        SELECT crime_id, criminal_name, crime_type, district, date, risk_score, case_status, gang_id
        FROM crimes
        WHERE 1=1
    """
    params = []
    
    if offender:
        query += " AND criminal_name LIKE ?"
        params.append(f"%{offender}%")
    if district:
        query += " AND district = ?"
        params.append(district)
    if crime_type:
        query += " AND crime_type = ?"
        params.append(crime_type)
        
    query += " ORDER BY risk_score DESC LIMIT 10"
    results = execute_query(query, tuple(params))
    return results
