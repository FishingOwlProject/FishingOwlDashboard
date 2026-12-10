"""Create one fish translations table

Revision ID: f29c7ba2bb73
Revises: f73d0b6649bb
Create Date: 2026-12-08 14:30:08.719283

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'f29c7ba2bb73'
down_revision: Union[str, Sequence[str], None] = 'f73d0b6649bb'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        'fish_translations',
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column('name', sa.String(255), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('appearance', sa.Text(), nullable=False),
        sa.Column('feeding_places', sa.Text(), nullable=False),
        sa.Column('preferences', sa.Text(), nullable=False),
        sa.Column('handling', sa.Text(), nullable=False),
        sa.Column('language', sa.String(3), nullable=False),        
        sa.Column('is_published', sa.Boolean(), nullable=False),        
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('modified_at', sa.DateTime(), nullable=True),
        sa.Column("fish_id", sa.Integer(), sa.ForeignKey("fish.id"), nullable=False),
    )

    op.create_index("ix_fish_translations_id", "fish_translations", ["id"])



def downgrade() -> None:
    """Downgrade schema."""
    pass
