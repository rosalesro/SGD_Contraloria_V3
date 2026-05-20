from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.infrastructure.config.settings import settings
from app.infrastructure.database.session import SessionLocal
from app.presentation.api.routes import auth_router, catalog_router, document_router

app = FastAPI(
    title=settings.app_name,
    description="API backend del Sistema de Gestión Documental para la gestión, emisión, seguimiento y control de documentos administrativos.",
    version="0.1.0",
    debug=settings.app_debug,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(catalog_router)
app.include_router(document_router)


@app.get("/")
def root():
    return {
        "message": f"Backend del {settings.app_name} funcionando correctamente.",
        "version": "0.1.0",
        "environment": settings.app_env,
    }


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": f"{settings.app_name} API",
        "environment": settings.app_env,
    }


@app.get("/health/database")
def database_health_check():
    try:
        with SessionLocal() as db:
            db.execute(text("SELECT 1"))

        return {
            "status": "ok",
            "database": "connected",
            "database_name": settings.database_name,
        }

    except SQLAlchemyError as error:
        return {
            "status": "error",
            "database": "disconnected",
            "detail": str(error),
        }
        