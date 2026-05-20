from datetime import datetime

from pydantic import BaseModel, Field


class CreateSignatureRequest(BaseModel):
    estado_firma: str = Field(
        default="Firmado",
        min_length=3,
        max_length=50,
        examples=["Firmado"],
    )
    observacion: str | None = Field(
        default=None,
        max_length=500,
        examples=["Documento firmado lógicamente para fines académicos."],
    )


class DocumentSignatureResponse(BaseModel):
    id: int
    document_id: int
    usuario_firmante: str
    estado_firma: str
    observacion: str | None
    fecha_firma: datetime
    activo: bool