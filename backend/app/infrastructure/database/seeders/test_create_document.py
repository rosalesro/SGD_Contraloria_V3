from datetime import date

from app.application.services.correlative_service import CorrelativeService
from app.application.use_cases.documents.create_document import (
    CreateDocumentInput,
    CreateDocumentUseCase,
)
from app.infrastructure.database.models.controlled_entity_model import ControlledEntityModel
from app.infrastructure.database.models.document_status_model import DocumentStatusModel
from app.infrastructure.database.models.document_type_model import DocumentTypeModel
from app.infrastructure.database.models.organizational_unit_model import OrganizationalUnitModel
from app.infrastructure.database.models.priority_model import PriorityModel
from app.infrastructure.database.models.recipient_model import RecipientModel
from app.infrastructure.database.models.subject_type_model import SubjectTypeModel
from app.infrastructure.database.models.user_model import UserModel
from app.infrastructure.database.session import SessionLocal
from app.infrastructure.repositories.document_repository import DocumentRepository
from app.infrastructure.storage.local_file_storage_service import LocalFileStorageService


def get_first_or_fail(db, model, label: str):
    record = db.query(model).first()

    if record is None:
        raise ValueError(f"No existe ningún registro en la tabla requerida: {label}")

    return record


def test_create_document() -> None:
    db = SessionLocal()

    try:
        document_type = get_first_or_fail(db, DocumentTypeModel, "document_types")
        recipient = get_first_or_fail(db, RecipientModel, "recipients")
        issuing_user = get_first_or_fail(db, UserModel, "users")
        controlled_entity = get_first_or_fail(db, ControlledEntityModel, "controlled_entities")
        subject_type = get_first_or_fail(db, SubjectTypeModel, "subject_types")
        organizational_unit = get_first_or_fail(db, OrganizationalUnitModel, "organizational_units")
        status = get_first_or_fail(db, DocumentStatusModel, "document_statuses")
        priority = get_first_or_fail(db, PriorityModel, "priorities")

        document_repository = DocumentRepository(db)
        storage_service = LocalFileStorageService()
        correlative_service = CorrelativeService(document_repository)

        create_document_use_case = CreateDocumentUseCase(
            document_repository=document_repository,
            storage_service=storage_service,
            correlative_service=correlative_service,
        )

        document_input = CreateDocumentInput(
            fecha_emision=date.today(),
            tipo_documento_id=document_type.id,
            numero_expediente="EXP-PRUEBA-001",
            referencia_origen="REF-PRUEBA-001",
            asunto="Documento de prueba generado desde caso de uso académico.",
            destinatario_id=recipient.id,
            usuario_emisor_id=issuing_user.id,
            entidad_sujeta_control_id=controlled_entity.id,
            tipo_asunto_id=subject_type.id,
            responsable_unidad_id=organizational_unit.id,
            responsable_expediente_id=issuing_user.id,
            estado_id=status.id,
            prioridad_id=priority.id,
            nombre_archivo_original="documento_prueba.pdf",
            contenido_archivo=b"Contenido de prueba para registrar un documento administrativo en el SGD.",
        )

        created_document = create_document_use_case.execute(document_input)

        print("Documento creado correctamente.")
        print(f"ID documento: {created_document.document_id}")
        print(f"Código correlativo: {created_document.codigo_correlativo}")
        print(f"Número emisión: {created_document.numero_emision}")
        print(f"Número documento: {created_document.numero_documento}")
        print(f"Número expediente: {created_document.numero_expediente}")
        print(f"Asunto: {created_document.asunto}")
        print(f"ID archivo: {created_document.archivo_id}")
        print(f"Nombre original: {created_document.nombre_original}")
        print(f"Nombre generado: {created_document.nombre_generado}")
        print(f"Hash SHA-256: {created_document.hash_sha256}")

    except Exception as error:
        db.rollback()
        print("Error creando documento de prueba.")
        print(f"Detalle: {error}")
        raise

    finally:
        db.close()


if __name__ == "__main__":
    test_create_document()