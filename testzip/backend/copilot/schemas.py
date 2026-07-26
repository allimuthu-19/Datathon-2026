from typing import List, Optional, Any, Dict
from pydantic import BaseModel, Field

class KeyStatistics(BaseModel):
    total_cases: Optional[int] = Field(None, description="Total cases count")
    increase_percentage: Optional[float] = Field(None, description="Percentage change vs prior period")
    most_common_crime: Optional[str] = Field(None, description="Top crime type")
    district: Optional[str] = Field(None, description="District name")
    solved_rate_percentage: Optional[float] = Field(None, description="Percentage of solved cases")
    confidence_score: int = Field(95, description="Confidence percentage")

class EvidenceCase(BaseModel):
    case_id: str
    fir_number: str
    district: str
    police_station: str
    crime_type: str
    date: str
    status: Optional[str] = "Under Investigation"

class SupportingEvidence(BaseModel):
    date_range: Optional[str] = "Last 30 Days"
    total_evidence_count: int = 0
    cases: List[EvidenceCase] = []

class QuickAction(BaseModel):
    label: str
    action_id: str
    target: Optional[str] = None
    district: Optional[str] = None
    format: Optional[str] = None

class CopilotResponse(BaseModel):
    answer: str = Field(..., description="Direct executive answer to the officer's question FIRST")
    statistics: KeyStatistics = Field(..., description="Scannable KPI cards")
    insight: str = Field(..., description="Short strategic AI summary paragraph")
    evidence: SupportingEvidence = Field(..., description="Supporting case records & FIR ledger")
    recommendations: List[str] = Field([], description="Tactical police action items")
    actions: List[QuickAction] = Field([], description="Interactive navigation buttons")
    intent: Optional[str] = None
    district: Optional[str] = None
    target: Optional[str] = None
