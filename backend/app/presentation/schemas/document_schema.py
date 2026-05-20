from datetime import date, datetime

from pydantic import BaseModel


class CreateDocumentResponse(BaseModel):
    document_id: int
    codigo_correlativo: str
    numero_emision: str
    numero_documento: str
    numero_expediente: str
    asunto: str
    archivo_id: int
    nombre_original: str
    nombre_generado: str
    hash_sha256: str


class DocumentFileResponse(BaseModel):
    id: int
    nombre_original: str
    nombre_generado: str
    extension: str
    hash_sha256: str
    tamano_bytes: int
    es_principal: bool
    fecha_carga: datetime


class DocumentListResponse(BaseModel):
    id: int
    codigo_correlativo: str
    numero_emision: str
    numero_documento: str
    numero_expediente: str
    referencia_origen: str | None
    fecha_emision: date
    tipo_documento: str
    asunto: str
    destinatario: str
    emitido_por: str
    entidad_sujeta_control: str
    tipo_asunto: str
    responsable_unidad: str
    responsable_expediente: str
    estado: str
    prioridad: str
    fecha_creacion: datetime


class DocumentDetailResponse(BaseModel):
    id: int
    codigo_correlativo: str
    numero_emision: str
    numero_documento: str
    numero_expediente: str
    referencia_origen: str | None
    fecha_emision: date
    tipo_documento: str
    asunto: str
    destinatario: str
    emitido_por: str
    entidad_sujeta_control: str
    tipo_asunto: str
    responsable_unidad: str
    responsable_expediente: str
    estado: str
    prioridad: str
    fecha_creacion: datetime
    fecha_actualizacion: datetime
    archivo_principal: DocumentFileResponse | None = None
    anexos: list[DocumentFileResponse] = []

