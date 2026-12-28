"""rebuild_fish_tables

Revision ID: b5d285948db9
Revises: c23dd9180360
Create Date: 2026-12-28 11:41:32.393796

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b5d285948db9'
down_revision: Union[str, Sequence[str], None] = 'c23dd9180360'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

REMOVED_COLUMNS = ("appearance", "feeding_places", "preferences", "handling")

def _has_translation_unique_constraint() -> bool:
    constraints = sa.inspect(op.get_bind()).get_unique_constraints("fish_translations")
    return any(set(c["column_names"]) == {"fish_id", "language"} for c in constraints)



def upgrade() -> None:
    # 1. Data: links first, because most foreign keys have no ON DELETE rule
    for table in ("diets_fish", "fishing_methods_fish", "recipes_fish"):
        op.execute(f"DELETE FROM {table}")
    for table in ("journal_catches", "user_records"):
        op.execute(f"UPDATE {table} SET fish_id = NULL")
    op.execute("DELETE FROM fish_translations")
    op.execute("DELETE FROM fish")

    # 2. Translation table
    for column in REMOVED_COLUMNS:
        op.drop_column("fish_translations", column)
    op.add_column("fish_translations", sa.Column("family", sa.String(100), nullable=False))
    op.add_column("fish_translations", sa.Column("habitat_type", sa.String(255), nullable=False))
    if not _has_translation_unique_constraint():
        op.create_unique_constraint(
            "uq_fish_translation_language", "fish_translations", ["fish_id", "language"]
        )

    # 3. Fish table
    op.add_column("fish", sa.Column("latin_name", sa.String(150), nullable=False))
    op.add_column(
        "fish",
        sa.Column("is_invasive", sa.Boolean(), nullable=False, server_default=sa.false()),
    )
    for column in ("min_protection_length", "max_protection_length"):
        op.alter_column("fish", column, type_=sa.Numeric(5, 2), existing_nullable=True)
    op.create_unique_constraint("uq_fish_latin_name", "fish", ["latin_name"])
    op.create_check_constraint(
        "ck_fish_protection_length_range",
        "fish",
        "max_protection_length >= min_protection_length",
    )


def downgrade() -> None:
    op.drop_constraint("ck_fish_protection_length_range", "fish", type_="check")
    op.drop_constraint("uq_fish_latin_name", "fish", type_="unique")
    for column in ("min_protection_length", "max_protection_length"):
        op.alter_column("fish", column, type_=sa.Float(precision=53), existing_nullable=True)
    op.drop_column("fish", "is_invasive")
    op.drop_column("fish", "latin_name")

    op.drop_column("fish_translations", "habitat_type")
    op.drop_column("fish_translations", "family")
    for column in REMOVED_COLUMNS:
        op.add_column(
            "fish_translations",
            sa.Column(column, sa.Text(), nullable=False, server_default=""),
        )

