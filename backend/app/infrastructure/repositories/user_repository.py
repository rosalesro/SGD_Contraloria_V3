from sqlalchemy.orm import Session, joinedload

from app.infrastructure.database.models.user_model import UserModel


class UserRepository:
    """
    Repository responsible for user persistence operations.

    This repository works with SQLAlchemy models and PostgreSQL.
    It belongs to the infrastructure layer.
    """

    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, user_id: int) -> UserModel | None:
        """
        Search for a user by ID.

        The role relationship is loaded to allow authentication
        responses to include role information.
        """
        return (
            self.db.query(UserModel)
            .options(joinedload(UserModel.role))
            .filter(UserModel.id == user_id)
            .first()
        )

    def get_by_username(self, username: str) -> UserModel | None:
        """
        Search for an active or inactive user by username.

        The role relationship is loaded to allow authentication
        responses to include role information later.
        """
        return (
            self.db.query(UserModel)
            .options(joinedload(UserModel.role))
            .filter(UserModel.username == username)
            .first()
        )