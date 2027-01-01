
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from auth import REQUIRE_AUTH

from models.fish import Fish
from models.fish import FishTranslation

from models.educationMaterial import EducationMaterial
from models.quiz import EducationQuiz

from models.fishingMethod import FishingMethod
from models.fishingMethod import FishingTechnique
from models.fishingMethod import FishingMethodTranslation
from models.fishingMethod import FishingTechniqueTranslation

from models.article import Article

from models.waterEtiquette.WaterEtiquette import WaterEtiquette
from models.waterEtiquette.WaterEtiquette import WaterEtiquetteTranslation


router = APIRouter(
    prefix="/api/v1/dashboard",
    tags=["Dashboard"],
    dependencies=REQUIRE_AUTH,
)


@router.get("/statistics")
async def get_dashboard_statistics(
    db: AsyncSession = Depends(get_db),
):
    models = {
        "fish": Fish,
        "education_materials": EducationMaterial,
        "quizzes": EducationQuiz,
        "fishing_methods": FishingMethod,
        "fishing_techniques": FishingTechnique,
        "articles": Article,
        "water_etiquette": WaterEtiquette,
    }

    # COUNTS

    counts = {}

    for name, model in models.items():
        query = select(func.count()).select_from(model)

        if name == "education_materials":
            query = query.where(
                EducationMaterial.material_type != "quiz"
            )

        result = await db.execute(query)
        counts[name] = result.scalar_one()

    # DAILY ACTIVITY - LAST 30 DAYS

    now = datetime.now(timezone.utc)
    start_date = now - timedelta(days=29)

    daily_activity = {}

    for i in range(30):
        day = (start_date + timedelta(days=i)).date()

        daily_activity[day.isoformat()] = {
            "date": day.isoformat(),
            **{name: 0 for name in models},
            "total": 0,
        }

    for name, model in models.items():
        query = select(
            func.date(model.created_at).label("date"),
            func.count().label("total"),
        ).where(
            model.created_at >= start_date
        )

        if name == "education_materials":
            query = query.where(
                EducationMaterial.material_type != "quiz"
            )

        result = await db.execute(
            query.group_by(func.date(model.created_at))
        )

        for row in result.all():
            day = row.date.isoformat()

            if day in daily_activity:
                daily_activity[day][name] = row.total
                daily_activity[day]["total"] += row.total

    # UNPUBLISHED CONTENT

    unpublished = {}

    translation_queries = {
        "fish": (
            FishTranslation,
            FishTranslation.fish_id,
        ),
        "fishing_methods": (
            FishingMethodTranslation,
            FishingMethodTranslation.fishing_method_id,
        ),
        "fishing_techniques": (
            FishingTechniqueTranslation,
            FishingTechniqueTranslation.fishing_technique_id,
        ),
        "water_etiquette": (
            WaterEtiquetteTranslation,
            WaterEtiquetteTranslation.water_etiquette_id,
        ),
    }

    for name, (translation_model, parent_id) in translation_queries.items():
        result = await db.execute(
            select(func.count(func.distinct(parent_id)))
            .select_from(translation_model)
            .where(
                translation_model.is_published.is_(False)
            )
        )

        unpublished[name] = result.scalar_one()

    # Education materials without quizzes

    result = await db.execute(
        select(func.count())
        .select_from(EducationMaterial)
        .where(
            EducationMaterial.is_published.is_(False),
            EducationMaterial.material_type != "quiz",
        )
    )

    unpublished["education_materials"] = result.scalar_one()

    # Articles

    result = await db.execute(
        select(func.count())
        .select_from(Article)
        .where(
            Article.is_published.is_(False)
        )
    )

    unpublished["articles"] = result.scalar_one()

    # Quizzes

    result = await db.execute(
        select(func.count())
        .select_from(EducationQuiz)
        .join(EducationMaterial)
        .where(
            EducationMaterial.is_published.is_(False)
        )
    )

    unpublished["quizzes"] = result.scalar_one()

    # RESPONSE

    return {
        "counts": counts,
        "daily_activity": list(daily_activity.values()),
        "unpublished": unpublished,
        "period": {
            "start": start_date.date().isoformat(),
            "end": now.date().isoformat(),
        },
    }
