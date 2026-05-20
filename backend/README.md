# Backend - Sistema de Gestión Documental

## 1. Descripción

Este directorio contiene el backend del Sistema de Gestión Documental. El backend será desarrollado con Python 3.10+ y FastAPI, respetando la Arquitectura de Cebolla y el Patrón Repositorio.

El backend será responsable de gestionar la autenticación, documentos, archivos, anexos, seguimiento, firma lógica, catálogos y comunicación con la base de datos PostgreSQL.

---

## 2. Tecnologías principales

- Python 3.10+
- FastAPI
- PostgreSQL
- SQLAlchemy
- Alembic
- Pydantic
- JWT
- Passlib
- Hash SHA-256
- Uvicorn

---

## 3. Arquitectura

El backend utiliza Arquitectura de Cebolla, dividiendo el sistema en las siguientes capas:

```text
app/
├── domain/
├── application/
├── infrastructure/
└── presentation/