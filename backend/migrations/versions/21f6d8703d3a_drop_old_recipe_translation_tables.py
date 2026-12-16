"""Drop old recipe translation tables

Revision ID: 21f6d8703d3a
Revises: 508b5ab73291
Create Date: 2026-12-15 23:10:15.537316

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '21f6d8703d3a'
down_revision: Union[str, Sequence[str], None] = '508b5ab73291'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_table('recipes_pl_translations')
    op.drop_table('recipes_en_translations')
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
