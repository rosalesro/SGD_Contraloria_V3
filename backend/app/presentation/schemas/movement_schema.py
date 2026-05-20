from datetime import datetime

from pydantic import BaseModel, Field


class CreateMovementRequest(BaseModel):
    accion: str = Field(
        ...,
        min_length=3,
        max_length=100,
        examples=["Documento derivado"],
    )
    estado_anterior_id: int | None = None
    estado_nuevo_id: int | None = None
    observacion: str | None = Field(
        default=None,
        max_length=500,
        examples=["Documento derivado para revisión del área correspondiente."],
    )


class DocumentMovementResponse(BaseModel):
    id: int
    document_id: int
    usuario: str
    accion: str
    estado_anterior: str | None
    estado_nuevo: str | None
    observacion: str | None
    fecha_movimiento: datetime