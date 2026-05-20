from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.infrastructure.database.session import get_db_session
from app.infrastructure.repositories.catalog_repository import CatalogRepository
from app.presentation.schemas.catalog_schema import (
    ControlledEntityResponse,
    DocumentStatusResponse,
    DocumentTypeResponse,
    OrganizationalUnitResponse,
    PriorityResponse,
    RecipientResponse,
    SubjectTypeResponse,
)

router = APIRouter(
    prefix="/catalogs",
    tags=["Catalogs"],
)


@router.get(
    "/document-types",
    response_model=list[DocumentTypeResponse],
    status_code=status.HTTP_200_OK,
)
def get_document_types(
    db: Session = Depends(get_db_session),
) -> list[DocumentTypeResponse]:
    repository = CatalogRepository(db)
    document_types = repository.get_document_types()

    return [
        DocumentTypeResponse(
            id=item.id,
            name=item.name,
            prefix=item.prefix,
        )
        for item in document_types
    ]


@router.get(
    "/document-statuses",
    response_model=list[DocumentStatusResponse],
    status_code=status.HTTP_200_OK,
)
def get_document_statuses(
    db: Session = Depends(get_db_session),
) -> list[DocumentStatusResponse]:
    repository = CatalogRepository(db)
    document_statuses = repository.get_document_statuses()

    return [
        DocumentStatusResponse(
            id=item.id,
            name=item.name,
        )
        for item in document_statuses
    ]


@router.get(
    "/priorities",
    response_model=list[PriorityResponse],
    status_code=status.HTTP_200_OK,
)
def get_priorities(
    db: Session = Depends(get_db_session),
) -> list[PriorityResponse]:
    repository = CatalogRepository(db)
    priorities = repository.get_priorities()

    return [
        PriorityResponse(
            id=item.id,
            name=item.name,
            level=item.level,
        )
        for item in priorities
    ]


@router.get(
    "/subject-types",
    response_model=list[SubjectTypeResponse],
    status_code=status.HTTP_200_OK,
)
def get_subject_types(
    db: Session = Depends(get_db_session),
) -> list[SubjectTypeResponse]:
    repository = CatalogRepository(db)
    subject_types = repository.get_subject_types()

    return [
        SubjectTypeResponse(
            id=item.id,
            code=item.code,
            name=item.name,
        )
        for item in subject_types
    ]


@router.get(
    "/controlled-entities",
    response_model=list[ControlledEntityResponse],
    status_code=status.HTTP_200_OK,
)
def get_controlled_entities(
    db: Session = Depends(get_db_session),
) -> list[ControlledEntityResponse]:
    repository = CatalogRepository(db)
    controlled_entities = repository.get_controlled_entities()

    return [
        ControlledEntityResponse(
            id=item.id,
            code=item.code,
            name=item.name,
        )
        for item in controlled_entities
    ]


@router.get(
    "/recipients",
    response_model=list[RecipientResponse],
    status_code=status.HTTP_200_OK,
)
def get_recipients(
    db: Session = Depends(get_db_session),
) -> list[RecipientResponse]:
    repository = CatalogRepository(db)
    recipients = repository.get_recipients()

    return [
        RecipientResponse(
            id=item.id,
            name=item.name,
            recipient_type=item.recipient_type,
            email=item.email,
        )
        for item in recipients
    ]


@router.get(
    "/organizational-units",
    response_model=list[OrganizationalUnitResponse],
    status_code=status.HTTP_200_OK,
)
def get_organizational_units(
    db: Session = Depends(get_db_session),
) -> list[OrganizationalUnitResponse]:
    repository = CatalogRepository(db)
    organizational_units = repository.get_organizational_units()

    return [
        OrganizationalUnitResponse(
            id=item.id,
            name=item.name,
            acronym=item.acronym,
        )
        for item in organizational_units
    ]