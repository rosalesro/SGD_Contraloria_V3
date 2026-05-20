from app.infrastructure.storage.local_file_storage_service import LocalFileStorageService


def test_file_storage() -> None:
    storage_service = LocalFileStorageService()

    file_content = b"Contenido de prueba para archivo del Sistema de Gestion Documental."
    original_filename = "informe_prueba.pdf"

    stored_file = storage_service.store_document_file(
        original_filename=original_filename,
        file_content=file_content,
    )

    print("Archivo almacenado correctamente.")
    print(f"UUID archivo: {stored_file.uuid_archivo}")
    print(f"Nombre original: {stored_file.nombre_original}")
    print(f"Nombre generado: {stored_file.nombre_generado}")
    print(f"Extensión: {stored_file.extension}")
    print(f"Ruta almacenamiento: {stored_file.ruta_almacenamiento}")
    print(f"Hash SHA-256: {stored_file.hash_sha256}")
    print(f"Tamaño bytes: {stored_file.tamano_bytes}")


if __name__ == "__main__":
    test_file_storage()