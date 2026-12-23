
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession


from schemas.protected_catch.ProtectedCatchUpdate import ProtectedCatchUpdate
from schemas.protected_catch.ProtectedCatchCreate import ProtectedCatchCreate
from schemas.protected_catch import ProtectedCatchResponse
from enums import ExclusiveLanguage, Language, PublicationStatus

from services import ProtectedCatchesService
from db import get_db


router = APIRouter(
    prefix="/api/v1/protectedCatches",
    tags=["Protected Catches"],
)


@router.get(
    "",
    response_model=list[ProtectedCatchResponse],
    status_code=status.HTTP_200_OK,
)
async def get_protected_catches(
    language: Language,
    publicationStatus: PublicationStatus,
    db: AsyncSession = Depends(get_db),
):
    return await ProtectedCatchesService.get_all_protected_catches(
        language,
        publicationStatus,
        db,
    )


@router.get(
    "/{catch_id}",
    response_model=ProtectedCatchResponse,
    status_code=status.HTTP_200_OK,
)
async def get_protected_catch_by_id(
    catch_id: int,
    language: ExclusiveLanguage,
    publicationStatus: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    catch = await ProtectedCatchesService.get_protected_catch_by_id_and_language(
        catch_id,
        language,
        publicationStatus,
        db,
    )

    if catch is None:
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipe not found",
        )

    return catch


@router.post(
    "",
    response_model=ProtectedCatchResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_section(
    catch: ProtectedCatchCreate,
    db: AsyncSession = Depends(get_db),
):
    return await ProtectedCatchesService.create_protected_catch_entry(
        catch,
        db,
    )


@router.patch(
    "/{catch_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_recipe_publication(
    catch_id: int,
    db: AsyncSession = Depends(get_db),
):
    await ProtectedCatchesService.toggle_catch_section_publication(
        catch_id,
        db,
    )


@router.put(
    "/{catch_section_id}",
    status_code=status.HTTP_200_OK,
)
async def update_recipe(
    catch_section_id: int,
    catch: ProtectedCatchUpdate,
    db: AsyncSession = Depends(get_db),
):
    return await ProtectedCatchesService.update_catch_section(
        catch_section_id,
        catch,
        db,
    )


@router.delete(
    "/{section_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_protected_catch_section(
    section_id: int,
    db: AsyncSession = Depends(get_db),
):
    await ProtectedCatchesService.delete_protected_catch_section(
        section_id,
        db,
    )
