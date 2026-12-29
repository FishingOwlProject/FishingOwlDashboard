"""Create protected_catch table

Revision ID: 66006af6dbc8
Revises: 21f6d8703d3a
Create Date: 2026-12-17 13:16:04.738875

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '66006af6dbc8'
down_revision: Union[str, Sequence[str], None] = '21f6d8703d3a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
