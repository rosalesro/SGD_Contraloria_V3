from dataclasses import dataclass
from pathlib import Path
from uuid import uuid4

from app.infrastructure.config.settings import settings
from app.infrastructure.storage.sha256_hash_service import SHA256HashService


@dataclass
class StoredFileData:
    uuid_archivo: str
    nombre_original: str
    nombre_generado: str
    extension: str
    ruta_almacenamiento: str
    hash_sha256: str
    tamano_bytes: int


class LocalFileStorageService:
    """
    Service responsible for storing files locally.

    The original file name is never used as the physical storage name.
    A UUID-based generated name is used instead.
    """

    def __init__(self, hash_service: SHA256HashService | None = None):
        self.hash_service = hash_service or SHA256HashService()

    def store_document_file(
        self,
        original_filename: str,
        file_content: bytes,
    ) -> StoredFileData:
        return self._store_file(
            original_filename=original_filename,
            file_content=file_content,
            base_path=settings.upload_documents_path,
        )

    def store_annex_file(
        self,
        original_filename: str,
        file_content: bytes,
    ) -> StoredFileData:
        return self._store_file(
            original_filename=original_filename,
            file_content=file_content,
            base_path=settings.upload_annexes_path,
        )

    def _store_file(
        self,
        original_filename: str,
        file_content: bytes,
        base_path: str,
    ) -> StoredFileData:
        if not original_filename or "." not in original_filename:
            raise ValueError("El archivo debe tener un nombre válido con extensión.")

        extension = Path(original_filename).suffix.lower()

        if not extension:
            raise ValueError("El archivo debe tener una extensión válida.")

        uuid_archivo = str(uuid4())
        nombre_generado = f"{uuid_archivo}{extension}"

        storage_directory = Path(base_path)
        storage_directory.mkdir(parents=True, exist_ok=True)

        file_path = storage_directory / nombre_generado
        file_path.write_bytes(file_content)

        hash_sha256 = self.hash_service.calculate_hash_from_bytes(file_content)

        return StoredFileData(
            uuid_archivo=uuid_archivo,
            nombre_original=original_filename,
            nombre_generado=nombre_generado,
            extension=extension,
            ruta_almacenamiento=str(file_path),
            hash_sha256=hash_sha256,
            tamano_bytes=len(file_content),
        )