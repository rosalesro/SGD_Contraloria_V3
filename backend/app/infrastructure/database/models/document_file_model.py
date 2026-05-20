from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base


class DocumentFileModel(Base):
    __tablename__ = "document_files"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True,
    )

    document_id: Mapped[int] = mapped_column(
        ForeignKey("documents.id"),
        nullable=False,
        index=True,
    )

    uuid_archivo: Mapped[str] = mapped_column(
        String(36),
        unique=True,
        nullable=False,
        index=True,
    )

    nombre_original: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    nombre_generado: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        nullable=False,
        index=True,
    )

    extension: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
    )

    ruta_almacenamiento: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    hash_sha256: Mapped[str] = mapped_column(
        String(64),
        nullable=False,
        index=True,
    )

    tamano_bytes: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
    )

    usuario_carga_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    fecha_carga: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False,
        default=datetime.utcnow,
    )

    es_principal: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
        index=True,
    )

    activo: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    observacion: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    document = relationship(
        "DocumentModel",
    )

    usuario_carga = relationship(
        "UserModel",
    )