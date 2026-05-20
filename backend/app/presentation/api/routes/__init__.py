from app.presentation.api.routes.auth_routes import router as auth_router
from app.presentation.api.routes.catalog_routes import router as catalog_router
from app.presentation.api.routes.document_routes import router as document_router

__all__ = [
    "auth_router",
    "catalog_router",
    "document_router",
]
