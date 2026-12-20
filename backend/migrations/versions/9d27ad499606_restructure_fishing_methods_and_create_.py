"""Restructure fishing methods and create fishing techniques and rigs tables

Revision ID: 9d27ad499606
Revises: 180d5239afbd
Create Date: 2026-12-20 23:08:32.393734

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '9d27ad499606'
down_revision: Union[str, Sequence[str], None] = '180d5239afbd'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_table('fishing_methods_pl_translations')
    op.drop_table('fishing_methods_en_translations')

    op.drop_column('fishing_methods', 'is_passive')

    op.add_column(
        'fishing_methods',
        sa.Column('title', sa.String(), nullable=False),
    )

    op.add_column(
        'fishing_methods',
        sa.Column('content', sa.Text(), nullable=False),
    )

    op.add_column(
        'fishing_methods',
        sa.Column('language', sa.String(3), nullable=False),
    )

    op.add_column(
        'fishing_methods',
        sa.Column(
            'is_published',
            sa.Boolean(),
            nullable=False,
            server_default=sa.false(),
        ),
    )

    op.create_check_constraint(
        'ck_fishing_methods_language',
        'fishing_methods',
        "language IN ('pl', 'en')",
    )

    op.create_table(
        'fishing_techniques',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
            nullable=False,
        ),
        sa.Column('title', sa.String(), nullable=False),
        sa.Column('content', sa.Text(), nullable=False),
        sa.Column('language', sa.String(3), nullable=False),
        sa.Column(
            'is_published',
            sa.Boolean(),
            nullable=False,
            server_default=sa.false(),
        ),
        sa.Column(
            'fishing_method_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_methods.id',
                ondelete='RESTRICT',
            ),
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
        sa.CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_techniques_language',
        ),
    )

    op.create_table(
        'fishing_rigs',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
            nullable=False,
        ),
        sa.Column('title', sa.String(), nullable=False),
        sa.Column('content', sa.Text(), nullable=False),
        sa.Column('language', sa.String(3), nullable=False),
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
        sa.CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_rigs_language',
        ),
    )

    op.create_table(
        'fishing_technique_rigs',
        sa.Column(
            'fishing_technique_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_techniques.id',
                ondelete='CASCADE',
            ),
            primary_key=True,
        ),
        sa.Column(
            'fishing_rig_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_rigs.id',
                ondelete='CASCADE',
            ),
            primary_key=True,
        ),
    )

    op.create_table(
        'fishing_method_rigs',
        sa.Column(
            'fishing_method_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_methods.id',
                ondelete='CASCADE',
            ),
            primary_key=True,
        ),
        sa.Column(
            'fishing_rig_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_rigs.id',
                ondelete='CASCADE',
            ),
            primary_key=True,
        ),
    )


def downgrade() -> None:
    op.drop_table('fishing_method_rigs')
    op.drop_table('fishing_technique_rigs')
    op.drop_table('fishing_rigs')
    op.drop_table('fishing_techniques')

    op.drop_constraint(
        'ck_fishing_methods_language',
        'fishing_methods',
        type_='check',
    )

    op.drop_column('fishing_methods', 'is_published')
    op.drop_column('fishing_methods', 'language')
    op.drop_column('fishing_methods', 'content')
    op.drop_column('fishing_methods', 'title')

    op.add_column(
        'fishing_methods',
        sa.Column('is_passive', sa.Boolean(), nullable=True),
    )

    for language in ('pl', 'en'):
        op.create_table(
            f'fishing_methods_{language}_translations',
            sa.Column(
                'id',
                sa.Integer(),
                sa.Identity(always=True),
                primary_key=True,
                nullable=False,
            ),
            sa.Column(
                'fishing_method_id',
                sa.Integer(),
                sa.ForeignKey(
                    'fishing_methods.id',
                    deferrable=True,
                    initially='IMMEDIATE',
                ),
                nullable=True,
            ),
            sa.Column('name', sa.String(), nullable=True),
            sa.Column('description', sa.Text(), nullable=True),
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