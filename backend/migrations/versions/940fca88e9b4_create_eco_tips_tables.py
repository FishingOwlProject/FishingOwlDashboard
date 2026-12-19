"""Create eco tips tables

Revision ID: 940fca88e9b4
Revises: 21f6d8703d3a
Create Date: 2026-12-18 22:38:22.226003

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '940fca88e9b4'
down_revision: Union[str, Sequence[str], None] = '21f6d8703d3a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        'eco_tips',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
            nullable=False,
        ),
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

    op.create_table(
        'eco_tip_translations',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
            nullable=False,
        ),
        sa.Column(
            'eco_tip_id',
            sa.Integer(),
            sa.ForeignKey('eco_tips.id', ondelete='CASCADE'),
            nullable=False,
        ),
        sa.Column(
            'language',
            sa.String(3),
            nullable=False,
        ),
        sa.Column(
            'title',
            sa.String(),
            nullable=False,
        ),
        sa.Column(
            'description',
            sa.Text(),
            nullable=False,
        ),
        sa.Column(
            'is_published',
            sa.Boolean(),
            nullable=False,
            server_default=sa.false(),
        ),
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
        sa.UniqueConstraint(
            'eco_tip_id',
            'language',
            name='uq_eco_tip_translation_language',
        ),
    )

    op.execute("""
        INSERT INTO eco_tips (
            id,
            created_at,
            modified_at
        )
        SELECT
            id,
            MIN(created_at),
            MAX(modified_at)
        FROM (
            SELECT id, created_at, modified_at
            FROM eco_tips_pl_translations

            UNION ALL

            SELECT id, created_at, modified_at
            FROM eco_tips_en_translations
        ) AS existing_tips
        GROUP BY id
    """)

    op.execute("""
        INSERT INTO eco_tip_translations (
            eco_tip_id,
            language,
            title,
            description,
            is_published,
            created_at,
            modified_at
        )
        SELECT
            id,
            'pl',
            title,
            description,
            TRUE,
            created_at,
            modified_at
        FROM eco_tips_pl_translations
    """)

    op.execute("""
        INSERT INTO eco_tip_translations (
            eco_tip_id,
            language,
            title,
            description,
            is_published,
            created_at,
            modified_at
        )
        SELECT
            id,
            'en',
            title,
            description,
            TRUE,
            created_at,
            modified_at
        FROM eco_tips_en_translations
    """)

    op.execute("""
        SELECT setval(
            pg_get_serial_sequence('eco_tips', 'id'),
            COALESCE(MAX(id), 1),
            COUNT(*) > 0
        )
        FROM eco_tips
    """)


def downgrade() -> None:
    op.drop_table('eco_tip_translations')
    op.drop_table('eco_tips')