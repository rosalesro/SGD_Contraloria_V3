from app.application.use_cases.auth.login_user import (
    LoginUserInput,
    LoginUserUseCase,
)
from app.infrastructure.database.session import SessionLocal
from app.infrastructure.repositories.user_repository import UserRepository


def test_login(username: str, password: str) -> None:
    db = SessionLocal()

    try:
        user_repository = UserRepository(db)
        login_use_case = LoginUserUseCase(user_repository)

        login_input = LoginUserInput(
            username=username,
            password=password,
        )

        authenticated_user = login_use_case.execute(login_input)

        print("Login correcto.")
        print(f"ID: {authenticated_user.user_id}")
        print(f"Usuario: {authenticated_user.username}")
        print(f"Nombre completo: {authenticated_user.full_name}")
        print(f"Email: {authenticated_user.email}")
        print(f"Rol: {authenticated_user.role}")

    except ValueError as error:
        print("Login incorrecto.")
        print(f"Detalle: {error}")

    finally:
        db.close()


if __name__ == "__main__":
    test_login(
        username="admin",
        password="admin123",
    )