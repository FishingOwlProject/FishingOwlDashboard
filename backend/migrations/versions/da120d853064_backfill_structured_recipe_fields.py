"""backfill structured recipe fields

Revision ID: da120d853064
Revises: 2e8739626f68
Create Date: 2026-12-11 13:03:21.737979

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
import re


# revision identifiers, used by Alembic.
revision: str = 'da120d853064'
down_revision: Union[str, Sequence[str], None] = '2e8739626f68'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
   pass


def downgrade() -> None:
    pass
