"""Create protected_catch table

Revision ID: 66006af6dbc8
Revises: 21f6d8703d3a
Create Date: 2026-12-17 13:16:04.738875

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '66006af6dbc8'
down_revision: Union[str, Sequence[str], None] = '21f6d8703d3a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        'protected_catches',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
        ),
        sa.Column(
            'language',
            sa.String(3),
            nullable=False,
        ),
        sa.Column(
            'is_published',
            sa.Boolean(),
            nullable=False,
        ),
        sa.Column(
            'section_title',
            sa.Text(),
            nullable=False
        ),
        sa.Column(
            'section_content',
            sa.Text(),
            nullable=False
        ),
        sa.Column(
            'created_at',
            sa.DateTime(),
            nullable=False
        ),
        sa.Column(
            'modified_at',
            sa.DateTime(),
            nullable=True
        )
    )


def downgrade() -> None:
    op.drop_table('protected_catches')
