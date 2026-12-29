
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession


from schemas.protected_catch.ProtectedCatchUpdate import ProtectedCatchUpdate
from schemas.protected_catch.ProtectedCatchCreate import ProtectedCatchCreate
from schemas.protected_catch import ProtectedCatchReorder, ProtectedCatchResponse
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
            detail="Protected catch not found",
        )

    return catch


@router.post(
    "",
    response_model=ProtectedCatchResponse,
)
async def create_protected_catch(
    catch: ProtectedCatchCreate,
    db: AsyncSession = Depends(get_db),
):
    return await ProtectedCatchesService.create_protected_catch_entry(catch, db)


@router.put(
    "/{catch_section_id}",
    status_code=status.HTTP_200_OK,
)
async def update_protected_catch(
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


@router.patch(
    "/{catch_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_protected_catch_publication(
    catch_id: int,
    db: AsyncSession = Depends(get_db),
):
    result = await ProtectedCatchesService.toggle_catch_section_publication(
        catch_id,
        db,
    )

    return result

@router.patch(
    "/{section_id}/reorder",
    response_model=ProtectedCatchResponse,
)
async def reorder_protected_catch(
    section_id: int,
    payload: ProtectedCatchReorder,
    db: AsyncSession = Depends(get_db),
):
    return await ProtectedCatchesService.reorder_protected_catch_section(
        section_id=section_id,
        direction=payload.direction,
        db=db,
    )
