from datetime import date, datetime

from sqlalchemy import Date, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base


class DocumentModel(Base):
    __tablename__ = "documents"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True,
    )

    codigo_correlativo: Mapped[str] = mapped_column(
        String(30),
        unique=True,
        nullable=False,
        index=True,
    )

    numero_emision: Mapped[str] = mapped_column(
        String(30),
        unique=True,
        nullable=False,
        index=True,
    )

    numero_documento: Mapped[str] = mapped_column(
        String(30),
        unique=True,
        nullable=False,
        index=True,
    )

    numero_expediente: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        index=True,
    )

    referencia_origen: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
        index=True,
    )

    fecha_emision: Mapped[date] = mapped_column(
        Date,
        nullable=False,
        index=True,
    )

    tipo_documento_id: Mapped[int] = mapped_column(
        ForeignKey("document_types.id"),
        nullable=False,
        index=True,
    )

    asunto: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
        index=True,
    )

    destinatario_id: Mapped[int | None] = mapped_column(
        ForeignKey("recipients.id"),
        nullable=True,
        index=True,
    )

    usuario_emisor_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    entidad_sujeta_control_id: Mapped[int | None] = mapped_column(
        ForeignKey("controlled_entities.id"),
        nullable=True,
        index=True,
    )

    tipo_asunto_id: Mapped[int | None] = mapped_column(
        ForeignKey("subject_types.id"),
        nullable=True,
        index=True,
    )

    responsable_unidad_id: Mapped[int | None] = mapped_column(
        ForeignKey("organizational_units.id"),
        nullable=True,
        index=True,
    )

    responsable_expediente_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    estado_id: Mapped[int] = mapped_column(
        ForeignKey("document_statuses.id"),
        nullable=False,
        index=True,
    )

    prioridad_id: Mapped[int] = mapped_column(
        ForeignKey("priorities.id"),
        nullable=False,
        index=True,
    )

    fecha_creacion: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False,
        default=datetime.utcnow,
    )

    fecha_actualizacion: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )

    tipo_documento = relationship(
        "DocumentTypeModel",
    )

    destinatario = relationship(
        "RecipientModel",
    )

    usuario_emisor = relationship(
        "UserModel",
        foreign_keys=[usuario_emisor_id],
    )

    entidad_sujeta_control = relationship(
        "ControlledEntityModel",
    )

    tipo_asunto = relationship(
        "SubjectTypeModel",
    )

    responsable_unidad = relationship(
        "OrganizationalUnitModel",
    )

    responsable_expediente = relationship(
        "UserModel",
        foreign_keys=[responsable_expediente_id],
    )

    estado = relationship(
        "DocumentStatusModel",
    )

    prioridad = relationship(
        "PriorityModel",
    )