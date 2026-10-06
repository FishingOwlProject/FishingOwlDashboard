from fastapi import APIRouter, Depends, HTTPException, Query, status
from fastapi.responses import FileResponse
from sqlalchemy import or_, select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from auth import get_current_user, get_current_user_optional
from services import EducationMaterialsService
from enums.education import EducationLevel, EducationMaterialType
from enums import Language
from schemas.quiz import QuizSubmissionRequest
from db import get_db


from models import User
  

router = APIRouter(
  prefix="/api/v1/education-materials",
  tags=["Education Materials"]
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
  print(filename)
  file_path = await EducationMaterialsService.get_material(
    filename=filename,
    db=db
  )


  return FileResponse(file_path)
