
from sqlalchemy import and_, func, select, update
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, status

from schemas.protected_catch.ProtectedCatchUpdate import ProtectedCatchUpdate
from schemas.protected_catch.ProtectedCatchCreate import ProtectedCatchCreate
from schemas.protected_catch.ProtectedCatchResponse import ProtectedCatchResponse
from enums import Language, ExclusiveLanguage, PublicationStatus
from models import ProtectedCatch
from utils import get_current_time


def transform_protected_catch_to_response(
    protected_catch: ProtectedCatch,
) -> ProtectedCatchResponse:
    return ProtectedCatchResponse(
        id=protected_catch.id,
        language=protected_catch.language,
        is_published=protected_catch.is_published,
        section_title=protected_catch.section_title,
        section_content=protected_catch.section_content
    )


def base_protected_catch_select_statement():
    return (
        select(ProtectedCatch)
    )


async def raise_error_if_protected_catch_section_exists(
    section_title: str,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> None:

    stmt = select(ProtectedCatch.id).where(
        and_(
            func.lower(ProtectedCatch.section_title) == func.lower(section_title),
            ProtectedCatch.language == language.value,
        )
    )

    recipe_exists = await db.scalar(stmt)

    if recipe_exists is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                f"Section with title '{section_title}' "
                f"already exists in {language.value.upper()}."
            ),
        )


async def get_all_protected_catches(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> list[ProtectedCatchResponse]:

    stmt = base_protected_catch_select_statement()

    if language != Language.ALL:
        stmt = stmt.where(
            ProtectedCatch.language == language.value
        )

    if publication_status != PublicationStatus.ALL:
        stmt = stmt.where(
            ProtectedCatch.is_published == (
                publication_status == PublicationStatus.PUBLISHED
            )
        )

    async with db.begin():
        result = await db.execute(stmt)
        rows = result.scalars().all()

    return [
        transform_protected_catch_to_response(protected_catch)
        for protected_catch in rows
    ]


async def get_protected_catch_by_id_and_language(
    id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> ProtectedCatch | None:

    stmt = (
        base_protected_catch_select_statement()
        .where(
            and_(
                ProtectedCatch.id == id,
                ProtectedCatch.language == language.value,
            )
        )
    )

    if publication_status != PublicationStatus.ALL:
        stmt = stmt.where(
            ProtectedCatch.is_published == (
                publication_status == PublicationStatus.PUBLISHED
            )
        )

    async with db.begin():
        result = await db.execute(stmt)
        protected_catch = result.scalar()

    if protected_catch is None:
        return None

    return transform_protected_catch_to_response(protected_catch)


async def create_protected_catch_entry(
    catch: ProtectedCatchCreate,
    db: AsyncSession,
) -> ProtectedCatchResponse:

    now = get_current_time()

    async with db.begin():
        await raise_error_if_protected_catch_section_exists(catch.section_title, catch.language, db)
        
        new_catch = ProtectedCatch(
            section_title=catch.section_title,
            section_content=catch.section_content,
            language=catch.language,
            is_published=catch.is_published,
            created_at=now,
            modified_at=None
        )


        db.add(new_catch)

        await db.flush()

    return transform_protected_catch_to_response(
        new_catch,
    )


async def update_catch_section(
    catch_section_id: int,
    catch_section: ProtectedCatchUpdate,
    db: AsyncSession,
) -> dict:

    now = get_current_time()

    async with db.begin():

        existing_catch_section = await db.get(ProtectedCatch, catch_section_id)

        if existing_catch_section is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Recipe not found",
            )

        changes = catch_section.model_dump(exclude_unset=True)

        for field in (
            "section_title",
            "section_content",
            "is_published",
        ):
            if field in changes:
                setattr(existing_catch_section, field, changes[field])

        existing_catch_section.modified_at = now

    return {"message": "Recipe updated successfully"}


async def toggle_catch_section_publication(
    id: int,
    db: AsyncSession,
) -> None:

    now = get_current_time()

    async with db.begin():

        result = await db.execute(
            update(ProtectedCatch)
            .where(
                ProtectedCatch.id == id,
            )
            .values(
                is_published=~ProtectedCatch.is_published,
                modified_at=now,
            )
        )

        if result.rowcount == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Recipe translation not found",
            )


async def delete_protected_catch_section(
    id: int,
    db: AsyncSession,
) -> None:

    async with db.begin():

        catch = await db.get(ProtectedCatch, id)

        if catch is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Section not found",
            )

        await db.delete(catch)
