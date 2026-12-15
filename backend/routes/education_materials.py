from fastapi import APIRouter, Depends, HTTPException, Query, status
from fastapi.responses import FileResponse
from sqlalchemy import or_, select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from typing import Literal
from fastapi import File, Form, UploadFile
from services.EducationMaterialUploadService import upload_material
from auth import get_current_user, get_current_user_optional
from services import EducationMaterialsService
from services.EducationMaterialUploadService import (update_material_thumbnail, upload_material)
from enums.education import EducationLevel, EducationMaterialType
from enums import Language
from schemas.quiz import QuizSubmissionRequest
from db import get_db


from models import User
  

router = APIRouter(
  prefix="/api/v1/education-materials",
  tags=["Education Materials"]
)

@router.post("", status_code=status.HTTP_201_CREATED)
async def create_education_material(
    file: UploadFile = File(...),
    title_pl: str = Form(..., max_length=255),
    description_pl: str = Form(...),
    title_en: str = Form(..., max_length=255),
    description_en: str = Form(...),
    level: Literal["beginner", "advanced"] = Form("beginner"),
    thumbnail: UploadFile | None = File(None),
    db: AsyncSession = Depends(get_db),
):
    return await upload_material(
        file=file,
        title_pl=title_pl,
        description_pl=description_pl,
        title_en=title_en,
        description_en=description_en,
        level=level,
        thumbnail=thumbnail,
        db=db,
    )

@router.delete("/{material_id}")
async def delete_education_material(
    material_id: int,
    db: AsyncSession = Depends(get_db),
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
    query: str | None = Query(default=None, min_length=1, max_length=100),
    current_user: User | None = Depends(get_current_user_optional),
    db: AsyncSession = Depends(get_db),
):
    materials = await EducationMaterialsService.get_education_materials(
      language=language,
      material_type=material_type,
      level=level,
      query=query,
      current_user=current_user,
      db=db,
    )

    return materials


@router.get("/favorites")
async def get_favorite_education_materials(
  language: Language,
  current_user: User = Depends(get_current_user),
  db: AsyncSession = Depends(get_db)
):
  favorites = await EducationMaterialsService.get_favorite_education_materials(
    db=db,
    current_user=current_user,
    language=language
   )

  return favorites


@router.get("/{material_id}")
async def get_education_material(
  material_id: int,
  language: Language,
  current_user: User | None = Depends(get_current_user_optional),
  db: AsyncSession = Depends(get_db)
):
  material = await EducationMaterialsService.get_education_material(
    language=language,
    current_user=current_user,
    db=db,
    material_id=material_id
  )

  return material
    

@router.put("/{material_id}/favorite", status_code=status.HTTP_201_CREATED)
async def add_favorite_education_material(
  material_id: int,
  current_user: User = Depends(get_current_user),
  db: AsyncSession = Depends(get_db)
):
  response = await EducationMaterialsService.add_favorite_education_material(
      material_id=material_id,
      current_user=current_user,
      db=db,
  ) 

  return response


@router.delete("/{material_id}/favorite")
async def remove_favorite_education_material(
  material_id: int,
  current_user: User = Depends(get_current_user),
  db: AsyncSession = Depends(get_db)
):
    response = await EducationMaterialsService.remove_favorite_education_material(
      current_user=current_user,
      material_id=material_id,
      db=db
    )

    return response


@router.post("/{material_id}/quiz/submit")
async def submit_quiz_answers(
  material_id: int, 
  submission: QuizSubmissionRequest,
  db: AsyncSession = Depends(get_db)
):
  response = await EducationMaterialsService.submit_quiz_answers(
    material_id=material_id,
    db=db,
    submission=submission
  )

  return response


@router.get("/file/{filename}")
async def get_material(
  filename: str,
  db: AsyncSession = Depends(get_db)
):
  file_path = await EducationMaterialsService.get_material(
    filename=filename,
    db=db
  )


  return FileResponse(file_path)

@router.put("/{material_id}/thumbnail")
async def set_thumbnail(
    material_id: int,
    thumbnail: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
):
    return await update_material_thumbnail(material_id, thumbnail, db)


@router.delete("/{material_id}/thumbnail")
async def remove_thumbnail(
    material_id: int,
    db: AsyncSession = Depends(get_db),
):
    return await update_material_thumbnail(material_id, None, db)

