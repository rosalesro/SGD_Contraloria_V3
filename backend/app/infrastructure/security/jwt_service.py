from datetime import datetime, timedelta, timezone
from typing import Any

from jose import JWTError, jwt

from app.infrastructure.config.settings import settings


class JWTService:
    """
    Service responsible for creating and validating JWT access tokens.

    This service belongs to the infrastructure layer because it depends
    on an external library: python-jose.
    """

    def create_access_token(
        self,
        subject: str,
        extra_data: dict[str, Any] | None = None,
    ) -> str:
        expires_at = datetime.now(timezone.utc) + timedelta(
            minutes=settings.access_token_expire_minutes
        )

        payload: dict[str, Any] = {
            "sub": subject,
            "exp": expires_at,
        }

        if extra_data:
            payload.update(extra_data)

        encoded_token = jwt.encode(
            claims=payload,
            key=settings.jwt_secret_key,
            algorithm=settings.jwt_algorithm,
        )

        return encoded_token

    def decode_access_token(self, token: str) -> dict[str, Any]:
        try:
            payload = jwt.decode(
                token=token,
                key=settings.jwt_secret_key,
                algorithms=[settings.jwt_algorithm],
            )

            return payload

        except JWTError as error:
            raise ValueError("Token inválido o expirado.") from error

    def get_subject_from_token(self, token: str) -> str:
        payload = self.decode_access_token(token)

        subject = payload.get("sub")

        if subject is None:
            raise ValueError("Token inválido: no contiene usuario.")

        return str(subject)