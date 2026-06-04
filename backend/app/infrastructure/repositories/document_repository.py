from datetime import date

from sqlalchemy import extract
from sqlalchemy.orm import Session, joinedload

from app.infrastructure.database.models.document_file_model import DocumentFileModel
from app.infrastructure.database.models.document_model import DocumentModel
from app.infrastructure.database.models.document_movement_model import DocumentMovementModel
from app.infrastructure.database.models.document_signature_model import DocumentSignatureModel
from app.infrastructure.database.models.document_type_model import DocumentTypeModel


class DocumentRepository:
    """
    Repository responsible for document persistence operations.

    This repository works with SQLAlchemy models and PostgreSQL.
    It belongs to the infrastructure layer.
    """

    def __init__(self, db: Session):
        self.db = db

    def create_document(self, document: DocumentModel) -> DocumentModel:
        self.db.add(document)
        self.db.commit()
        self.db.refresh(document)

        return document

    def update_document(self, document: DocumentModel) -> DocumentModel:
        self.db.commit()
        self.db.refresh(document)
        return document

    def create_document_file(self, document_file: DocumentFileModel) -> DocumentFileModel:
        self.db.add(document_file)
        self.db.commit()
        self.db.refresh(document_file)

        return document_file

    def get_document_by_id(self, document_id: int) -> DocumentModel | None:
        return (
            self.db.query(DocumentModel)
            .options(
                joinedload(DocumentModel.tipo_documento),
                joinedload(DocumentModel.destinatario),
                joinedload(DocumentModel.usuario_emisor),
                joinedload(DocumentModel.entidad_sujeta_control),
                joinedload(DocumentModel.tipo_asunto),
                joinedload(DocumentModel.responsable_unidad),
                joinedload(DocumentModel.responsable_expediente),
                joinedload(DocumentModel.estado),
                joinedload(DocumentModel.prioridad),
            )
            .filter(DocumentModel.id == document_id)
            .first()
        )

    def get_document_type_by_id(self, document_type_id: int) -> DocumentTypeModel | None:
        return (
            self.db.query(DocumentTypeModel)
            .filter(DocumentTypeModel.id == document_type_id)
            .first()
        )

    def get_last_expediente_by_year(self, year: int) -> str | None:
        prefix = f"EXP-%-{year}"
        last_doc = (
            self.db.query(DocumentModel)
            .filter(DocumentModel.numero_expediente.like(prefix))
            .order_by(DocumentModel.numero_expediente.desc())
            .first()
        )
        return last_doc.numero_expediente if last_doc else None

    def count_documents_by_type_and_year(
        self,
        document_type_id: int,
        year: int,
    ) -> int:
        return (
            self.db.query(DocumentModel)
            .filter(DocumentModel.tipo_documento_id == document_type_id)
            .filter(extract("year", DocumentModel.fecha_emision) == year)
            .count()
        )

    def list_documents(
        self,
        numero_emision: str | None = None,
        numero_documento: str | None = None,
        numero_expediente: str | None = None,
        asunto: str | None = None,
        estado_id: int | None = None,
        prioridad_id: int | None = None,
        tipo_documento_id: int | None = None,
        destinatario_id: int | None = None,
        entidad_sujeta_control_id: int | None = None,
        tipo_asunto_id: int | None = None,
        referencia_origen: str | None = None,
        fecha_desde: date | None = None,
        fecha_hasta: date | None = None,
    ) -> list[DocumentModel]:
        query = (
            self.db.query(DocumentModel)
            .options(
                joinedload(DocumentModel.tipo_documento),
                joinedload(DocumentModel.destinatario),
                joinedload(DocumentModel.usuario_emisor),
                joinedload(DocumentModel.entidad_sujeta_control),
                joinedload(DocumentModel.tipo_asunto),
                joinedload(DocumentModel.responsable_unidad),
                joinedload(DocumentModel.responsable_expediente),
                joinedload(DocumentModel.estado),
                joinedload(DocumentModel.prioridad),
            )
        )

        if numero_emision:
            query = query.filter(DocumentModel.numero_emision.ilike(f"%{numero_emision}%"))

        if numero_documento:
            query = query.filter(DocumentModel.numero_documento.ilike(f"%{numero_documento}%"))

        if numero_expediente:
            query = query.filter(DocumentModel.numero_expediente.ilike(f"%{numero_expediente}%"))

        if asunto:
            query = query.filter(DocumentModel.asunto.ilike(f"%{asunto}%"))

        if estado_id is not None:
            query = query.filter(DocumentModel.estado_id == estado_id)

        if prioridad_id is not None:
            query = query.filter(DocumentModel.prioridad_id == prioridad_id)

        if tipo_documento_id is not None:
            query = query.filter(DocumentModel.tipo_documento_id == tipo_documento_id)

        if destinatario_id is not None:
            query = query.filter(DocumentModel.destinatario_id == destinatario_id)

        if entidad_sujeta_control_id is not None:
            query = query.filter(
                DocumentModel.entidad_sujeta_control_id == entidad_sujeta_control_id
            )

        if tipo_asunto_id is not None:
            query = query.filter(DocumentModel.tipo_asunto_id == tipo_asunto_id)

        if referencia_origen:
            query = query.filter(DocumentModel.referencia_origen.ilike(f"%{referencia_origen}%"))

        if fecha_desde is not None:
            query = query.filter(DocumentModel.fecha_emision >= fecha_desde)

        if fecha_hasta is not None:
            query = query.filter(DocumentModel.fecha_emision <= fecha_hasta)

        return query.order_by(DocumentModel.fecha_creacion.desc()).all()

    def get_document_file_by_id(self, document_file_id: int) -> DocumentFileModel | None:
        return (
            self.db.query(DocumentFileModel)
            .filter(DocumentFileModel.id == document_file_id)
            .first()
        )

    def list_files_by_document_id(self, document_id: int) -> list[DocumentFileModel]:
        return (
            self.db.query(DocumentFileModel)
            .filter(DocumentFileModel.document_id == document_id)
            .filter(DocumentFileModel.activo.is_(True))
            .order_by(DocumentFileModel.fecha_carga.desc())
            .all()
        )

    def get_main_file_by_document_id(self, document_id: int) -> DocumentFileModel | None:
        return (
            self.db.query(DocumentFileModel)
            .filter(DocumentFileModel.document_id == document_id)
            .filter(DocumentFileModel.es_principal.is_(True))
            .filter(DocumentFileModel.activo.is_(True))
            .first()
        )

    def list_annexes_by_document_id(self, document_id: int) -> list[DocumentFileModel]:
        return (
            self.db.query(DocumentFileModel)
            .filter(DocumentFileModel.document_id == document_id)
            .filter(DocumentFileModel.es_principal.is_(False))
            .filter(DocumentFileModel.activo.is_(True))
            .order_by(DocumentFileModel.fecha_carga.desc())
            .all()
        )

    def create_document_movement(
        self,
        movement: DocumentMovementModel,
    ) -> DocumentMovementModel:
        self.db.add(movement)
        self.db.commit()
        self.db.refresh(movement)

        return movement

    def list_movements_by_document_id(
        self,
        document_id: int,
    ) -> list[DocumentMovementModel]:
        return (
            self.db.query(DocumentMovementModel)
            .options(
                joinedload(DocumentMovementModel.usuario),
                joinedload(DocumentMovementModel.estado_anterior),
                joinedload(DocumentMovementModel.estado_nuevo),
            )
            .filter(DocumentMovementModel.document_id == document_id)
            .order_by(DocumentMovementModel.fecha_movimiento.desc())
            .all()
        )

    def create_document_signature(
        self,
        signature: DocumentSignatureModel,
    ) -> DocumentSignatureModel:
        self.db.add(signature)
        self.db.commit()
        self.db.refresh(signature)

        return signature

    def list_signatures_by_document_id(
        self,
        document_id: int,
    ) -> list[DocumentSignatureModel]:
        return (
            self.db.query(DocumentSignatureModel)
            .options(
                joinedload(DocumentSignatureModel.usuario_firmante),
            )
            .filter(DocumentSignatureModel.document_id == document_id)
            .filter(DocumentSignatureModel.activo.is_(True))
            .order_by(DocumentSignatureModel.fecha_firma.desc())
            .all()
        )