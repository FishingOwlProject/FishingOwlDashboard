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
    "Esox lucius": "/media/fish/defaults//szczupak.png",
    "Sander lucioperca": "/media/fish/defaults//sandacz.png",
    "Silurus glanis": "/media/fish/defaults//sum.png",
    "Leuciscus aspius": "/media/fish/defaults//bolen.png",
    "Tinca tinca": "/media/fish/defaults//lin.png",
    "Thymallus thymallus": "/media/fish/defaults//lipien.png",
    "Salmo trutta m. fario": "/media/fish/defaults//pstrag_potokowy.png",
    "Perca fluviatilis": "/media/fish/defaults//okon.png",
    "Cyprinus carpio": "/media/fish/defaults//karp.png",
    "Pseudorasbora parva": "/media/fish/defaults//czebaczek_amurski.png",
    "Perccottus glenii": "/media/fish/defaults//trawianka.png",
    "Ameiurus nebulosus": "/media/fish/defaults//sumik_karlowaty.png",
    "Lepomis gibbosus": "/media/fish/defaults//bass_sloneczny.png",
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
