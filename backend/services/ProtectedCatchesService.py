
from typing import Literal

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
        section_content=protected_catch.section_content,
        orderNumber=protected_catch.order_number,
    )


def base_protected_catch_select_statement():
    return select(ProtectedCatch)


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

    section_exists = await db.scalar(stmt)

    if section_exists is not None:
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

    stmt = stmt.order_by(ProtectedCatch.order_number.asc())

    async with db.begin():
        result = await db.execute(stmt)
        rows = result.scalars().all()

    return [
        transform_protected_catch_to_response(section)
        for section in rows
    ]


async def get_protected_catch_by_id_and_language(
    id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> ProtectedCatchResponse | None:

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
        protected_catch = result.scalar_one_or_none()

    if protected_catch is None:
        return None

    return transform_protected_catch_to_response(protected_catch)


async def _shift_order_numbers(
    db: AsyncSession,
    language: str,
    start: int,
    end: int,
    increment: int,
) -> None:

    if start > end:
        return

    offset = (
        await db.scalar(
            select(func.max(ProtectedCatch.order_number)).where(
                ProtectedCatch.language == language
            )
        )
        or 0
    ) + end + start

    await db.execute(
        update(ProtectedCatch)
        .where(
            and_(
                ProtectedCatch.language == language,
                ProtectedCatch.order_number >= start,
                ProtectedCatch.order_number <= end,
            )
        )
        .values(
            order_number=ProtectedCatch.order_number + offset
        )
    )

    await db.execute(
        update(ProtectedCatch)
        .where(
            and_(
                ProtectedCatch.language == language,
                ProtectedCatch.order_number >= start + offset,
                ProtectedCatch.order_number <= end + offset,
            )
        )
        .values(
            order_number=ProtectedCatch.order_number - offset + increment
        )
    )


async def create_protected_catch_entry(
    catch: ProtectedCatchCreate,
    db: AsyncSession,
) -> ProtectedCatchResponse:

    now = get_current_time()

    async with db.begin():

        language = catch.language.value

        max_order = (
            await db.scalar(
                select(func.max(ProtectedCatch.order_number)).where(
                    ProtectedCatch.language == language
                )
            )
            or 0
        )

        order_number = max_order + 1

        new_catch = ProtectedCatch(
            language=language,
            section_title=catch.sectionTitle,
            section_content=catch.sectionContent,
            is_published=catch.isPublished,
            order_number=order_number,
            created_at=now,
        )

        db.add(new_catch)

        await db.flush()
        await db.refresh(new_catch)
    
    response = transform_protected_catch_to_response(new_catch)
    
    return response


async def update_catch_section(
    catch_section_id: int,
    catch_section: ProtectedCatchUpdate,
    db: AsyncSession,
) -> ProtectedCatchResponse:

    now = get_current_time()

    async with db.begin():

        existing_catch_section = await db.get(
            ProtectedCatch,
            catch_section_id,
        )

        if existing_catch_section is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Protected catch section not found",
            )

        update_data = catch_section.model_dump(exclude_unset=True)

        old_order = existing_catch_section.order_number
        language = existing_catch_section.language

        if "orderNumber" in update_data:
            new_order = update_data.pop("orderNumber")

            if new_order is not None and new_order != old_order:

                max_order = (
                    await db.scalar(
                        select(func.max(ProtectedCatch.order_number)).where(
                            ProtectedCatch.language == language
                        )
                    )
                    or 0
                )

                new_order = max(1, min(new_order, max_order))

                if new_order < old_order:
                    await _shift_order_numbers(
                        db=db,
                        language=language,
                        start=new_order,
                        end=old_order - 1,
                        increment=1,
                    )

                elif new_order > old_order:
                    await _shift_order_numbers(
                        db=db,
                        language=language,
                        start=old_order + 1,
                        end=new_order,
                        increment=-1,
                    )

                existing_catch_section.order_number = new_order

        for field, value in update_data.items():
            setattr(existing_catch_section, field, value)

        existing_catch_section.modified_at = now

        await db.flush()
        await db.refresh(existing_catch_section)

    return transform_protected_catch_to_response(existing_catch_section)


async def toggle_catch_section_publication(
    id: int,
    db: AsyncSession,
) -> None:

    now = get_current_time()

    async with db.begin():

        result = await db.execute(
            update(ProtectedCatch)
            .where(ProtectedCatch.id == id)
            .values(
                is_published=~ProtectedCatch.is_published,
                modified_at=now,
            )
        )

        if result.rowcount == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Protected catch section not found",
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
                detail="Protected catch section not found",
            )

        language = catch.language
        deleted_order = catch.order_number

        await db.delete(catch)
        await db.flush()

        max_order = (
            await db.scalar(
                select(func.max(ProtectedCatch.order_number)).where(
                    ProtectedCatch.language == language
                )
            )
            or 0
        )

        await _shift_order_numbers(
            db=db,
            language=language,
            start=deleted_order + 1,
            end=max_order,
            increment=-1,
        )


async def reorder_protected_catch_section(
    section_id: int,
    direction: Literal["up", "down"],
    db: AsyncSession,
) -> ProtectedCatchResponse:

    async with db.begin():

        section = await db.get(ProtectedCatch, section_id)

        if section is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Protected catch section not found",
            )

        language = section.language
        current_order = section.order_number

        if direction == "up":
            neighbor_stmt = (
                select(ProtectedCatch)
                .where(
                    and_(
                        ProtectedCatch.language == language,
                        ProtectedCatch.order_number < current_order,
                    )
                )
                .order_by(ProtectedCatch.order_number.desc())
                .limit(1)
            )
        else:
            neighbor_stmt = (
                select(ProtectedCatch)
                .where(
                    and_(
                        ProtectedCatch.language == language,
                        ProtectedCatch.order_number > current_order,
                    )
                )
                .order_by(ProtectedCatch.order_number.asc())
                .limit(1)
            )

        result = await db.execute(neighbor_stmt)
        neighbor = result.scalar_one_or_none()

        # Already at the beginning or end.
        if neighbor is None:
            return transform_protected_catch_to_response(section)

        neighbor_order = neighbor.order_number

        max_order = (
            await db.scalar(
                select(func.max(ProtectedCatch.order_number)).where(
                    ProtectedCatch.language == language
                )
            )
            or 0
        )

        temporary_order = max_order + 1

        await db.execute(
            update(ProtectedCatch)
            .where(ProtectedCatch.id == section.id)
            .values(order_number=temporary_order)
        )

        await db.execute(
            update(ProtectedCatch)
            .where(ProtectedCatch.id == neighbor.id)
            .values(order_number=current_order)
        )

        await db.execute(
            update(ProtectedCatch)
            .where(ProtectedCatch.id == section.id)
            .values(
                order_number=neighbor_order,
                modified_at=get_current_time(),
            )
        )

        await db.flush()

        updated_section = await db.get(
            ProtectedCatch,
            section_id,
            populate_existing=True,
        )

    return transform_protected_catch_to_response(updated_section)
