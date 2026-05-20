from sqlalchemy.orm import Session

from app.infrastructure.database.models.controlled_entity_model import ControlledEntityModel
from app.infrastructure.database.models.document_status_model import DocumentStatusModel
from app.infrastructure.database.models.document_type_model import DocumentTypeModel
from app.infrastructure.database.models.organizational_unit_model import OrganizationalUnitModel
from app.infrastructure.database.models.priority_model import PriorityModel
from app.infrastructure.database.models.recipient_model import RecipientModel
from app.infrastructure.database.models.subject_type_model import SubjectTypeModel


class CatalogRepository:
    """
    Repository responsible for reading catalog data from PostgreSQL.
    """

    def __init__(self, db: Session):
        self.db = db

    def get_document_types(self) -> list[DocumentTypeModel]:
        return (
            self.db.query(DocumentTypeModel)
            .filter(DocumentTypeModel.is_active.is_(True))
            .order_by(DocumentTypeModel.name.asc())
            .all()
        )

    def get_document_statuses(self) -> list[DocumentStatusModel]:
        return (
            self.db.query(DocumentStatusModel)
            .filter(DocumentStatusModel.is_active.is_(True))
            .order_by(DocumentStatusModel.id.asc())
            .all()
        )

    def get_priorities(self) -> list[PriorityModel]:
        return (
            self.db.query(PriorityModel)
            .filter(PriorityModel.is_active.is_(True))
            .order_by(PriorityModel.level.asc())
            .all()
        )

    def get_subject_types(self) -> list[SubjectTypeModel]:
        return (
            self.db.query(SubjectTypeModel)
            .filter(SubjectTypeModel.is_active.is_(True))
            .order_by(SubjectTypeModel.code.asc())
            .all()
        )

    def get_controlled_entities(self) -> list[ControlledEntityModel]:
        return (
            self.db.query(ControlledEntityModel)
            .filter(ControlledEntityModel.is_active.is_(True))
            .order_by(ControlledEntityModel.name.asc())
            .all()
        )

    def get_recipients(self) -> list[RecipientModel]:
        return (
            self.db.query(RecipientModel)
            .filter(RecipientModel.is_active.is_(True))
            .order_by(RecipientModel.name.asc())
            .all()
        )

    def get_organizational_units(self) -> list[OrganizationalUnitModel]:
        return (
            self.db.query(OrganizationalUnitModel)
            .filter(OrganizationalUnitModel.is_active.is_(True))
            .order_by(OrganizationalUnitModel.name.asc())
            .all()
        )