from pydantic import BaseModel


class DocumentTypeResponse(BaseModel):
    id: int
    name: str
    prefix: str


class DocumentStatusResponse(BaseModel):
    id: int
    name: str


class PriorityResponse(BaseModel):
    id: int
    name: str
    level: int


class SubjectTypeResponse(BaseModel):
    id: int
    code: str
    name: str


class ControlledEntityResponse(BaseModel):
    id: int
    code: str
    name: str


class RecipientResponse(BaseModel):
    id: int
    name: str
    recipient_type: str
    email: str | None = None


class OrganizationalUnitResponse(BaseModel):
    id: int
    name: str
    acronym: str