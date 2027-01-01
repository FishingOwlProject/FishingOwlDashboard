"""Seed default fish images

Revision ID: 39f750cbd953
Revises: 77c743d1726a
Create Date: 2026-12-29 00:50:08.379957

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '39f750cbd953'
down_revision: Union[str, Sequence[str], None] = '77c743d1726a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


FISH_IMAGES = {
    "Esox lucius": "/materials/fish//szczupak.png",
    "Sander lucioperca": "/materials/fish//sandacz.png",
    "Silurus glanis": "/materials/fish//sum.png",
    "Leuciscus aspius": "/materials/fish//bolen.png",
    "Tinca tinca": "/materials/fish//lin.png",
    "Thymallus thymallus": "/materials/fish//lipien.png",
    "Salmo trutta m. fario": "/materials/fish//pstrag_potokowy.png",
    "Perca fluviatilis": "/materials/fish//okon.png",
    "Cyprinus carpio": "/materials/fish//karp.png",
    "Pseudorasbora parva": "/materials/fish//czebaczek_amurski.png",
    "Perccottus glenii": "/materials/fish//trawianka.png",
    "Ameiurus nebulosus": "/materials/fish//sumik_karlowaty.png",
    "Lepomis gibbosus": "/materials/fish//bass_sloneczny.png",
}


def upgrade() -> None:
    connection = op.get_bind()

    statement = sa.text("""
        UPDATE fish
        SET image = :path
        WHERE latin_name = :latin_name
        AND image = ''
    """)

    for latin_name, path in FISH_IMAGES.items():
        connection.execute(
            statement,
            {
                "latin_name": latin_name,
                "path": path,
            },
        )


def downgrade() -> None:
    connection = op.get_bind()

    statement = sa.text("""
        UPDATE fish
        SET image = ''
        WHERE latin_name = :latin_name
        AND image = :path
    """)

    for latin_name, path in FISH_IMAGES.items():
        connection.execute(
            statement,
            {
                "latin_name": latin_name,
                "path": path,
            },
        )
