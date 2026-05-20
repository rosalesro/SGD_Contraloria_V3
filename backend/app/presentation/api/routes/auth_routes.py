from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.application.use_cases.auth.login_user import (
    LoginUserInput,
    LoginUserUseCase,
)
from app.infrastructure.database.models.user_model import UserModel
from app.infrastructure.database.session import get_db_session
from app.infrastructure.repositories.user_repository import UserRepository
from app.infrastructure.security.jwt_service import JWTService
from app.presentation.api.dependencies.auth_dependencies import get_current_user
from app.presentation.schemas.auth_schema import (
    AuthenticatedUserResponse,
    LoginRequest,
    LoginResponse,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/login",
    response_model=LoginResponse,
    status_code=status.HTTP_200_OK,
)
def login(
    login_request: LoginRequest,
    db: Session = Depends(get_db_session),
) -> LoginResponse:
    user_repository = UserRepository(db)
    login_use_case = LoginUserUseCase(user_repository)
    jwt_service = JWTService()

    try:
        authenticated_user = login_use_case.execute(
            LoginUserInput(
                username=login_request.username,
                password=login_request.password,
            )
        )

        access_token = jwt_service.create_access_token(
            subject=str(authenticated_user.user_id),
            extra_data={
                "username": authenticated_user.username,
                "role": authenticated_user.role,
            },
        )

        return LoginResponse(
            access_token=access_token,
            token_type="bearer",
            user=AuthenticatedUserResponse(
                user_id=authenticated_user.user_id,
                username=authenticated_user.username,
                full_name=authenticated_user.full_name,
                email=authenticated_user.email,
                role=authenticated_user.role,
            ),
        )

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(error),
        ) from error


@router.get(
    "/me",
    response_model=AuthenticatedUserResponse,
    status_code=status.HTTP_200_OK,
)
def get_authenticated_user(
    current_user: UserModel = Depends(get_current_user),
) -> AuthenticatedUserResponse:
    return AuthenticatedUserResponse(
        user_id=current_user.id,
        username=current_user.username,
        full_name=f"{current_user.first_name} {current_user.last_name}",
        email=current_user.email,
        role=current_user.role.name,
    )