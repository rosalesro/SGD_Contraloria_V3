from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Application
    app_name: str = "Sistema de Gestión Documental"
    app_env: str = "development"
    app_debug: bool = True

    # Database
    database_host: str = "localhost"
    database_port: int = 5432
    database_name: str = "sgd_contraloria_db"
    database_user: str = "postgres"
    database_password: str = "your_password_here"

    # JWT
    jwt_secret_key: str = "change_this_secret_key"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60

    # Storage
    upload_documents_path: str = "uploads/documents"
    upload_annexes_path: str = "uploads/annexes"
    max_file_size_mb: int = 10

    @property
    def database_url(self) -> str:
        return (
            f"postgresql+psycopg2://{self.database_user}:"
            f"{self.database_password}@{self.database_host}:"
            f"{self.database_port}/{self.database_name}"
        )

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()