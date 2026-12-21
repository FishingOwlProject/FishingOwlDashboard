"""empty message

Revision ID: cfd473f09565
Revises: 180d5239afbd, ff4d1b44469b
Create Date: 2026-12-20 18:35:04.032342

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'cfd473f09565'
down_revision: Union[str, Sequence[str], None] = ('180d5239afbd', 'ff4d1b44469b')
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
