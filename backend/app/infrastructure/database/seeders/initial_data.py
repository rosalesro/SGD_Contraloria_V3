from sqlalchemy.orm import Session

from app.infrastructure.database.session import SessionLocal
from app.infrastructure.database.models.role_model import RoleModel
from app.infrastructure.database.models.user_model import UserModel
from app.infrastructure.security.password_hasher import hash_password


INITIAL_ROLES = [
    {
        "name": "Administrador",
        "description": "Usuario con acceso total al sistema para fines académicos.",
    },
    {
        "name": "Emisor",
        "description": "Usuario encargado de registrar y emitir documentos administrativos.",
    },
    {
        "name": "Firmante",
        "description": "Usuario autorizado para firmar documentos de forma lógica.",
    },
    {
        "name": "Consulta",
        "description": "Usuario con acceso de consulta a documentos, anexos y seguimiento.",
    },
]


INITIAL_USERS = [
    {
        "username": "admin",
        "password": "admin123",
        "first_name": "Usuario",
        "last_name": "Administrador",
        "email": "admin@sgd.local",
        "role_name": "Administrador",
    },
    {
        "username": "emisor01",
        "password": "emisor123",
        "first_name": "Usuario",
        "last_name": "Emisor",
        "email": "emisor01@sgd.local",
        "role_name": "Emisor",
    },
    {
        "username": "firmante01",
        "password": "firmante123",
        "first_name": "Usuario",
        "last_name": "Firmante",
        "email": "firmante01@sgd.local",
        "role_name": "Firmante",
    },
    {
        "username": "consulta01",
        "password": "consulta123",
        "first_name": "Usuario",
        "last_name": "Consulta",
        "email": "consulta01@sgd.local",
        "role_name": "Consulta",
    },
]


def seed_roles(db: Session) -> None:
    for role_data in INITIAL_ROLES:
        existing_role = (
            db.query(RoleModel)
            .filter(RoleModel.name == role_data["name"])
            .first()
        )

        if existing_role:
            continue

        role = RoleModel(
            name=role_data["name"],
            description=role_data["description"],
            is_active=True,
        )

        db.add(role)

    db.commit()


def seed_users(db: Session) -> None:
    for user_data in INITIAL_USERS:
        existing_user = (
            db.query(UserModel)
            .filter(UserModel.username == user_data["username"])
            .first()
        )

        if existing_user:
            continue

        role = (
            db.query(RoleModel)
            .filter(RoleModel.name == user_data["role_name"])
            .first()
        )

        if role is None:
            raise ValueError(f"Role not found: {user_data['role_name']}")

        user = UserModel(
            username=user_data["username"],
            password_hash=hash_password(user_data["password"]),
            first_name=user_data["first_name"],
            last_name=user_data["last_name"],
            email=user_data["email"],
            role_id=role.id,
            is_active=True,
        )

        db.add(user)

    db.commit()


def seed_initial_data() -> None:
    db = SessionLocal()

    try:
        seed_roles(db)
        seed_users(db)
        print("Initial academic data inserted successfully.")

    except Exception as error:
        db.rollback()
        print(f"Error inserting initial data: {error}")
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_initial_data()