"""Remove old eco tips tables

Revision ID: 180d5239afbd
Revises: 940fca88e9b4
Create Date: 2026-12-18 23:05:44.812884

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '180d5239afbd'
down_revision: Union[str, Sequence[str], None] = '940fca88e9b4'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    connection = op.get_bind()

    for language in ('pl', 'en'):
        old_table = f'eco_tips_{language}_translations'

        missing_data = connection.execute(
            sa.text(f"""
                SELECT COUNT(*)
                FROM {old_table} AS old
                WHERE NOT EXISTS (
                    SELECT 1
                    FROM eco_tip_translations AS new
                    WHERE new.eco_tip_id = old.id
                    AND new.language = :language
                    AND new.title IS NOT DISTINCT FROM old.title
                    AND new.description IS NOT DISTINCT FROM old.description
                )
            """),
            {"language": language},
        ).scalar_one()

        if missing_data:
            raise RuntimeError(
                f"Found {missing_data} unmatched records in {old_table}"
            )

    op.drop_table('eco_tips_pl_translations')
    op.drop_table('eco_tips_en_translations')


def downgrade() -> None:
    for language in ('pl', 'en'):
        table_name = f'eco_tips_{language}_translations'

        op.create_table(
            table_name,
            sa.Column(
                'id',
                sa.Integer(),
                sa.Identity(always=True),
                primary_key=True,
                nullable=False,
            ),
            sa.Column(
                'title',
                sa.String(),
                nullable=True,
            ),
            sa.Column(
                'description',
                sa.Text(),
                nullable=True,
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

        op.execute(f"""
            INSERT INTO {table_name} (
                id,
                title,
                description,
                created_at,
                modified_at
            )
            OVERRIDING SYSTEM VALUE
            SELECT
                eco_tip_id,
                title,
                description,
                created_at,
                modified_at
            FROM eco_tip_translations
            WHERE language = '{language}'
        """)

        op.execute(f"""
            SELECT setval(
                pg_get_serial_sequence('{table_name}', 'id'),
                COALESCE(MAX(id), 1),
                COUNT(*) > 0
            )
            FROM {table_name}
        """)