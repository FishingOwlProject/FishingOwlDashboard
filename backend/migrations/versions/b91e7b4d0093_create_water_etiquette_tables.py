"""Create water_etiquette tables

Revision ID: b91e7b4d0093
Revises: 0d6273648025
Create Date: 2026-12-29 18:16:44.733827

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b91e7b4d0093'
down_revision: Union[str, Sequence[str], None] = '0d6273648025'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


"""create water etiquette tables

Revision ID: c3a9e1f6d420
Revises: 0d6273648025
"""
import sqlalchemy as sa
from alembic import op

revision = 'c3a9e1f6d420'
down_revision = '0d6273648025'
branch_labels = None
depends_on = None


def base_columns() -> list[sa.Column]:
    return [
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False,
                  server_default=sa.func.now()),
        sa.Column('modified_at', sa.DateTime(timezone=True), nullable=True),
    ]


def upgrade() -> None:
    op.create_table('water_etiquette', *base_columns())
    op.create_table(
        'water_etiquette_translation',
        *base_columns(),
        sa.Column('water_etiquette_id', sa.Integer(),
                  sa.ForeignKey('water_etiquette.id', ondelete='CASCADE'),
                  nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('language', sa.String(3), nullable=False),
        sa.Column('is_published', sa.Boolean(), nullable=False,
                  server_default=sa.false()),
        sa.UniqueConstraint('water_etiquette_id', 'language'),
    )


def downgrade() -> None:
    op.drop_table('water_etiquette_translation')
    op.drop_table('water_etiquette')
