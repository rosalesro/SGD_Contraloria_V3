from datetime import date

from app.infrastructure.repositories.document_repository import DocumentRepository


class CorrelativeService:
    """
    Service responsible for generating institutional correlative codes.

    Academic format:
    PREFIX-0001-YEAR

    Example:
    INF-0001-2026
    """

    def __init__(self, document_repository: DocumentRepository):
        self.document_repository = document_repository

    def generate(
        self,
        document_type_id: int,
        emission_date: date,
    ) -> str:
        document_type = self.document_repository.get_document_type_by_id(
            document_type_id=document_type_id
        )

        if document_type is None:
            raise ValueError("El tipo de documento no existe.")

        year = emission_date.year

        current_count = self.document_repository.count_documents_by_type_and_year(
            document_type_id=document_type_id,
            year=year,
        )

        next_number = current_count + 1

        return f"{document_type.prefix}-{next_number:04d}-{year}"