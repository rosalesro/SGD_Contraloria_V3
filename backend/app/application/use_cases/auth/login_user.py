from dataclasses import dataclass

from app.infrastructure.repositories.user_repository import UserRepository
from app.infrastructure.security.password_hasher import verify_password


@dataclass
class LoginUserInput:
    username: str
    password: str


@dataclass
class LoginUserOutput:
    user_id: int
    username: str
    full_name: str
    email: str
    role: str


class LoginUserUseCase:
    """
    Use case responsible for validating user credentials.

    This use case does not generate JWT yet. It only validates:
    - user existence
    - active user status
    - password correctness
    """

    def __init__(self, user_repository: UserRepository):
        self.user_repository = user_repository

    def execute(self, login_input: LoginUserInput) -> LoginUserOutput:
        user = self.user_repository.get_by_username(login_input.username)

        if user is None:
            raise ValueError("Usuario o contraseña incorrectos.")

        if not user.is_active:
            raise ValueError("El usuario se encuentra inactivo.")

        password_is_valid = verify_password(
            plain_password=login_input.password,
            hashed_password=user.password_hash,
        )

        if not password_is_valid:
            raise ValueError("Usuario o contraseña incorrectos.")

        return LoginUserOutput(
            user_id=user.id,
            username=user.username,
            full_name=f"{user.first_name} {user.last_name}",
            email=user.email,
            role=user.role.name,
        )