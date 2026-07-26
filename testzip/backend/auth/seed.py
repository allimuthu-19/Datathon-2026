import sqlite3
from pathlib import Path
from typing import Optional
from backend.auth.security import hash_password

DB_PATH = Path(__file__).resolve().parent.parent / 'data' / 'sentinel_users.db'

def get_users_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_user_database():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with get_users_db() as conn:
        cursor = conn.cursor()
        
        # 1. Users Table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username VARCHAR(64) UNIQUE NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            full_name VARCHAR(128) NOT NULL,
            badge_number VARCHAR(32) UNIQUE NOT NULL,
            role VARCHAR(32) NOT NULL,
            district_name VARCHAR(64),
            station_name VARCHAR(128),
            range_name VARCHAR(64),
            is_active BOOLEAN DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        """)
        
        # 2. Roles Table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS roles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            role_key VARCHAR(32) UNIQUE NOT NULL,
            name VARCHAR(64) NOT NULL,
            permissions TEXT NOT NULL
        );
        """)
        
        # 3. Investigation Assignments Table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS investigation_assignments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            officer_id INTEGER NOT NULL,
            case_id VARCHAR(32) NOT NULL,
            assigned_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status VARCHAR(32) DEFAULT 'active'
        );
        """)
        
        # Seed Roles
        roles_data = [
            ("state_admin", "State Admin (DGP)", "all"),
            ("range_officer", "Range Officer (IGP)", "overview,geo,district,trends,network,offenders,copilot"),
            ("district_sp", "District SP", "overview,geo,district,trends,cases,score,copilot"),
            ("station_officer", "Police Station Officer", "geo,cases,score,copilot"),
            ("investigator", "Investigation Officer", "cases,network,score,copilot")
        ]
        for r_key, r_name, r_perms in roles_data:
            cursor.execute("INSERT OR IGNORE INTO roles (role_key, name, permissions) VALUES (?, ?, ?)", (r_key, r_name, r_perms))
            
        # Seed Demo Users
        demo_users = [
            ("admin", hash_password("admin123"), "DGP Alok Kumar, IPS", "KSP-001", "state_admin", None, None, None),
            ("western_range", hash_password("range123"), "IGP N. Satheesh Kumar, IPS", "KSP-014", "range_officer", None, None, "Western Range"),
            ("mysuru_sp", hash_password("sp123"), "SP Seema Latkar, IPS", "KSP-088", "district_sp", "Mysuru", None, None),
            ("blr_sp", hash_password("sp123"), "SP B. Dayananda, IPS", "KSP-042", "district_sp", "Bengaluru Urban", None, None),
            ("nazarbad_ps", hash_password("ps123"), "Inspector R. Manjunath", "KSP-512", "station_officer", "Mysuru", "Nazarbad PS", None),
            ("hebbal_ps", hash_password("ps123"), "Inspector K. Suresh", "KSP-619", "station_officer", "Bengaluru Urban", "Hebbal PS", None),
            ("investigator1", hash_password("io123"), "Sub-Inspector Anita Roy", "KSP-882", "investigator", "Mysuru", None, None)
        ]
        
        for username, pass_hash, full_name, badge, role, dist, station, rng in demo_users:
            cursor.execute("""
            INSERT OR IGNORE INTO users (username, password_hash, full_name, badge_number, role, district_name, station_name, range_name)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """, (username, pass_hash, full_name, badge, role, dist, station, rng))
            
        # Seed Investigation Assignments for investigator1 (ID = 7)
        cursor.execute("SELECT id FROM users WHERE username = 'investigator1'")
        row = cursor.fetchone()
        if row:
            inv_id = row['id']
            assigned_cases = ["KSP-2026-0981", "KSP-2026-0982", "KSP-2026-0983", "KSP-2026-0984", "KSP-2026-0985"]
            for cid in assigned_cases:
                cursor.execute("INSERT OR IGNORE INTO investigation_assignments (officer_id, case_id) VALUES (?, ?)", (inv_id, cid))
                
        conn.commit()

# Run database seeder on import
init_user_database()

def get_user_by_username(username: str) -> Optional[dict]:
    with get_users_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM users WHERE username = ?", (username,))
        row = cursor.fetchone()
        return dict(row) if row else None

def get_user_by_id(user_id: int) -> Optional[dict]:
    with get_users_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
        row = cursor.fetchone()
        return dict(row) if row else None

def get_user_assignments(user_id: int) -> list:
    with get_users_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT case_id FROM investigation_assignments WHERE officer_id = ?", (user_id,))
        return [r['case_id'] for r in cursor.fetchall()]
