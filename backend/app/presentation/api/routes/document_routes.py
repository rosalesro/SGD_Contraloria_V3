from datetime import date
from pathlib import Path

from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, UploadFile, status
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.application.services.correlative_service import CorrelativeService
from app.application.use_cases.documents.create_document import (
    CreateDocumentInput,
    CreateDocumentUseCase,
)
from app.application.use_cases.documents.update_document import (
    UpdateDocumentInput,
    UpdateDocumentUseCase,
)
from app.infrastructure.database.models.document_file_model import DocumentFileModel
from app.infrastructure.database.models.document_model import DocumentModel
from app.infrastructure.database.models.document_status_model import DocumentStatusModel
from app.infrastructure.database.models.priority_model import PriorityModel
from app.infrastructure.database.models.document_movement_model import DocumentMovementModel
from app.infrastructure.database.models.document_signature_model import DocumentSignatureModel
from app.infrastructure.database.models.user_model import UserModel
from app.infrastructure.database.session import get_db_session
from app.infrastructure.repositories.document_repository import DocumentRepository
from app.infrastructure.storage.local_file_storage_service import LocalFileStorageService
from app.presentation.api.dependencies.auth_dependencies import get_current_user
from app.presentation.schemas.document_schema import (
    CreateDocumentResponse,
    DocumentDetailResponse,
    DocumentFileResponse,
    DocumentListResponse,
)
from app.presentation.schemas.movement_schema import (
    CreateMovementRequest,
    DocumentMovementResponse,
)
from app.presentation.schemas.signature_schema import (
    CreateSignatureRequest,
    DocumentSignatureResponse,
)

router = APIRouter(
    prefix="/documents",
    tags=["Documents"],
)


@router.post(
    "",
    response_model=CreateDocumentResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_document(
    fecha_emision: date = Form(...),
    tipo_documento_id: int = Form(...),
    referencia_origen: str | None = Form(None),
    asunto: str | None = Form(None),
    destinatario_id: int | None = Form(None),
    entidad_sujeta_control_id: int | None = Form(None),
    tipo_asunto_id: int | None = Form(None),
    responsable_unidad_id: int | None = Form(None),
    archivo: UploadFile | None = File(None),
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> CreateDocumentResponse:
    try:
        if archivo is not None:
            if archivo.content_type != "application/pdf":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Solo se permite cargar documentos en formato PDF.",
                )

            file_content = await archivo.read()

            if not archivo.filename:
                raise ValueError("El archivo debe tener un nombre válido.")
        else:
            file_content = None

        estado = db.query(DocumentStatusModel).filter(DocumentStatusModel.name == "En Proyecto").first()
        estado_id = estado.id if estado else 1

        prioridad = db.query(PriorityModel).filter(PriorityModel.name == "Normal").first()
        prioridad_id = prioridad.id if prioridad else 2

        document_repository = DocumentRepository(db)
        storage_service = LocalFileStorageService()
        correlative_service = CorrelativeService(document_repository)

        create_document_use_case = CreateDocumentUseCase(
            document_repository=document_repository,
            storage_service=storage_service,
            correlative_service=correlative_service,
        )

        created_document = create_document_use_case.execute(
            CreateDocumentInput(
                fecha_emision=fecha_emision,
                tipo_documento_id=tipo_documento_id,
                referencia_origen=referencia_origen,
                asunto=asunto,
                destinatario_id=destinatario_id,
                usuario_emisor_id=current_user.id,
                entidad_sujeta_control_id=entidad_sujeta_control_id,
                tipo_asunto_id=tipo_asunto_id,
                responsable_unidad_id=responsable_unidad_id,
                responsable_expediente_id=current_user.id,
                estado_id=estado_id,
                prioridad_id=prioridad_id,
                nombre_archivo_original=archivo.filename if archivo else None,
                contenido_archivo=file_content,
            )
        )

        return CreateDocumentResponse(
            document_id=created_document.document_id,
            codigo_correlativo=created_document.codigo_correlativo,
            numero_emision=created_document.numero_emision,
            numero_documento=created_document.numero_documento,
            numero_expediente=created_document.numero_expediente,
            asunto=created_document.asunto,
            archivo_id=created_document.archivo_id,
            nombre_original=created_document.nombre_original,
            nombre_generado=created_document.nombre_generado,
            hash_sha256=created_document.hash_sha256,
        )

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error),
        ) from error


@router.patch(
    "/{document_id}",
    response_model=DocumentDetailResponse,
    status_code=status.HTTP_200_OK,
)
async def update_document(
    document_id: int,
    referencia_origen: str | None = Form(None),
    asunto: str | None = Form(None),
    destinatario_id: int | None = Form(None),
    entidad_sujeta_control_id: int | None = Form(None),
    tipo_asunto_id: int | None = Form(None),
    responsable_unidad_id: int | None = Form(None),
    estado_id: int | None = Form(None),
    prioridad_id: int | None = Form(None),
    archivo: UploadFile | None = File(None),
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> DocumentDetailResponse:
    try:
        document_repository = DocumentRepository(db)
        existing_document = document_repository.get_document_by_id(document_id)
        if not existing_document:
            raise HTTPException(status_code=404, detail="Documento no encontrado.")

        # Determine target state
        target_estado_id = estado_id if estado_id is not None else existing_document.estado_id
        target_estado = db.query(DocumentStatusModel).filter(DocumentStatusModel.id == target_estado_id).first()
        target_state_name = target_estado.name if target_estado else ""

        is_draft = target_state_name in ("En Proyecto", "Borrador")

        # Validate required fields if transitioning to formal state
        if not is_draft:
            final_asunto = asunto if asunto is not None else existing_document.asunto
            final_destinatario = destinatario_id if destinatario_id is not None else existing_document.destinatario_id
            final_entidad = entidad_sujeta_control_id if entidad_sujeta_control_id is not None else existing_document.entidad_sujeta_control_id
            final_tipo_asunto = tipo_asunto_id if tipo_asunto_id is not None else existing_document.tipo_asunto_id
            final_responsable = responsable_unidad_id if responsable_unidad_id is not None else existing_document.responsable_unidad_id
            final_prioridad = prioridad_id if prioridad_id is not None else existing_document.prioridad_id
            
            has_principal_file = archivo is not None or document_repository.get_main_file_by_document_id(document_id) is not None

            missing = []
            if not final_asunto: missing.append("asunto")
            if not final_destinatario: missing.append("destinatario_id")
            if not final_entidad: missing.append("entidad_sujeta_control_id")
            if not final_tipo_asunto: missing.append("tipo_asunto_id")
            if not final_responsable: missing.append("responsable_unidad_id")
            if not final_prioridad: missing.append("prioridad_id")
            if not has_principal_file: missing.append("archivo principal")

            if missing:
                raise HTTPException(
                    status_code=400,
                    detail=f"Para cambiar al estado '{target_state_name}', los siguientes campos son obligatorios: {', '.join(missing)}"
                )

        if archivo is not None:
            if archivo.content_type != "application/pdf":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Solo se permite cargar documentos en formato PDF.",
                )
            file_content = await archivo.read()
            if not archivo.filename:
                raise ValueError("El archivo debe tener un nombre válido.")
        else:
            file_content = None

        storage_service = LocalFileStorageService()
        update_document_use_case = UpdateDocumentUseCase(
            document_repository=document_repository,
            storage_service=storage_service,
        )

        updated_document = update_document_use_case.execute(
            UpdateDocumentInput(
                document_id=document_id,
                referencia_origen=referencia_origen,
                asunto=asunto,
                destinatario_id=destinatario_id,
                entidad_sujeta_control_id=entidad_sujeta_control_id,
                tipo_asunto_id=tipo_asunto_id,
                responsable_unidad_id=responsable_unidad_id,
                estado_id=estado_id,
                prioridad_id=prioridad_id,
                nombre_archivo_original=archivo.filename if archivo else None,
                contenido_archivo=file_content,
                usuario_emisor_id=current_user.id,
            )
        )

        archivo_principal = document_repository.get_main_file_by_document_id(document_id)
        anexos = document_repository.list_annexes_by_document_id(document_id)

        return _map_document_to_detail_response(
            document=updated_document,
            archivo_principal=archivo_principal,
            anexos=anexos,
        )

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error),
        ) from error


@router.get(
    "",
    response_model=list[DocumentListResponse],
    status_code=status.HTTP_200_OK,
)
def list_documents(
    numero_emision: str | None = Query(None),
    numero_documento: str | None = Query(None),
    numero_expediente: str | None = Query(None),
    asunto: str | None = Query(None),
    estado_id: int | None = Query(None),
    prioridad_id: int | None = Query(None),
    tipo_documento_id: int | None = Query(None),
    destinatario_id: int | None = Query(None),
    entidad_sujeta_control_id: int | None = Query(None),
    tipo_asunto_id: int | None = Query(None),
    referencia_origen: str | None = Query(None),
    fecha_desde: date | None = Query(None),
    fecha_hasta: date | None = Query(None),
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> list[DocumentListResponse]:
    document_repository = DocumentRepository(db)

    documents = document_repository.list_documents(
        numero_emision=numero_emision,
        numero_documento=numero_documento,
        numero_expediente=numero_expediente,
        asunto=asunto,
        estado_id=estado_id,
        prioridad_id=prioridad_id,
        tipo_documento_id=tipo_documento_id,
        destinatario_id=destinatario_id,
        entidad_sujeta_control_id=entidad_sujeta_control_id,
        tipo_asunto_id=tipo_asunto_id,
        referencia_origen=referencia_origen,
        fecha_desde=fecha_desde,
        fecha_hasta=fecha_hasta,
    )

    return [
        _map_document_to_list_response(document)
        for document in documents
    ]


@router.get(
    "/{document_id}",
    response_model=DocumentDetailResponse,
    status_code=status.HTTP_200_OK,
)
def get_document_by_id(
    document_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> DocumentDetailResponse:
    document_repository = DocumentRepository(db)
    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    archivo_principal = document_repository.get_main_file_by_document_id(document_id)
    anexos = document_repository.list_annexes_by_document_id(document_id)

    return _map_document_to_detail_response(
        document=document,
        archivo_principal=archivo_principal,
        anexos=anexos,
    )


@router.post(
    "/{document_id}/annexes",
    response_model=DocumentFileResponse,
    status_code=status.HTTP_201_CREATED,
)
async def upload_document_annex(
    document_id: int,
    archivo: UploadFile = File(...),
    observacion: str | None = Form(None),
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> DocumentFileResponse:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    if not archivo.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El archivo debe tener un nombre válido.",
        )

    file_content = await archivo.read()

    try:
        storage_service = LocalFileStorageService()

        stored_file = storage_service.store_annex_file(
            original_filename=archivo.filename,
            file_content=file_content,
        )

        document_file = DocumentFileModel(
            document_id=document.id,
            uuid_archivo=stored_file.uuid_archivo,
            nombre_original=stored_file.nombre_original,
            nombre_generado=stored_file.nombre_generado,
            extension=stored_file.extension,
            ruta_almacenamiento=stored_file.ruta_almacenamiento,
            hash_sha256=stored_file.hash_sha256,
            tamano_bytes=stored_file.tamano_bytes,
            usuario_carga_id=current_user.id,
            es_principal=False,
            activo=True,
            observacion=observacion or "Anexo del documento administrativo.",
        )

        created_annex = document_repository.create_document_file(document_file)

        return _map_file_to_response(created_annex)

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error),
        ) from error


@router.get(
    "/{document_id}/annexes",
    response_model=list[DocumentFileResponse],
    status_code=status.HTTP_200_OK,
)
def list_document_annexes(
    document_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> list[DocumentFileResponse]:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    anexos = document_repository.list_annexes_by_document_id(document_id)

    return [
        _map_file_to_response(anexo)
        for anexo in anexos
    ]


@router.get(
    "/{document_id}/annexes/{file_id}",
    status_code=status.HTTP_200_OK,
)
def get_document_annex_file(
    document_id: int,
    file_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> FileResponse:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    annex_file = document_repository.get_document_file_by_id(file_id)

    if annex_file is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Anexo no encontrado.",
        )

    if annex_file.document_id != document_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El anexo no pertenece al documento indicado.",
        )

    if annex_file.es_principal:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El archivo indicado no es un anexo.",
        )

    if not annex_file.activo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El anexo no se encuentra activo.",
        )

    file_path = Path(annex_file.ruta_almacenamiento)

    if not file_path.exists():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El archivo físico del anexo no existe en el almacenamiento.",
        )

    return FileResponse(
        path=file_path,
        filename=annex_file.nombre_original,
        media_type="application/octet-stream",
    )


@router.post(
    "/{document_id}/movements",
    response_model=DocumentMovementResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_document_movement(
    document_id: int,
    movement_request: CreateMovementRequest,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> DocumentMovementResponse:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    movement = DocumentMovementModel(
        document_id=document_id,
        usuario_id=current_user.id,
        accion=movement_request.accion,
        estado_anterior_id=movement_request.estado_anterior_id,
        estado_nuevo_id=movement_request.estado_nuevo_id,
        observacion=movement_request.observacion,
    )

    created_movement = document_repository.create_document_movement(movement)
    movements = document_repository.list_movements_by_document_id(document_id)

    for item in movements:
        if item.id == created_movement.id:
            return _map_movement_to_response(item)

    return _map_movement_to_response(created_movement)


@router.get(
    "/{document_id}/movements",
    response_model=list[DocumentMovementResponse],
    status_code=status.HTTP_200_OK,
)
def list_document_movements(
    document_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> list[DocumentMovementResponse]:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    movements = document_repository.list_movements_by_document_id(document_id)

    return [
        _map_movement_to_response(movement)
        for movement in movements
    ]


@router.post(
    "/{document_id}/signatures",
    response_model=DocumentSignatureResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_document_signature(
    document_id: int,
    signature_request: CreateSignatureRequest,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> DocumentSignatureResponse:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    signature = DocumentSignatureModel(
        document_id=document_id,
        usuario_firmante_id=current_user.id,
        estado_firma=signature_request.estado_firma,
        observacion=signature_request.observacion,
        activo=True,
    )

    created_signature = document_repository.create_document_signature(signature)
    signatures = document_repository.list_signatures_by_document_id(document_id)

    for item in signatures:
        if item.id == created_signature.id:
            return _map_signature_to_response(item)

    return _map_signature_to_response(created_signature)


@router.get(
    "/{document_id}/signatures",
    response_model=list[DocumentSignatureResponse],
    status_code=status.HTTP_200_OK,
)
def list_document_signatures(
    document_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> list[DocumentSignatureResponse]:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    signatures = document_repository.list_signatures_by_document_id(document_id)

    return [
        _map_signature_to_response(signature)
        for signature in signatures
    ]


@router.get(
    "/{document_id}/main-file",
    status_code=status.HTTP_200_OK,
)
def get_document_main_file(
    document_id: int,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db_session),
) -> FileResponse:
    document_repository = DocumentRepository(db)

    document = document_repository.get_document_by_id(document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Documento no encontrado.",
        )

    archivo_principal = document_repository.get_main_file_by_document_id(document_id)

    if archivo_principal is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El documento no tiene archivo principal asociado.",
        )

    file_path = Path(archivo_principal.ruta_almacenamiento)

    if not file_path.exists():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El archivo físico no existe en el almacenamiento.",
        )

    import mimetypes
    content_type, _ = mimetypes.guess_type(archivo_principal.nombre_original)
    if not content_type and archivo_principal.extension.lower() == ".pdf":
        content_type = "application/pdf"

    return FileResponse(
        path=file_path,
        filename=archivo_principal.nombre_original,
        media_type=content_type or "application/octet-stream",
    )


def _map_document_to_list_response(document: DocumentModel) -> DocumentListResponse:
    return DocumentListResponse(
        id=document.id,
        codigo_correlativo=document.codigo_correlativo,
        numero_emision=document.numero_emision,
        numero_documento=document.numero_documento,
        numero_expediente=document.numero_expediente,
        referencia_origen=document.referencia_origen,
        fecha_emision=document.fecha_emision,
        tipo_documento=document.tipo_documento.name,
        asunto=document.asunto,
        destinatario=document.destinatario.name if document.destinatario else None,
        emitido_por=f"{document.usuario_emisor.first_name} {document.usuario_emisor.last_name}",
        entidad_sujeta_control=document.entidad_sujeta_control.name if document.entidad_sujeta_control else None,
        tipo_asunto=document.tipo_asunto.name if document.tipo_asunto else None,
        responsable_unidad=document.responsable_unidad.name if document.responsable_unidad else None,
        responsable_expediente=f"{document.responsable_expediente.first_name} {document.responsable_expediente.last_name}",
        estado=document.estado.name,
        prioridad=document.prioridad.name,
        fecha_creacion=document.fecha_creacion,
    )


def _map_document_to_detail_response(
    document: DocumentModel,
    archivo_principal: DocumentFileModel | None,
    anexos: list[DocumentFileModel],
) -> DocumentDetailResponse:
    return DocumentDetailResponse(
        id=document.id,
        codigo_correlativo=document.codigo_correlativo,
        numero_emision=document.numero_emision,
        numero_documento=document.numero_documento,
        numero_expediente=document.numero_expediente,
        referencia_origen=document.referencia_origen,
        fecha_emision=document.fecha_emision,
        tipo_documento=document.tipo_documento.name,
        asunto=document.asunto,
        destinatario=document.destinatario.name if document.destinatario else None,
        emitido_por=f"{document.usuario_emisor.first_name} {document.usuario_emisor.last_name}",
        entidad_sujeta_control=document.entidad_sujeta_control.name if document.entidad_sujeta_control else None,
        tipo_asunto=document.tipo_asunto.name if document.tipo_asunto else None,
        responsable_unidad=document.responsable_unidad.name if document.responsable_unidad else None,
        responsable_expediente=f"{document.responsable_expediente.first_name} {document.responsable_expediente.last_name}",
        estado=document.estado.name,
        prioridad=document.prioridad.name,
        fecha_creacion=document.fecha_creacion,
        fecha_actualizacion=document.fecha_actualizacion,
        archivo_principal=(
            _map_file_to_response(archivo_principal)
            if archivo_principal is not None
            else None
        ),
        anexos=[
            _map_file_to_response(anexo)
            for anexo in anexos
        ],
    )


def _map_file_to_response(document_file: DocumentFileModel) -> DocumentFileResponse:
    return DocumentFileResponse(
        id=document_file.id,
        nombre_original=document_file.nombre_original,
        nombre_generado=document_file.nombre_generado,
        extension=document_file.extension,
        hash_sha256=document_file.hash_sha256,
        tamano_bytes=document_file.tamano_bytes,
        es_principal=document_file.es_principal,
        fecha_carga=document_file.fecha_carga,
    )


def _map_movement_to_response(
    movement: DocumentMovementModel,
) -> DocumentMovementResponse:
    return DocumentMovementResponse(
        id=movement.id,
        document_id=movement.document_id,
        usuario=f"{movement.usuario.first_name} {movement.usuario.last_name}",
        accion=movement.accion,
        estado_anterior=(
            movement.estado_anterior.name
            if movement.estado_anterior is not None
            else None
        ),
        estado_nuevo=(
            movement.estado_nuevo.name
            if movement.estado_nuevo is not None
            else None
        ),
        observacion=movement.observacion,
        fecha_movimiento=movement.fecha_movimiento,
    )


def _map_signature_to_response(
    signature: DocumentSignatureModel,
) -> DocumentSignatureResponse:
    return DocumentSignatureResponse(
        id=signature.id,
        document_id=signature.document_id,
        usuario_firmante=(
            f"{signature.usuario_firmante.first_name} "
            f"{signature.usuario_firmante.last_name}"
        ),
        estado_firma=signature.estado_firma,
        observacion=signature.observacion,
        fecha_firma=signature.fecha_firma,
        activo=signature.activo,
    )