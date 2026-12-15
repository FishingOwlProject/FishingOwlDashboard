"""add structured recipe fields

Revision ID: 2e8739626f68
Revises: 67c5b2164eb8
Create Date: 2026-12-11 13:01:13.444031

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '2e8739626f68'
down_revision: Union[str, Sequence[str], None] = '67c5b2164eb8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    for table in ("recipes_pl_translations", "recipes_en_translations"):
        op.add_column(table, sa.Column("fish", sa.Text(), nullable=True))
        op.add_column(table, sa.Column("ingredients", sa.Text(), nullable=True))
        op.add_column(table, sa.Column("preparation", sa.Text(), nullable=True))
        op.add_column(table, sa.Column("how_to_use", sa.Text(), nullable=True))


def downgrade() -> None:
    for table in ("recipes_pl_translations", "recipes_en_translations"):
        op.drop_column(table, "how_to_use")
        op.drop_column(table, "preparation")
        op.drop_column(table, "ingredients")
        op.drop_column(table, "fish")
