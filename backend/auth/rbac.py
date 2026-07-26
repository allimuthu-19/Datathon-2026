from fastapi import Request, HTTPException, Depends, status
from typing import Optional, List
from backend.auth.security import decode_access_token
from backend.auth.seed import get_user_by_id

async def get_current_user_optional(request: Request) -> Optional[dict]:
    """Extracts user profile from Authorization header or Query params."""
    auth_header = request.headers.get("Authorization")
    token = None
    
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split(" ")[1]
    elif "token" in request.query_params:
        token = request.query_params.get("token")
        
    if not token:
        return None
        
    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        return None
        
    user_id = payload.get("sub")
    user = get_user_by_id(user_id)
    return user

async def get_current_user(request: Request) -> dict:
    """FastAPI Dependency: Requires valid JWT user session."""
    user = await get_current_user_optional(request)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please log in with your Karnataka Police credentials.",
            headers={"WWW-Authenticate": "Bearer"}
        )
    if not user.get("is_active"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Officer account is suspended. Contact DGP Command Center."
        )
    return user

def require_role(allowed_roles: List[str]):
    """FastAPI Dependency Factory: Enforces role-based endpoint access."""
    async def role_checker(user: dict = Depends(get_current_user)):
        role = user.get("role")
        if role not in allowed_roles and "state_admin" not in allowed_roles and role != "state_admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access Denied. Role '{role}' is not authorized to access this resource."
            )
        return user
    return role_checker
