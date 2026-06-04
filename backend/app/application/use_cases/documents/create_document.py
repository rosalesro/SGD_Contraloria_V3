from dataclasses import dataclass
from datetime import date

from app.application.services.correlative_service import CorrelativeService
from app.infrastructure.database.models.document_file_model import DocumentFileModel
from app.infrastructure.database.models.document_model import DocumentModel
from app.infrastructure.repositories.document_repository import DocumentRepository
from app.infrastructure.storage.local_file_storage_service import (
    LocalFileStorageService,
)


@dataclass
class CreateDocumentInput:
    fecha_emision: date
    tipo_documento_id: int
    referencia_origen: str | None
    asunto: str | None
    destinatario_id: int | None
    usuario_emisor_id: int
    entidad_sujeta_control_id: int | None
    tipo_asunto_id: int | None
    responsable_unidad_id: int | None
    responsable_expediente_id: int
    estado_id: int
    prioridad_id: int
    nombre_archivo_original: str | None
    contenido_archivo: bytes | None


@dataclass
class CreateDocumentOutput:
    document_id: int
    codigo_correlativo: str
    numero_emision: str
    numero_documento: str
    numero_expediente: str
    asunto: str | None
    archivo_id: int | None
    nombre_original: str | None
    nombre_generado: str | None
    hash_sha256: str | None


class CreateDocumentUseCase:
    """
    Use case responsible for creating an administrative document
    and storing its main file.

    This use case coordinates:
    - correlative code generation
    - document registration
    - physical file storage
    - document file metadata registration
    """

    def __init__(
        self,
        document_repository: DocumentRepository,
        storage_service: LocalFileStorageService,
        correlative_service: CorrelativeService,
    ):
        self.document_repository = document_repository
        self.storage_service = storage_service
        self.correlative_service = correlative_service

    def execute(self, document_input: CreateDocumentInput) -> CreateDocumentOutput:
        codigo_correlativo = self.correlative_service.generate(
            document_type_id=document_input.tipo_documento_id,
            emission_date=document_input.fecha_emision,
        )

        numero_emision = self._generate_emission_number(codigo_correlativo)
        numero_documento = self._generate_document_number(codigo_correlativo)
        numero_expediente = self._generate_expediente_number(document_input.fecha_emision.year)

        document = DocumentModel(
            codigo_correlativo=codigo_correlativo,
            numero_emision=numero_emision,
            numero_documento=numero_documento,
            numero_expediente=numero_expediente,
            referencia_origen=document_input.referencia_origen,
            fecha_emision=document_input.fecha_emision,
            tipo_documento_id=document_input.tipo_documento_id,
            asunto=document_input.asunto,
            destinatario_id=document_input.destinatario_id,
            usuario_emisor_id=document_input.usuario_emisor_id,
            entidad_sujeta_control_id=document_input.entidad_sujeta_control_id,
            tipo_asunto_id=document_input.tipo_asunto_id,
            responsable_unidad_id=document_input.responsable_unidad_id,
            responsable_expediente_id=document_input.responsable_expediente_id,
            estado_id=document_input.estado_id,
            prioridad_id=document_input.prioridad_id,
        )

        created_document = self.document_repository.create_document(document)

        created_file = None
        if document_input.nombre_archivo_original and document_input.contenido_archivo:
            stored_file = self.storage_service.store_document_file(
                original_filename=document_input.nombre_archivo_original,
                file_content=document_input.contenido_archivo,
            )

            document_file = DocumentFileModel(
                document_id=created_document.id,
                uuid_archivo=stored_file.uuid_archivo,
                nombre_original=stored_file.nombre_original,
                nombre_generado=stored_file.nombre_generado,
                extension=stored_file.extension,
                ruta_almacenamiento=stored_file.ruta_almacenamiento,
                hash_sha256=stored_file.hash_sha256,
                tamano_bytes=stored_file.tamano_bytes,
                usuario_carga_id=document_input.usuario_emisor_id,
                es_principal=True,
                activo=True,
                observacion="Archivo principal del documento administrativo.",
            )

            created_file = self.document_repository.create_document_file(document_file)

        return CreateDocumentOutput(
            document_id=created_document.id,
            codigo_correlativo=created_document.codigo_correlativo,
            numero_emision=created_document.numero_emision,
            numero_documento=created_document.numero_documento,
            numero_expediente=created_document.numero_expediente,
            asunto=created_document.asunto,
            archivo_id=created_file.id if created_file else None,
            nombre_original=created_file.nombre_original if created_file else None,
            nombre_generado=created_file.nombre_generado if created_file else None,
            hash_sha256=created_file.hash_sha256 if created_file else None,
        )

    def _generate_emission_number(self, codigo_correlativo: str) -> str:
        return f"EMI-{codigo_correlativo}"

    def _generate_document_number(self, codigo_correlativo: str) -> str:
        return f"DOC-{codigo_correlativo}"

    def _generate_expediente_number(self, year: int) -> str:
        last_expediente = self.document_repository.get_last_expediente_by_year(year)
        if not last_expediente:
            return f"EXP-0001-{year}"
        
        try:
            parts = last_expediente.split('-')
            if len(parts) == 3:
                num = int(parts[1])
                return f"EXP-{num + 1:04d}-{year}"
        except ValueError:
            pass
            
        return f"EXP-0001-{year}"