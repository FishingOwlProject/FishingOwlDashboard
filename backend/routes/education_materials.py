
from typing import Literal

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    status,
    File,
    Form,
    UploadFile,
)
from fastapi.responses import FileResponse
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from auth import get_current_user, get_current_user_optional
from db import get_db
from enums import Language
from enums.education import EducationLevel, EducationMaterialType
from models import User
from services import EducationMaterialsService
from services.EducationMaterialUploadService import (
    upload_material,
    update_material,
)
from schemas.education_quiz import EducationQuizInput


router = APIRouter(
    prefix="/api/v1/education-materials",
    tags=["Education Materials"],
)


class MaterialPublicationStatus(BaseModel):
    is_published: bool


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_education_material(
    file: UploadFile = File(...),
    title_pl: str = Form(..., max_length=255),
    description_pl: str = Form(...),
    title_en: str = Form(..., max_length=255),
    description_en: str = Form(...),
    level: Literal["beginner", "advanced"] = Form("beginner"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db, use_cache=False),
):
    return await upload_material(
        file=file,
        title_pl=title_pl,
        description_pl=description_pl,
        title_en=title_en,
        description_en=description_en,
        level=level,
        db=db,
    )


@router.put("/{material_id}", status_code=status.HTTP_200_OK)
async def update_education_material(
    material_id: int,
    title_pl: str = Form(..., max_length=255),
    description_pl: str = Form(...),
    title_en: str = Form(..., max_length=255),
    description_en: str = Form(...),
    level: Literal["beginner", "advanced"] = Form(...),
    file: UploadFile | None = File(None),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db, use_cache=False),
):
    return await update_material(
        material_id=material_id,
        title_pl=title_pl,
        description_pl=description_pl,
        title_en=title_en,
        description_en=description_en,
        level=level,
        file=file,
        db=db,
    )

@router.post("/quiz", status_code=status.HTTP_201_CREATED)
async def create_education_quiz(
    data: EducationQuizInput,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.create_education_quiz(
        data=data,
        db=db,
    )

@router.put("/{material_id}/quiz")
async def update_education_quiz(
    material_id: int,
    data: EducationQuizInput,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.update_education_quiz(
        material_id=material_id,
        data=data,
        db=db,
    )

@router.delete("/{material_id}")
async def delete_education_material(
    material_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db, use_cache=False),
):
    return await EducationMaterialsService.delete_material_file(
        material_id=material_id,
        db=db,
    )

@router.get("")
async def get_education_materials(
    language: Language,
    material_type: EducationMaterialType,
    level: EducationLevel | None = EducationLevel.ALL,
    query: str | None = Query(
        default=None,
        min_length=1,
        max_length=100,
    ),
    current_user: User | None = Depends(get_current_user_optional),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_education_materials(
        language=language,
        material_type=material_type,
        level=level,
        query=query,
        current_user=current_user,
        db=db,
    )

@router.get("/favorites")
async def get_favorite_education_materials(
    language: Language,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_favorite_education_materials(
        db=db,
        current_user=current_user,
        language=language,
    )


@router.get("/admin/files")
async def get_admin_materials(
    language: Language = Language.PL,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_materials(
        language=language,
        db=db,
    )

@router.get("/admin/quizzes")
async def get_admin_quizzes(
    language: Language = Language.PL,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_quizzes(
        language=language,
        db=db,
    )

@router.get("/admin/quizzes/{material_id}")
async def get_admin_quiz(
    material_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_quiz(
        material_id=material_id,
        db=db,
    )


@router.get("/admin/files/{material_id}")
async def get_admin_material(
    material_id: int,
    language: Language,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_material(
        material_id=material_id,
        language=language,
        db=db,
    )

@router.patch("/{material_id}/publication")
async def update_material_publication_status(
    material_id: int,
    data: MaterialPublicationStatus,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.update_material_publication_status(
        material_id=material_id,
        is_published=data.is_published,
        db=db,
    )


@router.get("/file/{filename}")
async def get_material(
    filename: str,
    db: AsyncSession = Depends(get_db),
):
    file_path = await EducationMaterialsService.get_material(
        filename=filename,
        db=db,
    )

    if file_path is None or not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Material file not found",
        )

    return FileResponse(file_path)


@router.get("/{material_id}")
async def get_education_material(
    material_id: int,
    language: Language,
    current_user: User | None = Depends(get_current_user_optional),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_education_material(
        language=language,
        current_user=current_user,
        db=db,
        material_id=material_id,
    )


@router.put(
    "/{material_id}/favorite",
    status_code=status.HTTP_201_CREATED,
)
async def add_favorite_education_material(
    material_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.add_favorite_education_material(
        material_id=material_id,
        current_user=current_user,
        db=db,
    )


@router.delete("/{material_id}/favorite")
async def remove_favorite_education_material(
    material_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.remove_favorite_education_material(
        current_user=current_user,
        material_id=material_id,
        db=db,
    )
