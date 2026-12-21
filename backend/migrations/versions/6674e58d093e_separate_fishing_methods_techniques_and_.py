"""Separate fishing methods techniques and rigs translations

Revision ID: 6674e58d093e
Revises: 9d27ad499606
Create Date: 2026-12-21 01:08:15.970907

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '6674e58d093e'
down_revision: Union[str, Sequence[str], None] = '9d27ad499606'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    
    op.create_table(
        'fishing_method_translations',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
            nullable=False,
        ),
        sa.Column(
            'fishing_method_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_methods.id',
                ondelete='CASCADE',
            ),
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
        sa.UniqueConstraint(
            'fishing_method_id',
            'language',
            name='uq_fishing_method_translation_language',
        ),
        sa.CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_method_translations_language',
        ),
    )

    op.create_table(
        'fishing_technique_translations',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
            nullable=False,
        ),
        sa.Column(
            'fishing_technique_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_techniques.id',
                ondelete='CASCADE',
            ),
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
        sa.UniqueConstraint(
            'fishing_technique_id',
            'language',
            name='uq_fishing_technique_translation_language',
        ),
        sa.CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_technique_translations_language',
        ),
    )

    op.create_table(
        'fishing_rig_translations',
        sa.Column(
            'id',
            sa.Integer(),
            primary_key=True,
            nullable=False,
        ),
        sa.Column(
            'fishing_rig_id',
            sa.Integer(),
            sa.ForeignKey(
                'fishing_rigs.id',
                ondelete='CASCADE',
            ),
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
        sa.UniqueConstraint(
            'fishing_rig_id',
            'language',
            name='uq_fishing_rig_translation_language',
        ),
        sa.CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_rig_translations_language',
        ),
    )

    op.execute("""
        LOCK TABLE
            fishing_methods,
            fishing_techniques,
            fishing_rigs
        IN ACCESS EXCLUSIVE MODE
    """)

    op.execute("""
        INSERT INTO fishing_method_translations (
            fishing_method_id,
            title,
            content,
            language,
            is_published,
            created_at,
            modified_at
        )
        SELECT
            id,
            title,
            content,
            language,
            is_published,
            created_at,
            modified_at
        FROM fishing_methods
    """)

    op.execute("""
        INSERT INTO fishing_technique_translations (
            fishing_technique_id,
            title,
            content,
            language,
            is_published,
            created_at,
            modified_at
        )
        SELECT
            id,
            title,
            content,
            language,
            is_published,
            created_at,
            modified_at
        FROM fishing_techniques
    """)

    op.execute("""
        INSERT INTO fishing_rig_translations (
            fishing_rig_id,
            title,
            content,
            language,
            is_published,
            created_at,
            modified_at
        )
        SELECT
            id,
            title,
            content,
            language,
            is_published,
            created_at,
            modified_at
        FROM fishing_rigs
    """)

    for table_name in (
        'fishing_methods',
        'fishing_techniques',
        'fishing_rigs',
    ):
        op.drop_constraint(
            f'ck_{table_name}_language',
            table_name,
            type_='check',
        )

        op.drop_column(table_name, 'title')
        op.drop_column(table_name, 'content')
        op.drop_column(table_name, 'language')
        op.drop_column(table_name, 'is_published')


def downgrade() -> None:
    tables = (
        (
            'fishing_methods',
            'fishing_method_translations',
            'fishing_method_id',
        ),
        (
            'fishing_techniques',
            'fishing_technique_translations',
            'fishing_technique_id',
        ),
        (
            'fishing_rigs',
            'fishing_rig_translations',
            'fishing_rig_id',
        ),
    )

    op.execute("""
        LOCK TABLE
            fishing_methods,
            fishing_techniques,
            fishing_rigs,
            fishing_method_translations,
            fishing_technique_translations,
            fishing_rig_translations
        IN ACCESS EXCLUSIVE MODE
    """)

    for base_table, translation_table, foreign_key in tables:
        op.execute(f"""
            DO $$
            BEGIN
                IF EXISTS (
                    SELECT base.id
                    FROM {base_table} AS base
                    LEFT JOIN {translation_table} AS translation
                        ON translation.{foreign_key} = base.id
                    GROUP BY base.id
                    HAVING COUNT(translation.id) <> 1
                ) THEN
                    RAISE EXCEPTION
                        'Cannot downgrade {base_table}: each record must have exactly one translation.';
                END IF;
            END $$;
        """)

    for base_table, translation_table, foreign_key in tables:
        op.add_column(
            base_table,
            sa.Column('title', sa.String(), nullable=True),
        )

        op.add_column(
            base_table,
            sa.Column('content', sa.Text(), nullable=True),
        )

        op.add_column(
            base_table,
            sa.Column('language', sa.String(3), nullable=True),
        )

        op.add_column(
            base_table,
            sa.Column(
                'is_published',
                sa.Boolean(),
                nullable=True,
                server_default=sa.false(),
            ),
        )

        op.execute(f"""
            UPDATE {base_table} AS base
            SET
                title = translation.title,
                content = translation.content,
                language = translation.language,
                is_published = translation.is_published,
                modified_at = translation.modified_at
            FROM {translation_table} AS translation
            WHERE base.id = translation.{foreign_key}
        """)

        for column_name in (
            'title',
            'content',
            'language',
            'is_published',
        ):
            op.alter_column(
                base_table,
                column_name,
                nullable=False,
            )

        op.create_check_constraint(
            f'ck_{base_table}_language',
            base_table,
            "language IN ('pl', 'en')",
        )

    op.drop_table('fishing_rig_translations')
    op.drop_table('fishing_technique_translations')
    op.drop_table('fishing_method_translations')

