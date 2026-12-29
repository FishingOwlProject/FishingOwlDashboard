"""Drop unused tables

Revision ID: 0d6273648025
Revises: a50412d5aabd
Create Date: 2026-12-29 18:05:32.042589

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '0d6273648025'
down_revision: Union[str, Sequence[str], None] = 'a50412d5aabd'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


TABLES = (
    'fishing_journals',
    'diets',
    'diets_fish',
    'equipment',
    'favorite_education_materials',
    'fishing_areas',
    'fishing_areas_en_translations',
    'fishing_areas_pl_translations',
    'diets_en_translations',
    'diets_pl_translations',
    'eco_tips',
    'eco_tip_translations',
    'journal_catches'
)


def upgrade() -> None:
    op.execute(f"DROP TABLE {', '.join(TABLES)} CASCADE")


def downgrade() -> None:
    raise NotImplementedError('Dropped data can only be restored from a backup')
