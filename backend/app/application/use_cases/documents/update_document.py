from dataclasses import dataclass
from typing import Optional

from app.infrastructure.database.models.document_model import DocumentModel
from app.infrastructure.database.models.document_file_model import DocumentFileModel
from app.infrastructure.repositories.document_repository import DocumentRepository
from app.infrastructure.storage.local_file_storage_service import LocalFileStorageService


@dataclass
class UpdateDocumentInput:
    document_id: int
    referencia_origen: Optional[str] = None
    asunto: Optional[str] = None
    destinatario_id: Optional[int] = None
    entidad_sujeta_control_id: Optional[int] = None
    tipo_asunto_id: Optional[int] = None
    responsable_unidad_id: Optional[int] = None
    estado_id: Optional[int] = None
    prioridad_id: Optional[int] = None
    nombre_archivo_original: Optional[str] = None
    contenido_archivo: Optional[bytes] = None
    usuario_emisor_id: int = 0


class UpdateDocumentUseCase:
    def __init__(
        self,
        document_repository: DocumentRepository,
        storage_service: LocalFileStorageService,
    ):
        self.document_repository = document_repository
        self.storage_service = storage_service

    def execute(self, document_input: UpdateDocumentInput) -> DocumentModel:
        # Get existing document
        document = self.document_repository.get_document_by_id(document_input.document_id)
        if not document:
            raise ValueError("Document not found")

        # Update fields if provided
        if document_input.referencia_origen is not None:
            document.referencia_origen = document_input.referencia_origen
        if document_input.asunto is not None:
            document.asunto = document_input.asunto
        if document_input.destinatario_id is not None:
            document.destinatario_id = document_input.destinatario_id
        if document_input.entidad_sujeta_control_id is not None:
            document.entidad_sujeta_control_id = document_input.entidad_sujeta_control_id
        if document_input.tipo_asunto_id is not None:
            document.tipo_asunto_id = document_input.tipo_asunto_id
        if document_input.responsable_unidad_id is not None:
            document.responsable_unidad_id = document_input.responsable_unidad_id
        if document_input.prioridad_id is not None:
            document.prioridad_id = document_input.prioridad_id

        # Determine target state
        target_estado_id = document_input.estado_id if document_input.estado_id is not None else document.estado_id
        
        # Validation for states other than 'En Proyecto' (id 1 usually, but let's check name in route, or just assume if it's not En Proyecto it needs full validation)
        # We'll assume the route passes the target state ID.
        # But wait, we need to know the state name. We'll leave the strict validation for the route where we can query DocumentStatusModel easily, or do it here if we pass the state name.
        # Let's do simple validation: if target_estado_id != current En Proyecto ID (we can check by querying if we had session, but repository doesn't have get_status).
        # Actually, let's just update the state. The route will handle the validation logic.
        if document_input.estado_id is not None:
            document.estado_id = document_input.estado_id

        # Save document
        updated_document = self.document_repository.update_document(document)

        # Handle file upload if provided
        if document_input.nombre_archivo_original and document_input.contenido_archivo:
            stored_file = self.storage_service.store_document_file(
                original_filename=document_input.nombre_archivo_original,
                file_content=document_input.contenido_archivo,
            )

            document_file = DocumentFileModel(
                document_id=updated_document.id,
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
                observacion="Archivo principal subido durante la edición.",
            )

            self.document_repository.create_document_file(document_file)

        return updated_document
