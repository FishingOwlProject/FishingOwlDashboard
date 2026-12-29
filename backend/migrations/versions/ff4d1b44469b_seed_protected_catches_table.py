"""Seed protected_catches table

Revision ID: ff4d1b44469b
Revises: 66006af6dbc8
Create Date: 2026-12-17 14:25:10.878207

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

from utils import get_current_time


# revision identifiers, used by Alembic.
revision: str = 'ff4d1b44469b'
down_revision: Union[str, Sequence[str], None] = '66006af6dbc8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
