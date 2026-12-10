"""Insert fish data into the new fish translations table

Revision ID: 404f6555ce2d
Revises: f29c7ba2bb73
Create Date: 2026-12-08 14:58:35.674323

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '404f6555ce2d'
down_revision: Union[str, Sequence[str], None] = 'f29c7ba2bb73'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    conn = op.get_bind()

    conn.execute(
        sa.text("""
            INSERT INTO fish_translations (
                fish_id,
                name,
                description,
                appearance,
                feeding_places,
                preferences,
                handling,
                language,
                is_published,
                created_at,
                modified_at
            )
            SELECT
                fish_id,
                name,
                description,
                appearance,
                feeding_places,
                preferences,
                handling,
                'pl',
                TRUE,
                created_at,
                modified_at
            FROM fish_pl_translations
        """)
    )

    conn.execute(
        sa.text("""
            INSERT INTO fish_translations (
                fish_id,
                name,
                description,
                appearance,
                feeding_places,
                preferences,
                handling,
                language,
                is_published,
                created_at,
                modified_at
            )
            SELECT
                fish_id,
                name,
                description,
                appearance,
                feeding_places,
                preferences,
                handling,
                'en',
                TRUE,
                created_at,
                modified_at
            FROM fish_en_translations
        """)
    )


def downgrade():
    conn = op.get_bind()

    conn.execute(
        sa.text("""
            DELETE FROM fish_translations AS ft
            WHERE ft.language = 'pl'
              AND EXISTS (
                  SELECT 1
                  FROM fish_pl_translations AS old
                  WHERE old.fish_id = ft.fish_id
                    AND old.name = ft.name
                    AND old.description = ft.description
                    AND old.appearance = ft.appearance
                    AND old.feeding_places = ft.feeding_places
                    AND old.preferences = ft.preferences
                    AND old.handling = ft.handling
              )
        """)
    )

    conn.execute(
        sa.text("""
            DELETE FROM fish_translations AS ft
            WHERE ft.language = 'en'
              AND EXISTS (
                  SELECT 1
                  FROM fish_en_translations AS old
                  WHERE old.fish_id = ft.fish_id
                    AND old.name = ft.name
                    AND old.description = ft.description
                    AND old.appearance = ft.appearance
                    AND old.feeding_places = ft.feeding_places
                    AND old.preferences = ft.preferences
                    AND old.handling = ft.handling
              )
        """)
    )