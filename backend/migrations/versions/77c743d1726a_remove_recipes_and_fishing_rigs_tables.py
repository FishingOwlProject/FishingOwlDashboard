"""Remove recipes and fishing rigs tables

Revision ID: 77c743d1726a
Revises: ee5acf80f5a0
Create Date: 2026-12-28 22:25:41.503767

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '77c743d1726a'
down_revision: Union[str, Sequence[str], None] = 'ee5acf80f5a0'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_table('fishing_method_rigs')
    op.drop_table('fishing_technique_rigs')

    op.drop_table('fishing_rig_translations')
    op.drop_table('fishing_rigs')

    op.drop_table('recipes_fish')
    op.drop_table('recipe_translations')
    op.drop_table('recipes')


def downgrade() -> None:
    raise NotImplementedError(
        'This migration permanently removes recipes and fishing rigs. '
        'Restore the database from a backup to recover the data.'
    )