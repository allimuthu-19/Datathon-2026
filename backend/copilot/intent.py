import re
from typing import Dict, Any, Optional, List

DISTRICTS = [
    'bengaluru urban', 'bengaluru rural', 'bengaluru', 'bangalore', 'mysuru', 'mysore', 
    'hubballi-dharwad', 'dharwad', 'belagavi', 'belgaum', 'chitradurga', 'kolar', 
    'mangaluru', 'mangalore', 'udupi', 'shivamogga', 'shimoga', 'tumakuru', 'tumkur', 
    'kalaburagi', 'gulbarga', 'ballari', 'bellary', 'davangere', 'bagalkot', 
    'vijayapura', 'bijapur', 'bidar', 'chamarajanagar', 'chikkaballapur', 
    'chikkamagaluru', 'dakshina kannada', 'gadag', 'haveri', 'kodagu', 'coorg', 
    'koppal', 'raichur', 'ramanagara', 'yadgir', 'uttara kannada'
]

CRIME_TYPES = [
    'theft', 'burglary', 'robbery', 'cybercrime', 'cyber', 'murder', 'assault', 
    'vehicle theft', 'cheating', 'kidnapping', 'extortion', 'rape', 'arson', 
    'drugs', 'narcotics'
]

WEAPONS = ['knife', 'firearm', 'pistol', 'iron rod', 'machete', 'blade', 'gun', 'sharp object']

def extract_district(query: str) -> Optional[str]:
    q = query.lower()
    for d in DISTRICTS:
        if d in q:
            if d in ['mysore', 'mysuru']:
                return 'Mysuru'
            if d in ['bangalore', 'bengaluru', 'bengaluru urban']:
                return 'Bengaluru Urban'
            if d in ['dharwad', 'hubballi-dharwad']:
                return 'Hubballi-Dharwad'
            if d in ['belgaum', 'belagavi']:
                return 'Belagavi'
            if d in ['shimoga', 'shivamogga']:
                return 'Shivamogga'
            if d in ['mangalore', 'mangaluru']:
                return 'Mangaluru'
            if d in ['coorg', 'kodagu']:
                return 'Kodagu'
            if d in ['gulbarga', 'kalaburagi']:
                return 'Kalaburagi'
            if d in ['bellary', 'ballari']:
                return 'Ballari'
            if d in ['bijapur', 'vijayapura']:
                return 'Vijayapura'
            if d in ['tumkur', 'tumakuru']:
                return 'Tumakuru'
            return d.title()
    return None

def extract_crime_type(query: str) -> Optional[str]:
    q = query.lower()
    for c in CRIME_TYPES:
        if c in q:
            if c in ['cyber', 'cybercrime']:
                return 'Cybercrime'
            if c == 'vehicle theft':
                return 'Vehicle Theft'
            return c.title()
    return None

def extract_weapon(query: str) -> Optional[str]:
    q = query.lower()
    for w in WEAPONS:
        if w in q:
            return w.title()
    return None

def extract_gang(query: str) -> Optional[str]:
    match = re.search(r'gang[\s\-_]?([a-zA-Z0-9]+)', query, re.IGNORECASE)
    if match:
        val = match.group(1)
        if val.isdigit():
            return f"Gang-{val}"
        return f"Gang-{val.title()}"
    return None

def extract_offender(query: str) -> Optional[str]:
    q = query.strip()
    match = re.search(r'(?:offender|criminal|suspect|by|name|for)\s+([a-zA-Z\s]+)', q, re.IGNORECASE)
    if match:
        name = match.group(1).strip()
        if len(name.split()) <= 3:
            return name.title()
    
    words = query.split()
    name_words = []
    for w in words:
        if w[0].isupper() and w.lower() not in ['show', 'find', 'open', 'explain', 'predict', 'risk', 'patrol', 'suggest', 'mysore', 'bengaluru', 'karnataka', 'which', 'district', 'cases']:
            name_words.append(w)
    if len(name_words) >= 2:
        return " ".join(name_words[:2])
    return None

def extract_time_frame(query: str) -> str:
    q = query.lower()
    if 'last month' in q or 'previous month' in q:
        return 'last_month'
    elif '90 days' in q or '3 months' in q:
        return 'last_90_days'
    elif 'year' in q or 'annual' in q:
        return 'current_year'
    return 'current_month'

def detect_intent(query: str) -> Dict[str, Any]:
    q = query.lower()
    district = extract_district(query)
    crime_type = extract_crime_type(query)
    weapon = extract_weapon(query)
    offender = extract_offender(query)
    gang_id = extract_gang(query)
    time_frame = extract_time_frame(query)

    # 1. Navigation / Graph Trigger
    if any(k in q for k in ['export report', 'download pdf', 'export pdf', 'export csv']):
        return {
            'category': 'Conversational',
            'intent': 'export_report',
            'district': district,
            'target': 'export'
        }
    if any(k in q for k in ['show graph', 'visualize', 'view chart']):
        return {
            'category': 'Conversational',
            'intent': 'show_graph',
            'district': district,
            'target': 'trends'
        }
    if any(k in q for k in ['open', 'navigate', 'go to', 'switch to', 'show page', 'view tab']):
        target = 'overview'
        if 'hotspot' in q or 'map' in q:
            target = 'geo'
        elif 'district' in q:
            target = 'district'
        elif 'trend' in q or 'monthly' in q or 'anomaly' in q:
            target = 'trends'
        elif 'network' in q or 'gang' in q:
            target = 'network'
        elif 'offender' in q or 'repeat' in q:
            target = 'offenders'
        elif 'socio' in q or 'economic' in q:
            target = 'socio'
        elif 'model' in q or 'predict' in q:
            target = 'score'
        elif 'case' in q or 'explorer' in q:
            target = 'cases'
        return {
            'category': 'Conversational',
            'intent': 'navigation',
            'target': target,
            'district': district
        }

    # 2. Predictive & Risk
    if any(k in q for k in ['area at risk', 'areas at risk', 'high risk', 'crime prediction', 'forecast', 'risk zone']):
        return {
            'category': 'Predictive',
            'intent': 'predictive_risk',
            'district': district or 'Bengaluru Urban',
            'crime_type': crime_type
        }
    if any(k in q for k in ['patrol', 'patrolling', 'pcr', 'deployment', 'suggest timing', 'shift timing']):
        return {
            'category': 'Predictive',
            'intent': 'patrol_suggestions',
            'district': district or 'Bengaluru Urban',
            'crime_type': crime_type
        }

    # 3. Investigation
    if any(k in q for k in ['repeat offender', 'repeat offenders', 'recidivism', 'habitual']):
        return {
            'category': 'Investigation',
            'intent': 'repeat_offenders',
            'district': district,
            'offender': offender
        }
    if any(k in q for k in ['similar case', 'similar cases', 'case pattern']):
        return {
            'category': 'Investigation',
            'intent': 'similar_cases',
            'district': district,
            'crime_type': crime_type
        }
    if any(k in q for k in ['gang', 'network', 'linked fir', 'linked firs', 'co-offender']):
        return {
            'category': 'Investigation',
            'intent': 'linked_firs',
            'district': district,
            'gang_id': gang_id or 'Gang-31'
        }
    if any(k in q for k in ['weapon', 'used weapon', 'firearm', 'knife']):
        return {
            'category': 'Investigation',
            'intent': 'weapon_used',
            'district': district,
            'weapon': weapon
        }
    if any(k in q for k in ['victim', 'victim profile']):
        return {
            'category': 'Investigation',
            'intent': 'victim_profile',
            'district': district
        }
    if any(k in q for k in ['case status', 'solved cases', 'solved only', 'closure rate']):
        return {
            'category': 'Investigation',
            'intent': 'case_status',
            'district': district,
            'crime_type': crime_type
        }

    # 4. Administrative
    if any(k in q for k in ['pending', 'unsolved', 'pending investigation', 'under investigation']):
        return {
            'category': 'Administrative',
            'intent': 'pending_investigations',
            'district': district,
            'crime_type': crime_type
        }
    if any(k in q for k in ['90 days', 'older than 90', 'aged cases', 'backlog']):
        return {
            'category': 'Administrative',
            'intent': 'cases_older_90_days',
            'district': district
        }
    if any(k in q for k in ['workload', 'officer workload', 'station load']):
        return {
            'category': 'Administrative',
            'intent': 'officer_workload',
            'district': district
        }

    # 5. Crime Analytics
    if any(k in q for k in ['highest crime', 'top crime', 'ranking', 'which district', 'most crime']):
        return {
            'category': 'Analytics',
            'intent': 'crime_ranking',
            'district': district,
            'crime_type': crime_type,
            'time_frame': time_frame
        }
    if any(k in q for k in ['hotspot', 'hotspots', 'density', 'cluster']):
        return {
            'category': 'Analytics',
            'intent': 'top_hotspots',
            'district': district or 'Bengaluru Urban',
            'crime_type': crime_type
        }
    if any(k in q for k in ['compare district', 'compare districts', 'comparison', 'vs']):
        return {
            'category': 'Analytics',
            'intent': 'compare_districts',
            'district': district or 'Bengaluru Urban'
        }
    if any(k in q for k in ['trend', 'monthly', 'growth', 'moving average']):
        return {
            'category': 'Analytics',
            'intent': 'crime_trend',
            'district': district,
            'crime_type': crime_type
        }
    if 'cyber' in q or 'cybercrime' in q:
        return {
            'category': 'Analytics',
            'intent': 'cybercrime_trends',
            'district': district
        }

    # Default: General Search
    return {
        'category': 'Analytics',
        'intent': 'general_search',
        'district': district,
        'crime_type': crime_type,
        'offender': offender,
        'time_frame': time_frame
    }
