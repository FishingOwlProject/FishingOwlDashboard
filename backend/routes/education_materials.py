from typing import Literal

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    Query,
    UploadFile,
    status,
)
from fastapi.responses import FileResponse
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from auth import REQUIRE_AUTH
from db import get_db
from enums import Language, PublicationStatus
from enums.education import EducationLevel, EducationMaterialType
from schemas.education_quiz import EducationQuizInput
from services import EducationMaterialsService
from services.EducationMaterialUploadService import (
    update_material,
    upload_material,
)


router = APIRouter(
    prefix="/api/v1/education-materials",
    tags=["Education Materials"],
)

class MaterialPublicationStatus(BaseModel):
    is_published: bool


async def send_file(
    filename: str,
    db: AsyncSession,
    publication_status: PublicationStatus,
) -> FileResponse:
    file_path = await EducationMaterialsService.get_material(
        filename=filename,
        db=db,
        publication_status=publication_status,
    )

    if file_path is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Material file not found",
        )

    return FileResponse(file_path)


@router.post(
    "",
    status_code=status.HTTP_201_CREATED,
    dependencies=REQUIRE_AUTH,
)
async def create_education_material(
    file: UploadFile = File(...),
    title_pl: str = Form(..., max_length=255),
    description_pl: str = Form(...),
    title_en: str = Form(..., max_length=255),
    description_en: str = Form(...),
    level: Literal["beginner", "advanced"] = Form("beginner"),
    db: AsyncSession = Depends(get_db),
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


@router.post(
    "/quiz",
    status_code=status.HTTP_201_CREATED,
    dependencies=REQUIRE_AUTH,
)
async def create_education_quiz(
    data: EducationQuizInput,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.create_education_quiz(data=data, db=db)


@router.put("/{material_id}", dependencies=REQUIRE_AUTH)
async def update_education_material(
    material_id: int,
    title_pl: str = Form(..., max_length=255),
    description_pl: str = Form(...),
    title_en: str = Form(..., max_length=255),
    description_en: str = Form(...),
    level: Literal["beginner", "advanced"] = Form(...),
    file: UploadFile | None = File(None),
    db: AsyncSession = Depends(get_db),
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


@router.put("/{material_id}/quiz", dependencies=REQUIRE_AUTH)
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


@router.patch("/{material_id}/publication", dependencies=REQUIRE_AUTH)
async def update_publication(
    material_id: int,
    data: MaterialPublicationStatus,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.update_material_publication_status(
        material_id=material_id,
        is_published=data.is_published,
        db=db,
    )


@router.delete("/{material_id}", dependencies=REQUIRE_AUTH)
async def delete_education_material(
    material_id: int,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.delete_material_file(
        material_id=material_id,
        db=db,
    )


@router.get("/admin/materials", dependencies=REQUIRE_AUTH)
async def get_admin_materials(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_materials(
        language=language,
        db=db,
        publication_status=publication_status,
    )


@router.get("/admin/materials/{material_id}", dependencies=REQUIRE_AUTH)
async def get_admin_material(
    material_id: int,
    language: Language,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_material(
        material_id=material_id,
        language=language,
        db=db,
    )


@router.get("/admin/quizzes", dependencies=REQUIRE_AUTH)
async def get_admin_quizzes(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_quizzes(
        language=language,
        db=db,
        publication_status=publication_status,
    )


@router.get("/admin/quizzes/{material_id}", dependencies=REQUIRE_AUTH)
async def get_admin_quiz(
    material_id: int,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_admin_quiz(
        material_id=material_id,
        db=db,
    )


@router.get("/admin/file/{filename}", dependencies=REQUIRE_AUTH)
async def get_admin_file(
    filename: str,
    db: AsyncSession = Depends(get_db),
):
    return await send_file(filename, db, PublicationStatus.ALL)


@router.get("")
async def get_education_materials(
    language: Language,
    material_type: EducationMaterialType,
    level: EducationLevel | None = EducationLevel.ALL,
    query: str | None = Query(default=None, max_length=100),
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_education_materials(
        language=language,
        material_type=material_type,
        level=level,
        query=query,
        db=db,
    )


@router.get("/file/{filename}")
async def get_material(
    filename: str,
    db: AsyncSession = Depends(get_db),
):
    return await send_file(filename, db, PublicationStatus.PUBLISHED)


@router.get("/{material_id}")
async def get_education_material(
    material_id: int,
    language: Language,
    db: AsyncSession = Depends(get_db),
):
    return await EducationMaterialsService.get_education_material(
        material_id=material_id,
        language=language,
        db=db,
    )
