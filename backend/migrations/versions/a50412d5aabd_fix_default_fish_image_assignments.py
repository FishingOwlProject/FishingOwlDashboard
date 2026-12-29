"""Fix default fish image assignments

Revision ID: a50412d5aabd
Revises: 39f750cbd953
Create Date: 2026-12-29 01:37:23.024133

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'a50412d5aabd'
down_revision: Union[str, Sequence[str], None] = '39f750cbd953'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


FISH_IMAGES = {
    "Esox lucius": "/fish/defaults/szczupak.png",
    "Sander lucioperca": "/fish/defaults/sandacz.png",
    "Silurus glanis": "/fish/defaults/sum.png",
    "Leuciscus aspius": "/fish/defaults/bolen.png",
    "Tinca tinca": "/fish/defaults/lin.png",
    "Thymallus thymallus": "/fish/defaults/lipien.png",
    "Salmo trutta m. fario": "/fish/defaults/pstrag_potokowy.png",
    "Perca fluviatilis": "/fish/defaults/okon.png",
    "Cyprinus carpio": "/fish/defaults/karp.png",
    "Pseudorasbora parva": "/fish/defaults/czebaczek_amurski.png",
    "Perccottus glenii": "/fish/defaults/trawianka.png",
    "Ameiurus nebulosus": "/fish/defaults/sumik_karlowaty.png",
    "Lepomis gibbosus": "/fish/defaults/bass_sloneczny.png",
}

OLD_BASS_IMAGE = "/fish/87b25f61-bb5b-456a-b8cb-f043c5d529cb.png"


def upgrade() -> None:
    connection = op.get_bind()

    statement = sa.text("""
        UPDATE fish
        SET image = :path
        WHERE latin_name = :latin_name
        AND (
            image IS NULL
            OR image = ''
            OR image LIKE '/fish/defaults/%'
            OR (
                latin_name = 'Lepomis gibbosus'
                AND image = :old_bass_image
            )
        )
    """)

    for latin_name, path in FISH_IMAGES.items():
        connection.execute(
            statement,
            {
                "latin_name": latin_name,
                "path": path,
                "old_bass_image": OLD_BASS_IMAGE,
            },
        )


def downgrade() -> None:
    pass