from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str = Field(
        ...,
        min_length=3,
        max_length=50,
        examples=["admin"],
    )
    password: str = Field(
        ...,
        min_length=3,
        max_length=100,
        examples=["admin123"],
    )


class AuthenticatedUserResponse(BaseModel):
    user_id: int
    username: str
    full_name: str
    email: str
    role: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: AuthenticatedUserResponse

