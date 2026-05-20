from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base


class DocumentMovementModel(Base):
    __tablename__ = "document_movements"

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

    usuario_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    accion: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
        index=True,
    )

    estado_anterior_id: Mapped[int | None] = mapped_column(
        ForeignKey("document_statuses.id"),
        nullable=True,
        index=True,
    )

    estado_nuevo_id: Mapped[int | None] = mapped_column(
        ForeignKey("document_statuses.id"),
        nullable=True,
        index=True,
    )

    observacion: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    fecha_movimiento: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False,
        default=datetime.utcnow,
        index=True,
    )

    document = relationship(
        "DocumentModel",
    )

    usuario = relationship(
        "UserModel",
    )

    estado_anterior = relationship(
        "DocumentStatusModel",
        foreign_keys=[estado_anterior_id],
    )

    estado_nuevo = relationship(
        "DocumentStatusModel",
        foreign_keys=[estado_nuevo_id],
    )