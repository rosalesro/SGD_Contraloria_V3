from sqlalchemy.orm import Session

from app.infrastructure.database.models.controlled_entity_model import ControlledEntityModel
from app.infrastructure.database.models.document_status_model import DocumentStatusModel
from app.infrastructure.database.models.document_type_model import DocumentTypeModel
from app.infrastructure.database.models.organizational_unit_model import OrganizationalUnitModel
from app.infrastructure.database.models.priority_model import PriorityModel
from app.infrastructure.database.models.recipient_model import RecipientModel
from app.infrastructure.database.models.subject_type_model import SubjectTypeModel
from app.infrastructure.database.session import SessionLocal


DOCUMENT_TYPES = [
    {
        "name": "Informe",
        "prefix": "INF",
        "description": "Documento administrativo utilizado para comunicar resultados, análisis o evaluaciones.",
    },
    {
        "name": "Oficio",
        "prefix": "OF",
        "description": "Documento formal utilizado para comunicaciones institucionales.",
    },
    {
        "name": "Memorando",
        "prefix": "MEM",
        "description": "Documento interno utilizado para comunicaciones breves entre áreas.",
    },
    {
        "name": "Carta",
        "prefix": "CAR",
        "description": "Documento utilizado para comunicaciones formales dirigidas a personas o entidades.",
    },
    {
        "name": "Resolución",
        "prefix": "RES",
        "description": "Documento administrativo que expresa una decisión formal.",
    },
]


DOCUMENT_STATUSES = [
    {
        "name": "En Proyecto",
        "description": "Documento en proceso de elaboración.",
    },
    {
        "name": "Registrado",
        "description": "Documento registrado en el sistema.",
    },
    {
        "name": "Emitido",
        "description": "Documento emitido administrativamente.",
    },
    {
        "name": "En revisión",
        "description": "Documento pendiente de revisión.",
    },
    {
        "name": "Observado",
        "description": "Documento con observaciones pendientes de corrección.",
    },
    {
        "name": "Corregido",
        "description": "Documento corregido después de observaciones.",
    },
    {
        "name": "Firmado",
        "description": "Documento firmado lógicamente en el sistema.",
    },
    {
        "name": "Derivado",
        "description": "Documento derivado a otra unidad o destinatario.",
    },
    {
        "name": "Archivado",
        "description": "Documento finalizado y archivado.",
    },
]


PRIORITIES = [
    {
        "name": "Baja",
        "description": "Atención no urgente.",
        "level": 1,
    },
    {
        "name": "Normal",
        "description": "Atención regular.",
        "level": 2,
    },
    {
        "name": "Alta",
        "description": "Atención importante.",
        "level": 3,
    },
    {
        "name": "Urgente",
        "description": "Atención prioritaria e inmediata.",
        "level": 4,
    },
]


SUBJECT_TYPES = [
    {
        "code": "TA-001",
        "name": "Auditoría administrativa",
        "description": "Asuntos relacionados con procesos de auditoría administrativa.",
    },
    {
        "code": "TA-002",
        "name": "Control interno",
        "description": "Asuntos relacionados con evaluación y control interno.",
    },
    {
        "code": "TA-003",
        "name": "Solicitud de información",
        "description": "Asuntos relacionados con solicitudes documentales o de información.",
    },
    {
        "code": "TA-004",
        "name": "Evaluación documental",
        "description": "Asuntos relacionados con revisión y evaluación de documentos.",
    },
    {
        "code": "TA-005",
        "name": "Comunicación institucional",
        "description": "Asuntos relacionados con comunicaciones formales entre áreas o entidades.",
    },
]


CONTROLLED_ENTITIES = [
    {
        "code": "ESC-001",
        "name": "Municipalidad Distrital de San Juan",
        "description": "Entidad ficticia sujeta a control para fines académicos.",
    },
    {
        "code": "ESC-002",
        "name": "Gobierno Regional de Loreto",
        "description": "Entidad ficticia sujeta a control para fines académicos.",
    },
    {
        "code": "ESC-003",
        "name": "Dirección Regional de Salud",
        "description": "Entidad ficticia sujeta a control para fines académicos.",
    },
    {
        "code": "ESC-004",
        "name": "Unidad de Gestión Educativa Local",
        "description": "Entidad ficticia sujeta a control para fines académicos.",
    },
    {
        "code": "ESC-005",
        "name": "Municipalidad Provincial de Maynas",
        "description": "Entidad ficticia sujeta a control para fines académicos.",
    },
]


RECIPIENTS = [
    {
        "name": "Gerencia General",
        "recipient_type": "Unidad",
        "email": "gerencia@sgd.local",
        "description": "Destinatario ficticio para fines académicos.",
    },
    {
        "name": "Oficina de Administración",
        "recipient_type": "Unidad",
        "email": "administracion@sgd.local",
        "description": "Destinatario ficticio para fines académicos.",
    },
    {
        "name": "Área de Control Interno",
        "recipient_type": "Unidad",
        "email": "controlinterno@sgd.local",
        "description": "Destinatario ficticio para fines académicos.",
    },
    {
        "name": "Unidad de Archivo",
        "recipient_type": "Unidad",
        "email": "archivo@sgd.local",
        "description": "Destinatario ficticio para fines académicos.",
    },
    {
        "name": "Mesa de Partes",
        "recipient_type": "Unidad",
        "email": "mesapartes@sgd.local",
        "description": "Destinatario ficticio para fines académicos.",
    },
]


ORGANIZATIONAL_UNITS = [
    {
        "name": "Oficina de Control Institucional",
        "acronym": "OCI",
        "description": "Unidad orgánica ficticia responsable de acciones de control.",
    },
    {
        "name": "Unidad de Administración Documentaria",
        "acronym": "UAD",
        "description": "Unidad orgánica ficticia responsable de gestión documental.",
    },
    {
        "name": "Área de Auditoría",
        "acronym": "AUD",
        "description": "Área ficticia encargada de auditorías administrativas.",
    },
    {
        "name": "Área Legal",
        "acronym": "LEG",
        "description": "Área ficticia encargada de revisión legal.",
    },
    {
        "name": "Área de Archivo Central",
        "acronym": "ARC",
        "description": "Área ficticia encargada del archivo institucional.",
    },
]


def seed_document_types(db: Session) -> None:
    for item in DOCUMENT_TYPES:
        existing = (
            db.query(DocumentTypeModel)
            .filter(DocumentTypeModel.prefix == item["prefix"])
            .first()
        )

        if existing:
            continue

        db.add(
            DocumentTypeModel(
                name=item["name"],
                prefix=item["prefix"],
                description=item["description"],
                is_active=True,
            )
        )

    db.commit()


def seed_document_statuses(db: Session) -> None:
    for item in DOCUMENT_STATUSES:
        existing = (
            db.query(DocumentStatusModel)
            .filter(DocumentStatusModel.name == item["name"])
            .first()
        )

        if existing:
            continue

        db.add(
            DocumentStatusModel(
                name=item["name"],
                description=item["description"],
                is_active=True,
            )
        )

    db.commit()


def seed_priorities(db: Session) -> None:
    for item in PRIORITIES:
        existing = (
            db.query(PriorityModel)
            .filter(PriorityModel.level == item["level"])
            .first()
        )

        if existing:
            continue

        db.add(
            PriorityModel(
                name=item["name"],
                description=item["description"],
                level=item["level"],
                is_active=True,
            )
        )

    db.commit()


def seed_subject_types(db: Session) -> None:
    for item in SUBJECT_TYPES:
        existing = (
            db.query(SubjectTypeModel)
            .filter(SubjectTypeModel.code == item["code"])
            .first()
        )

        if existing:
            continue

        db.add(
            SubjectTypeModel(
                code=item["code"],
                name=item["name"],
                description=item["description"],
                is_active=True,
            )
        )

    db.commit()


def seed_controlled_entities(db: Session) -> None:
    for item in CONTROLLED_ENTITIES:
        existing = (
            db.query(ControlledEntityModel)
            .filter(ControlledEntityModel.code == item["code"])
            .first()
        )

        if existing:
            continue

        db.add(
            ControlledEntityModel(
                code=item["code"],
                name=item["name"],
                description=item["description"],
                is_active=True,
            )
        )

    db.commit()


def seed_recipients(db: Session) -> None:
    for item in RECIPIENTS:
        existing = (
            db.query(RecipientModel)
            .filter(RecipientModel.name == item["name"])
            .first()
        )

        if existing:
            continue

        db.add(
            RecipientModel(
                name=item["name"],
                recipient_type=item["recipient_type"],
                email=item["email"],
                description=item["description"],
                is_active=True,
            )
        )

    db.commit()


def seed_organizational_units(db: Session) -> None:
    for item in ORGANIZATIONAL_UNITS:
        existing = (
            db.query(OrganizationalUnitModel)
            .filter(OrganizationalUnitModel.acronym == item["acronym"])
            .first()
        )

        if existing:
            continue

        db.add(
            OrganizationalUnitModel(
                name=item["name"],
                acronym=item["acronym"],
                description=item["description"],
                is_active=True,
            )
        )

    db.commit()


def seed_catalog_data() -> None:
    db = SessionLocal()

    try:
        seed_document_types(db)
        seed_document_statuses(db)
        seed_priorities(db)
        seed_subject_types(db)
        seed_controlled_entities(db)
        seed_recipients(db)
        seed_organizational_units(db)

        print("Academic catalog data inserted successfully.")

    except Exception as error:
        db.rollback()
        print(f"Error inserting catalog data: {error}")
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_catalog_data()