"""Create recipe_translations table

Revision ID: b776685cea26
Revises: 42f29d6776f0
Create Date: 2026-12-15 22:50:02.457240

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b776685cea26'
down_revision: Union[str, Sequence[str], None] = '42f29d6776f0'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade():
    op.create_table(
        'recipe_translations',
        sa.Column('id', sa.Integer(), primary_key=True, nullable=False),
        sa.Column(
            'recipe_id',
            sa.Integer(),
            sa.ForeignKey('recipes.id', ondelete='CASCADE'),
            nullable=False,
        ),
        sa.Column('fish', sa.Text, nullable=True),
        sa.Column('language', sa.String(3), nullable=True),
        sa.Column('name', sa.String(), nullable=False),
        sa.Column('ingredients', sa.Text(), nullable=True),
        sa.Column('preparation', sa.Text(), nullable=True),
        sa.Column('how_to_use', sa.Text(), nullable=True),
        sa.Column('is_published', sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column(
            'created_at',
            sa.DateTime(timezone=True),
            nullable=False,
        ),
        sa.Column(
            'modified_at',
            sa.DateTime(timezone=True),
            nullable=True,
        ),
    )


def downgrade():
    op.drop_table('recipe_translations')